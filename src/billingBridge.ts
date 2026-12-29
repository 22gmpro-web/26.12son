/**
 * Dynamic regional pricing bridge for Google Play Billing.
 * Resolves live currency & formatted prices from `window.dragonsBilling` when
 * running on Android with Play Billing connected, and cleanly falls back to
 * the configured base pack prices on web or while offline.
 */

export interface StoreProductDetails {
  productId?: string;
  id?: string;
  formattedPrice?: string;
  priceFormatted?: string;
  displayPrice?: string;
  price?: string | number;
  priceAmountMicros?: number | string;
  priceCurrencyCode?: string;
  currencyCode?: string;
  formattedOldPrice?: string;
  originalFormattedPrice?: string;
  originalPrice?: string | number;
  originalPriceAmountMicros?: number | string;
}

export interface PackPriceInput {
  id: string;
  price: string;
  oldPrice?: string;
  discountPct?: number;
}

export interface ResolvedPackPrices {
  price: string;
  oldPrice: string;
  currencyCode: string;
  isDynamic: boolean;
}

interface DragonsBillingNative {
  products?: Record<string, StoreProductDetails> | StoreProductDetails[];
  getProducts?: (ids: string[]) => Promise<StoreProductDetails[] | Record<string, StoreProductDetails>>;
  queryProductDetails?: (ids: string[]) => Promise<StoreProductDetails[] | Record<string, StoreProductDetails>>;
  purchase?: (productId: string) => Promise<{ purchased?: boolean } | null | undefined>;
}

interface NormalizedProduct {
  formattedPrice: string;
  formattedOldPrice: string;
  currencyCode: string;
  amount: number | null;
}

type PriceUpdateListener = () => void;

const productCache = new Map<string, NormalizedProduct>();
const listeners = new Set<PriceUpdateListener>();
let refreshInFlight: Promise<boolean> | null = null;

function getPreferredLocale(): string {
  try {
    const lang = document.documentElement.lang || navigator.language || 'tr-TR';
    if (lang === 'tr') return 'tr-TR';
    if (lang === 'de') return 'de-DE';
    if (lang === 'fr') return 'fr-FR';
    if (lang === 'en') return 'en-US';
    return lang;
  } catch {
    return 'tr-TR';
  }
}

function formatCurrency(amount: number, currencyCode: string): string {
  try {
    return new Intl.NumberFormat(getPreferredLocale(), {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${amount.toFixed(2)} ${currencyCode}`;
  }
}

function parseMicros(val: number | string | undefined): number | null {
  if (val === undefined || val === null || val === '') return null;
  const n = typeof val === 'number' ? val : Number(val);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n / 1_000_000;
}

function normalizeProduct(raw: StoreProductDetails): NormalizedProduct | null {
  const currencyCode = String(raw.priceCurrencyCode || raw.currencyCode || '').toUpperCase();
  let amount = parseMicros(raw.priceAmountMicros);
  if (amount === null && typeof raw.price === 'number' && Number.isFinite(raw.price) && raw.price > 0) {
    amount = raw.price;
  }

  let formattedPrice = String(
    raw.formattedPrice ||
      raw.priceFormatted ||
      raw.displayPrice ||
      (typeof raw.price === 'string' ? raw.price : ''),
  ).trim();

  if (!formattedPrice && amount !== null && currencyCode) {
    formattedPrice = formatCurrency(amount, currencyCode);
  }
  if (!formattedPrice) return null;

  let formattedOldPrice = String(
    raw.formattedOldPrice ||
      raw.originalFormattedPrice ||
      (typeof raw.originalPrice === 'string' ? raw.originalPrice : ''),
  ).trim();

  if (!formattedOldPrice && currencyCode) {
    const oldMicros = parseMicros(raw.originalPriceAmountMicros);
    const oldNum =
      oldMicros !== null
        ? oldMicros
        : typeof raw.originalPrice === 'number' && Number.isFinite(raw.originalPrice) && raw.originalPrice > 0
          ? raw.originalPrice
          : null;
    if (oldNum !== null) {
      formattedOldPrice = formatCurrency(oldNum, currencyCode);
    }
  }

  return { formattedPrice, formattedOldPrice, currencyCode, amount };
}

function ingestProducts(
  payload: StoreProductDetails[] | Record<string, StoreProductDetails> | null | undefined,
): boolean {
  if (!payload) return false;
  let changed = false;

  const store = (key: string, details: StoreProductDetails | undefined) => {
    if (!key || !details) return;
    const normalized = normalizeProduct(details);
    if (!normalized) return;
    const prev = productCache.get(key);
    if (
      !prev ||
      prev.formattedPrice !== normalized.formattedPrice ||
      prev.formattedOldPrice !== normalized.formattedOldPrice ||
      prev.currencyCode !== normalized.currencyCode
    ) {
      productCache.set(key, normalized);
      changed = true;
    }
  };

  if (Array.isArray(payload)) {
    for (const item of payload) {
      if (!item) continue;
      store(String(item.productId || item.id || ''), item);
    }
  } else if (typeof payload === 'object') {
    for (const [key, item] of Object.entries(payload)) {
      if (!item) continue;
      store(String(item.productId || item.id || key), item);
    }
  }

  return changed;
}

function notifyListeners(): void {
  listeners.forEach((cb) => {
    try {
      cb();
    } catch {
      // ignore listener errors
    }
  });
}

function getBilling(): DragonsBillingNative | null {
  const w = window as unknown as { dragonsBilling?: DragonsBillingNative };
  return w.dragonsBilling && typeof w.dragonsBilling === 'object' ? w.dragonsBilling : null;
}

export function resolvePackPrices(pkg: PackPriceInput): ResolvedPackPrices {
  const billing = getBilling();
  if (billing?.products) {
    ingestProducts(billing.products);
  }

  const cached = productCache.get(pkg.id);
  if (cached) {
    let oldPrice = cached.formattedOldPrice || pkg.oldPrice || '';
    if (!cached.formattedOldPrice && pkg.discountPct && pkg.discountPct > 0 && pkg.discountPct < 100 && cached.amount !== null && cached.currencyCode) {
      const ratio = 1 - pkg.discountPct / 100;
      const estimatedOld = cached.amount / ratio;
      oldPrice = formatCurrency(estimatedOld, cached.currencyCode);
    }
    return {
      price: cached.formattedPrice,
      oldPrice,
      currencyCode: cached.currencyCode,
      isDynamic: true,
    };
  }

  return {
    price: pkg.price,
    oldPrice: pkg.oldPrice || '',
    currencyCode: 'TRY',
    isDynamic: false,
  };
}

export async function refreshStorePrices(productIds: string[]): Promise<boolean> {
  const billing = getBilling();
  if (!billing) return false;

  let changed = false;
  if (billing.products) {
    changed = ingestProducts(billing.products) || changed;
  }

  const fetcher =
    typeof billing.queryProductDetails === 'function'
      ? billing.queryProductDetails.bind(billing)
      : typeof billing.getProducts === 'function'
        ? billing.getProducts.bind(billing)
        : null;

  if (!fetcher || productIds.length === 0) {
    if (changed) notifyListeners();
    return changed;
  }

  if (refreshInFlight) return refreshInFlight;

  refreshInFlight = fetcher(productIds)
    .then((result) => {
      const updated = ingestProducts(result) || changed;
      if (updated) notifyListeners();
      return updated;
    })
    .catch(() => {
      if (changed) notifyListeners();
      return changed;
    })
    .finally(() => {
      refreshInFlight = null;
    });

  return refreshInFlight;
}

export function onPricesUpdated(listener: PriceUpdateListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const api = {
  resolvePackPrices,
  refreshStorePrices,
  onPricesUpdated,
  getCachedProduct: (id: string) => productCache.get(id) || null,
};

(window as unknown as { DragonsBillingPricing?: typeof api }).DragonsBillingPricing = api;

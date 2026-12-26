// Image loading recovery & automatic retry guard for game assets
(() => {
  const RETRY_DELAYS = [2500, 6000];

  const markMissing = (el: EventTarget | null) => {
    if (!(el instanceof HTMLImageElement)) return;
    const isTitleArt = el.classList.contains('title-art');
    const isPlayText = el.id === 'titlePlayTextCutout';
    if (isPlayText) {
      el.classList.add('missing-art');
      return;
    }
    el.classList.add('missing-art');
    if (isTitleArt) {
      el.closest('.title-frame')?.classList.add('art-missing');
    }
    el.closest('.loading-crest-inner')?.classList.add('art-missing');
    const heroCard = el.closest('.hero-card');
    if (heroCard) {
      heroCard.setAttribute('data-hero-label', el.alt || (heroCard.classList.contains('ban') ? 'BAN' : 'HELAINE'));
      heroCard.classList.add('art-missing');
    }
    const albumCard = el.closest('.album-card');
    if (albumCard && !albumCard.classList.contains('locked')) {
      albumCard.classList.add('art-missing');
    }
  };

  const scheduleRetry = (el: EventTarget | null) => {
    if (!(el instanceof HTMLImageElement)) return false;
    const rawSrc = el.getAttribute('src') || '';
    if (!rawSrc || rawSrc.startsWith('data:')) return false;
    const isGameAsset =
      el.classList.contains('title-art') ||
      el.id === 'titlePlayTextCutout' ||
      rawSrc.includes('assets/');
    if (!isGameAsset) return false;
    const tries = Number(el.dataset.retryCount || 0);
    if (tries >= RETRY_DELAYS.length) return false;
    el.dataset.retryCount = String(tries + 1);
    const delay = RETRY_DELAYS[tries];
    setTimeout(() => {
      const current = el.getAttribute('src') || '';
      if (!current || (el.complete && el.naturalWidth > 0)) return;
      const base = current.replace(/[?&]_rt=\d+/, '');
      const sep = base.includes('?') ? '&' : '?';
      el.setAttribute('src', `${base}${sep}_rt=${tries + 1}`);
    }, delay);
    return true;
  };

  document.addEventListener('error', (ev) => {
    if (!(ev.target instanceof HTMLImageElement)) return;
    markMissing(ev.target);
    scheduleRetry(ev.target);
  }, true);

  document.addEventListener('load', (ev) => {
    const img = ev.target;
    if (!(img instanceof HTMLImageElement)) return;
    img.classList.remove('missing-art');
    delete img.dataset.retryCount;
    if (img.classList.contains('title-art')) {
      img.closest('.title-frame')?.classList.remove('art-missing');
    }
    img.closest('.loading-crest-inner')?.classList.remove('art-missing');
    img.closest('.hero-card')?.classList.remove('art-missing');
    img.closest('.album-card')?.classList.remove('art-missing');
  }, true);

  // Catch images that already failed before the listener attached
  window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('img').forEach((img) => {
      if (img.complete && img.naturalWidth === 0) {
        markMissing(img);
        scheduleRetry(img);
      }
    });
  });
})();

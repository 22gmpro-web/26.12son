# 8x8 Dragons — Modüler Mimari Haritası

Bu proje, eski ~31.000 satırlık tek `index.html` dosyasından çalışan düzeni **hiç bozmadan** ayrıştırılmış modüler yapıdır. Yeni özellik, denge değişikliği veya görsel güncelleme yaparken doğrudan ilgili dosyayı düzenlemeniz yeterlidir.

## Kök Giriş
- `index.html` — Sadece sade HTML iskeleti ve ilk boyama (anti-flash) başlık betiği (~890 satır).
- `vite.config.ts` — `src/game/modules.json` sırasındaki tüm motor modüllerini tek güvenli `virtual:game-engine` paketinde derler ve her derlemede sözdizimi doğrulaması yapar.
- `src/firebaseBridge.ts` — Firebase Auth & Cloud Save (bağımsız TS modülü).
- `src/pwaBridge.ts` — PWA Service Worker ve çevrimdışı mod rozeti (bağımsız TS modülü).

## Stiller (`src/styles/`)
Sıra `src/styles/index.css` içinde korunur (cascade bozulmaz):
- `01-core-screens.css` — Temel reset, değişkenler, giriş ekranı, karakter seçimi, giriş/kayıt, takma ad.
- `02-modals-hero.css` — Modal tabanı, ejderha albümü, kahraman ekranı, ayarlar, mağaza, promosyon, reklam.
- `03-meta-season.css` — Günlük giriş, görevler, arena biletleri, Royal Pass, ödül açılış ekranı.
- `04-arena.css` — 4x4 Ejderha Arenası, kanatlı arka plan, AI taktik modalı, canlı savaş sahnesi.

## Oyun Motoru (`src/game/`)
- `modules.json` — Modüllerin kesin yükleme sırası (yeni modül eklerken buraya yazılır).
- `bootstrap.ts` — Motor giriş noktası (`import 'virtual:game-engine'`).
- `assetRetry.ts` — Görsel yükleme hatası yakalama ve otomatik yeniden deneme.

### Motor Modülleri (`src/game/modules/`)
| Dosya | Sorumluluk |
|---|---|
| `01-constants.js` | Grid, maliyetler, EXP eğrileri, blok/ejderha/kahraman statları, yemler |
| `02-i18n.js` | `HEROES`, `I18N` (TR/EN/DE/FR), `PETS` ve ejderha tanımları |
| `03-audio.js` | Web Audio API ses motoru, kombo ve ejderha seslendirmeleri |
| `04-meta.js` | Macera seviyeleri, günlük görevler, seri ödülleri, Royal Pass, rozetler |
| `05-canvas-layout.js` | Canvas DPR, ekran yerleşimi, 3D taş sprite önbelleği |
| `06-state-save.js` | Oyun durumu, `localStorage` & bulut kayıt, parça üretici |
| `07-dragons-cinematic.js` | 5 ejderha sinematik güçleri, yumurta açılışı, küre EXP sistemi |
| `08-powers-placement.js` | Bomba, yenileme, 200G çağrı, yerleştirme, hat temizleme, kombo eğrisi |
| `09-input.js` | 1:1 sürükle-bırak, dokunma/fare olayları, kısayollar, admin paneli |
| `10-update.js` | Güncelleme döngüsü, parçacıklar, küreler, dış element VFX |
| `11-dragon-art.js` | Ejderha arma ve silüet çizimleri |
| `12-rendering.js` | Tahta, HUD, alt bar, dock, modal çizimleri |
| `13-overlays.js` | Giriş ekranı canlı efektleri, kahraman seçimi, albüm, mağaza, görev UI |
| `14-bootstrap.js` | İlk kayıt yükleme, dil uygulama, resize/orientation dinleyicileri |
| `15-arena.js` | 4x4 Taktik Arena, 4 rakip, AI taktik analizi (10/gün), canlı savaş |
| `16-gameloop.js` | Ana `requestAnimationFrame` döngüsü |

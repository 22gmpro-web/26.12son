# 8x8 Dragons — Android APK Oluşturma Rehberi

Proje **Capacitor** ile Android APK üretmeye hazır hale getirildi (`capacitor.config.json`).

## Yöntem 1: Bilgisayarda Android Studio ile (En rahat düzenleme)
1. Projeyi bilgisayarına indir / klonla ve terminalde çalıştır:
   ```bash
   npm install
   npm run build
   npx cap add android
   npx cap sync android
   npx cap open android
   ```
   *(Sonraki güncellemelerde sadece `npm run apk:prepare` çalıştırman yeterli.)*
2. Android Studio açılınca üst menüden:
   - **Test için:** `Build > Build Bundle(s) / APK(s) > Build APK(s)`
   - **Akıcı gerçek kullanım (Önerilen):** `Build > Generate Signed App Bundle / APK > APK > Release`
   > **Not:** `Debug` APK hata ayıklama açık olduğu için mobilde daha ağır çalışır; en yüksek FPS için **Release** APK oluştur.

## Yöntem 2: Android Studio olmadan (GitHub ile otomatik)
1. Kodu GitHub depona gönder (push).
2. GitHub'da **Actions** sekmesine gir → **Build Android APK** iş akışı otomatik çalışır (veya `Run workflow` ile başlat).
3. İşlem bitince **Artifacts** bölümünden doğrudan telefona kurulabilen imzalı **`8x8-dragons-release-signed-apk`** dosyasını indir.
   - *(Kalıcı Google Play Store imzası için **Settings → Secrets and variables → Actions → Secrets** altına `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` ve `ANDROID_KEY_PASSWORD` ekleyebilirsin; eklenmezse doğrudan test kurulumu için geçici bir release anahtarıyla otomatik imzalanır.)*

## APK İkon / İsim Değiştirme
- Uygulama adı ve paket kimliği: `capacitor.config.json` (`appName`, `appId`)
- İkonlar: `public/pwa-512x512.png` (Android Studio içinde `res > New > Image Asset` ile launcher ikonu kolayca değiştirilebilir).

## AdMob Canlıya Geçiş (Kod Değiştirmeden)
Uygulama şu an güvenli olarak Google'ın resmi **test reklam ID'leriyle** kuruludur (webde simülasyon, Android APK'da gerçek test reklamı çalışır).
AdMob hesabın açıldığında GitHub depo ayarlarından (**Settings → Secrets and variables → Actions → Variables**) şu 3 değişkeni eklemen yeterli:
- `ADMOB_APP_ID` → AdMob Uygulama Kimliğin (`ca-app-pub-...~...`)
- `VITE_ADMOB_REWARDED_ID_ANDROID` → Ödüllü Reklam Birim Kimliğin (`ca-app-pub-.../...`)
- `VITE_ADMOB_TEST_MODE` → `false`

Sonraki APK derlemesinde tüm ödüllü reklam noktaları otomatik olarak canlı AdMob ile çalışacaktır.


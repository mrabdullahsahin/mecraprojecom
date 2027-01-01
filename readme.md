# Mecra Proje sitesi

Node 20 ve üzeri gerekir.

    npm ci             # bağımlılıkları kurar (ilk sefer)
    npm run build      # siteyi depo köküne üretir

## Yeni proje eklemek
1. `icerik/projeler/` içinde yeni bir klasör açın. Klasör adı sayfanın adresi olur (ör. `meram-villa-projesi`).
2. İçine `1.jpg`, `2.jpg` ... görselleri koyun. İlk görsel kapaktır.
3. `proje.json` yazın: `ad`, `tur`, `yer`, `m2`, `yil`, `metin` (paragraf listesi), isteğe bağlı `alt` (görsel açıklamaları) ve `odak` (kare kırpımın yatay merkezi, ör. "42% 50%").
4. `npm run build`.

Başlıktaki sayı, ölçekli kareler, proje sayfası, site haritası, yapısal veri ve paylaşım görseli kendiliğinden güncellenir.
Telefon, adres, ekip, referans ve sosyal medya: `icerik/site.json`.

## Hero aşamaları
Ana sayfanın girişi kaydırdıkça dört aşamadan geçer: Proje, Tasarım, Uygulama, Teslim. Sağdaki çubuk ilerlemeyi gösterir, etiketler ilgili aşamaya götürür. Aşama adları ve yerleri `yap.mjs` içinde, geçişler `kaynak/hero.js` içindedir.

## Klasörler
- `icerik/`: projeler, ekip, referanslar, logo ve hero katmanları (elle düzenlenir)
- `kaynak/`: stil, betikler, kat planı ve simgeler (elle düzenlenir)
- `index.html`, `content/`, `img/`, `font/`, `site.js`, `hero.js`, `404.html`, `sitemap.xml` ve diğer kök dosyalar üretilir; elle değiştirmeyin.

GitHub Pages `main` dalının kökünü yayınlar. Üretilen dosyaları da commit'leyin.

## Katkı
Geliştirme `dev` dalında yapılır. Çalışmaya başlamadan önce [AGENTS.md](AGENTS.md) içindeki kuralları okuyun; `CLAUDE.md` aynı kurallara yönlendirir.

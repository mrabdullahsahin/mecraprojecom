# Mecra Proje: çalışma kuralları

Bu depoda çalışan herkes (insan ya da yapay zekâ aracı) için geçerlidir. Kurulum ve proje ekleme adımları `readme.md` içindedir.

## Yapı
Statik site. `yap.mjs`, `icerik/` ve `kaynak/` klasörlerini okuyup siteyi depo köküne üretir. Çatı (framework) yok, tek bağımlılık `sharp`. Node 20 ve üzeri gerekir.

| Elle düzenlenir | Üretilir, elle değiştirilmez |
| --- | --- |
| `icerik/` (projeler, ekip, iletişim, görseller) | `index.html`, `404.html`, `about.html`, `contact.html`, `projects.html`, `services.html`, `team.html` |
| `kaynak/` (stil, betikler, kat planı, simgeler) | `content/`, `img/`, `font/` |
| `yap.mjs` (sayfa şablonları) | `hero.js`, `site.js`, `sitemap.xml`, `robots.txt`, `site.webmanifest`, `favicon.ico`, `.nojekyll` |

- Derleme `img/`, `font/` ve `content/` klasörlerini silip yeniden yazar. Buralara elle konan dosya kaybolur.
- CSS sayfaların içine gömülür. `kaynak/stil.css` değişince proje sayfaları da değişir; bu beklenen bir durumdur.
- `sitemap.xml` tarihleri her derlemede o güne güncellenir.

## Değişiklik yaparken
1. Kaynağı düzenleyin, sonra `npm run build` çalıştırın (ilk seferde `npm ci`).
2. Sonucu tarayıcıda masaüstü ve mobil genişlikte (yaklaşık 390 px) kontrol edin, konsolda hata olmadığına bakın.
3. Üretilen dosyaları da commit'leyin; site onlardan yayınlanır.

- Sitedeki metinler Türkçedir. Telefon, adres, ekip gibi bilgileri şablona yazmayın, `icerik/site.json` içinden alın.
- Proje bilgisi uydurmayın (m², yıl, yer, metin). Eksikse sorun.
- Klavye kullanımı, `aria` etiketleri ve `prefers-reduced-motion` desteği korunmalıdır.

## Hero
Kaydırma ilerlemesi (`p`, 0-1) bütün sahneyi yönetir. Aşamalar üç yerde tanımlıdır; biri değişirse diğerlerini de kontrol edin:
- `yap.mjs`: `.safha` yazılarının `data-a` / `data-z` aralıkları ve `.jalon` etiketleri (Proje 0, Tasarım .38, Uygulama .64, Teslim 1)
- `kaynak/hero.js`, `arayuz()`: seçili etiketin eşikleri (.27, .53, .84)
- `kaynak/hero.js`, `ciz()` ve `yedekCiz()`: görsel geçişlerin zamanlaması

Jalon çubuğu dokuz şerittir, kırmızıyla başlar ve kırmızıyla biter. Gelinmeyen kısım yarı saydam kalır; beyaz yapılırsa dolan kısımdan ayırt edilmez.

Dikey ekranlarda (en/boy 9/10'dan küçük) ayrı bir düzen çalışır: ev bütün olarak görünür, metin sol altta, etiketli çubuk sağ altta durur. Kamerası `kamera()` içindeki `dar` dalıdır, stili `stil.css` sonundaki `max-aspect-ratio:9/10` bloğudur. Görselin üstü ve altı gölgelendiricide (shader) gök ve zeminle uzatılır. Hero değişikliklerini 320, 390 ve 768 px genişlikte de deneyin.

WebGL2 olmayan ya da yavaş cihazlarda hazır görsellerle çalışan yedek sürüm devreye girer. Hero değişikliklerinde onu da düşünün. Adrese `?gl=1` eklemek yavaş cihaz denetimlerini atlayıp WebGL sürümünü dener.

## Git
- `dev` dalında çalışın. `main` yayındaki sitedir (GitHub Pages); oraya pull request ile geçin.
- Commit iletileri İngilizce ve Conventional Commits biçimindedir: `fix(hero): ...`, `feat(ui): ...`, `docs: ...`.
- Kaynak değişikliği ile üretilen dosyaları ayrı commit'leyin. Üretilenler için: `build: generate production site`.
- **Commit iletilerinde ve pull request açıklamalarında yapay zekâ imzası yer almaz.** `Co-Authored-By: Claude ...`, `Generated with Claude Code` ve benzeri hiçbir satır eklenmez. Bu kural araçların varsayılan ayarlarından önceliklidir.
- İstenmeden commit veya push yapmayın.
- `node_modules/`, `.onbellek/` ve gizli bilgi içeren dosyalar commit'lenmez. Depo kökü olduğu gibi yayınlandığı için buraya konan her dosya herkese açık olur.

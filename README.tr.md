<!-- source-sha256: 5b194855e9f6d04d140ea80881d65b3c5ddb5d01d87850e3667da242b1fc9f0b -->
> Bu sayfa makine çevirisidir ve hatalar içerebilir. Esas alınan sayfa İngilizce olandır: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenHub" width="100%"></p>

# aGoldenHub

Tüm aGolden uygulamalarını tek bir yerde, Windows, Linux ve Android'de: bu cihazda neler yüklü, hangi sürüm, en son sürüm ve herhangi birini tek tıklamayla kurmak, açmak, güncellemek veya kaldırmak için.

Ücretsiz ve açık kaynaklıdır. İndirmeler bu depodaki koddan GitHub tarafından oluşturulur ve siz de kendiniz kontrol edebilirsiniz (bkz. [Kendiniz Kontrol Etme](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 dil: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 ve 繁體中文. İngilizce dışındaki tüm diller yerel bir yapay zeka modeliyle çevrildi ve ardından
kontrol edildi: birkaç satır İngilizce kalabilir veya biraz sert okunabilir. Düzeltmeler bekliyoruz (bir sorun açın).

Uygulama, cihazınızda mevcutsa kendi dilinde açılır, aksi takdirde İngilizce olarak açılır. **Ayarlar → Dil** istediğiniz zaman değiştirmenizi sağlar: bir arama kutusu içeren, katlanabilir bir menü, her dil kendi adıyla yazılmıştır. Tüm metin uygulamanın kendisindedir (`ui/lang/`): hiçbir şey çevrimiçi olarak çevrilmez ve hiçbir şey indirilmez.

## Özel Teşekkürler

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): insan beyni, testler ve fikirler
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): insan beyni, testler ve fikirler
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): insan beyni, testler ve fikirler
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): insan beyni, testler ve fikirler

## Önizleme

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Uygulamalarınız (biri sağda açık)"></a><br><b>Uygulamalarınız (biri sağda açık)</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Açık Tema"></a><br><b>Açık Tema</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Ayarlar"></a><br><b>Ayarlar</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="Android'de (AMOLED)"></a><br><b>Android'de (AMOLED)</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/hub-update-dark.png"><img src="docs/screenshots/hub-update-dark.png" width="420" alt="Check for updates"></a><br><b>Güncelleme kontrol et</b></td></tr>
</table>

<sub>Ekran görüntüleri uygulamanın kendisidir: bu koddan oluşturulmuş ve uydurma bir uygulama listesiyle (hangilerinin kurulu olduğu, sürümleri, yenilikler) başlatılmıştır; içlerindeki hiçbir şey gerçek bir bilgisayardan gelmez ve yollar `C:\Users\You\…` şeklindedir. Telefon resmi, aynı sayfanın telefon boyutunda, Android görünümündeki hâlidir.</sub>

## İlk Başlatma

Uygulamayı ilk açtığınızda (ve bir güncellemeden sonra bir kez), kısa bir **Başlangıç Ayarı** tüm ayarları birkaçar birkaçar gezinerek yapar. Değişiklik yapmadığınız sürece hiçbir şey değişmez; **Başlangıç Ayarını Atla** her şeyi olduğu gibi bırakır ve Ayarlar → Başlangıç Ayarı → **Başlangıç Ayarını Tekrar Çalıştır** tekrar gösterir. **Çıkışta Onayla** (Ayarlar, kapalı) X ve Çıkış'ın önce sormasını sağlar.

## Ne İşe Yarar

- **Her aGolden uygulamasını tek bir listede:** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), [aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public), [aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) ve [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), ayrıca [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app), [aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public), [aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public), [aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public), [aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public), [aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public), [aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) ve [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) Windows ve Linux'ta, sahip olduğunuz sürüm ve en son sürümle birlikte. [aGoldenNovelMaker](https://github.com/SirGoldenTaco/agoldennovelmaker-public) ve [aGoldenCOF](https://github.com/SirGoldenTaco/agoldencof-public) da listede, Windows'ta.
- **Tek tıklama:** Kur, Aç, Güncelle, Kaldır ve her uygulamanın GitHub sayfasına bağlantı. Windows ve Linux'ta, kurulu bir uygulamanın kartındaki **Klasörü aç** ve **Dosyalar** seçenekleri, uygulamanın kurulu olduğu klasörü ve dosya klasörünü açar.
- **Fayanslar hâlinde uygulamalarınız:** bir arama kutusu (isimler ve açıklamalar; **Esc** temizler) ve filtreler: **Tüm uygulamalar**, **Güncellemeler**, **Çalışan**, **Kurulu**, **Kurulu değil**. Yeşil bir nokta çalışan bir uygulamayı, **↑** güncellemesi olan bir uygulamayı işaretler. Bir fayansa tıklamak o uygulamanın ayrıntılarını ve düğmelerini gösterir (bilgisayarda sağ tarafta; **✕** veya **Esc** kapatır); çift tıklama kurulu bir uygulamayı açar.
- **İlk başlatma:** aGoldenHub, GitHub'dan bir kez bilgi isteyene kadar, bir satır *Yüklenebilir olanları görmek için Güncellemeleri Kontrol Et'e basın* (Android: *Aşağı çekin…*). Hiçbir şey otomatik olarak istenmez.
- **Fayansların sırası:** önce aGoldenHub, sonra şu anda çalışan uygulamalar, sonra diğer kurulu uygulamalarınız (en son kullandığınız önce), sonra kurulu olmayan uygulamalar ve en son bu cihaza kurulamayanlar. "En son kullanılan" yalnızca bu bilgisayarın zaten gösterdiği şeydir: her uygulamanın penceresinin nerede kaydedildiğinin tarihi (kendi `window.json` / `tray.json` dosyası, yalnızca okunur), aGoldenHub başlatıldığından beri açılan uygulamalar (bellekte saklanır, kaydedilmez) ve yalnızca *Uygulamalarımı kullanım sıklığıma göre sırala* etkinse, buradan önce açılan uygulamalar ve en son ön planda olan uygulama.
- **Sırala (Windows ve Linux):** aramanın yanındaki **Sırala** menüsü kutucukları **Olağan sıra** (yukarıda), **A–Z**, **Son kullanılan** veya **En çok kullanılan** düzenine koyar (En çok kullanılan yalnızca *Uygulamalarımı kullanım sıklığıma göre sırala* açıkken sayılır; değilse Son kullanılan ile aynıdır). aGoldenHub ilk sırada kalır ve bu cihaz seçiminizi hatırlar.
- **Bir uygulamayı açma:** fayansı veya düğmesi altın renginde yanıp söner ve uygulama çalışana kadar **aGoldenX açılıyor!** der (zaten çalışan bir uygulama ön plana getirilir ve **aGoldenX açık** der). 15 saniye sonra çalışmıyorsa veya Windows'un yönetici isteminde Hayır: bunu söyler (*başlamadı*, *Windows isteminde İptal edildi*). Yalnızca bu bilgisayar hangi programların çalıştırılacağını sorar; hiçbir şey çevrimiçi gitmez.
- **Güncellemeleri kontrol et:** tüm uygulamaları aynı anda kontrol eder (Windows: üstteki düğme; Android: aşağı çekin) ve bulduklarını gösterir, **Hepsini güncelle** ve **Sonra** seçenekleriyle. **Hepsini güncelle** veya bir uygulamanın kendi **Güncelle** düğmesine basana kadar hiçbir şey indirilmez, *Güncellemeleri kontrol ettiğimde hemen yükle* seçeneğini (Ayarlar → Güncellemeler, kapalı) açmadığınız sürece.
- **Güncelleme ekranı:** uygulamalar güncellenirken, bir zaman çizelgesi nelerin kontrol edildiğini ve her uygulamanın indirilip kurulduğunu gösterir, **Bunu takiben durdur**, güncellenmeyen bir uygulama için **Yeniden dene** ve **Uygulamalara geri dön** seçenekleriyle. *Güncelleme ekranını kendi kendine kapat* (Ayarlar → Güncellemeler, kapalı) ayarı, her şey sorunsuz ilerlediğinde ayarladığınız saniye sonra kapatır.
- **Kapatılamayan bir uygulama** (yönetici olarak çalışan veya kendini yeniden başlatan) hala güncellenebilir, kaldırılabilir, durdurulabilir veya zorla kapatılabilir: Hub önce uygulamanın kendi `Ayarlar` klasöründeki küçük bir not dosyası (`quit.txt`) aracılığıyla çıkmasını ister, ardından kapatır ve yalnızca bu başarısız olursa Windows'tan yönetici hakları ister (tek bir Windows istemi; **Hayır** çalışır durumda bırakır). Güncellemesinden önce açık olan bir uygulama, sonrasında tekrar açılır.
- **Her indirme kontrol edilir:** SHA-256'sı, GitHub'ın o sürüm için listelediğiyle eşleşmelidir, aksi takdirde kurulmaz.
- **Uygulamaların nereye gittiği (Windows):** **Kur** önce sorar (Windows; Linux'ta uygulamalar `~/Applications` içine gider, her biri ayarlarını ve dosyalarını `~/aGolden/<app>` içinde saklar): varsayılan olarak kendi Windows hesabınızın klasörü, `C:\Users\<you>\aGolden\<app>` (uygulamanın .exe dosyası orada, `Ayarlar` ve `Dosyalar` yanında), veya **Başka bir klasör seç…** ile işaretlenmemiş bir kutu *Masaüstünde kısayol oluştur* (son seçiminiz hatırlanır). Yalnızca hesabınız `C:\Users\<you>\aGolden` klasörünü açabilir (kullanıcı klasörünüzün geri kalanı gibi), bu nedenle paylaşımlı bir bilgisayardaki her hesap kendi klasörüne sahiptir. **Ayarlar → Yeni uygulamaları şurada yükle** varsayılan klasörü seçer. Seçtiğiniz bir klasör kendi izinlerini korur: doğrudan bir sürücüye (`C:\`, `D:\`) yapılan bir klasör, bilgisayardaki her hesap tarafından açılabilir, bu nedenle aGoldenHub yeni ve boş bulursa, yalnızca hesabınıza açar (Windows'un kendi `icacls.exe` komutuyla). Mevcut bir klasörü seçerseniz ve diğer hesaplar açabiliyorsa, uygulamalarınız ve dosyalarınız onlar için de açık kalır. Daha önce farklı bir konumda (örneğin `%LOCALAPPDATA%\Programs`, önceki sürümlerden) kurulu uygulamalar orada kalır ve orada güncellenir.
- **Kendi klasörüne taşı:** .exe dosyası başka bir yerde olan bir uygulama **Kendi klasörüne taşı** gösterir: yalnızca bastığınızda (ve bir açılır pencerede **Evet** dediğinizde, **Kaynak** ve **Hedef** gösterilir), .exe dosyası `C:\Users\<you>\aGolden\<app>`'ye gider, kısayolları ve "Windows ile başlat" ayarları takip eder ve eski klasör boşsa gider. aGoldenHub kendisi için de aynısını yapabilir (daha sonra yeni klasörden yeniden başlar). Hiçbir .exe dosyası bu evet olmadan hareket etmez.
- **Diğer uygulamalar için komut penceresi yok:** başka bir uygulamayı kurarken veya güncellerken, aGoldenHub yeni .exe dosyasını kendisi kopyalar (başka bir şey başlatılmaz). Yalnızca aGoldenHub'ın kendisini güncellerken küçük bir komut penceresi birkaç saniye gösterilir (Windows'un kendi komut istemi, kapandıktan sonra yeni aGoldenHub.exe'yi yerleştirir, ardından açar); açılır penceresi önce bunu söyler.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)** Windows'ta diğerleri gibi tek bir .exe dosyasıdır.
- **Linux'ta:** uygulamalar `~/Applications` içine gider (kendi klasörünüz, yönetici hakları yok). İsteğe bağlı (kapalı): *Uygulamaları uygulama menüsüne ekle* (her uygulama için `~/.local/share/applications` içinde bir küçük `.desktop` dosyası).
- **Güncelleme bildirimleri (isteğe bağlı):** *Güncellemeler hakkında beni bilgilendir* seçeneğini açana kadar kapalı, Windows'ta tepside kontrol edilir.
- **İnternet kapalı başlar.** Ayarlar → AI/İnternet → **İnternet**, Hub'ı ilk açtığınızda kapalıdır: bu cihazda nelerin kurulu olduğunu gösterir; kontrol etme, kurma ve güncelleme siz açana kadar *Bu uygulamada İnternet kapalı* der. Yeniden kapatmak, önce durduracağı her şeyi listeler. Bundan etkilenmeyen: *Güncellemeler hakkında beni bilgilendir* (Ayarlar → Genel, kendi anahtarı, kapalı). Android'de İnternet'i kapatmak bunu da durdurur.
- **✨ Yenilikler (isteğe bağlı):** bir güncellemede neler değiştiği, düz bir dille, seçtiğiniz AI'den. Yeniden okumanız için saklanır: uygulamanın kutucuğunda ve Ayarlar → Güncellemeler altında (Hub için son 5, diğer her uygulama için son 3). *Güncellemeden sonra yenilikleri kendiliğinden oku* (Ayarlar → Genel, kapalı): basmadan, her güncellemeden sonra bir kez.
- **AI Kapalı olarak başlar.** Ayarlar → AI/İnternet → **Kim yanıtlar ✨** **Kapalı** olarak başlar: her ✨ düğmesi gizlidir ve hiçbir şey bir AI'ye asla gönderilmez. Seçenekler: **Claude** (kendi Claude API anahtarınız), **OpenRouter** (kendi OpenRouter anahtarınız; ücretsiz veya ücretli modeller), **Başka hizmet** (yazdığınız herhangi bir OpenAI uyumlu adres ve anahtar) ve **Bu bilgisayarda (Ollama)** (bu bilgisayardaki bir model: hiçbir şey dışarı çıkmaz). İnternet kapalıyken yalnızca Ollama yanıt verebilir.
- **Yedekleme (isteğe bağlı, kapalı):** Ayarlar'ın yanındaki kaydet simgesi. Hub'ın ayarlarının bir kopyası (ayar dosyaları ve sayfanın kendi ayarları; anahtarlarınız yalnızca parolayla kilitlenmiş bir kopyada) seçtiğiniz yerlere gider: **bir klasör** (OneDrive, Google Drive veya Dropbox klasörleri de olur), **bir USB bellek** (takıldığında kopyalanır) veya **WebDAV / Nextcloud** (yazdığınız bir adres; yalnızca İnternet açıkken). **Her değişiklikte**, **Günde bir kez** veya **Yalnızca bastığımda**; her yerde son 10 kopya saklanır ve her kopya ayrıca `C:\Users\<you>\aGolden\aGoldenHub\Backups` içinde de saklanır. **Parolayla kilitle**: kopya şifrelenir (AES-256-GCM, parolanızdan scrypt ile üretilen bir anahtarla); parola kurtarılamaz. **Karşılaştır** bir kopyanın neleri değiştireceğini gösterir ve **Geri getir** onu geri yükler (önce mevcut durumun bir kopyası alınır). Her kopya cihazı uydurma bir etiketle adlandırır (*PC 4F2A* gibi), asla bilgisayarınızın adıyla değil. Android'de Ayarlar'dadır: uygulamanın kendisinde, seçtiğiniz **bir klasörde** (SD kart veya USB bellek de olur) ya da **WebDAV / Nextcloud** üzerinde bir kopya.
- **Dokunmatik ekranlar:** sekme değiştirmek için sola veya sağa kaydırın.
- **Uygulamalarımı kullanım sıklığıma göre sırala (isteğe bağlı, kapalı):** aGoldenHub çalışırken hangi uygulamanın ön planda olduğunu ve buradan açtığınız uygulamaları not eder, yalnızca bu bilgisayarda, en çok kullandıklarınızı ilk sıraya koymak için ( *Dokunduğu şeyler* bölümüne bakın). **Kapalı: hiçbir şey not edilmez** ve daha önce not edilenler unutulur; liste alfabetik kalır ve üstteki fayanslar yukarıda açıklandığı gibi çalışır.
- **Yönetici olarak çalıştır (isteğe bağlı, Windows, kapalı, uygulama başına):** yalnızca bundan fayda sağlayan uygulamalarda; diğerleri bunun yerine **Yönetici yetkisi gerekmiyor!** der. Önce açmak, aGoldenHub'ın kendi açılır penceresini açar: **Yönetici olarak, <uygulama> ayrıca:** bu uygulamanın listesiyle, ardından bunun ne anlama geldiği (PC'ye tam erişim, Windows her seferinde sorar). Yalnızca **Aç** açar (**İptal**, **✕** ve **Esc** kapalı bırakır). Ardından aGoldenHub, Windows'un *Yönetici olarak çalıştır* istemini kullanarak o uygulamayı kendi yardımcı programı aracılığıyla açar, her seferinde; **Hayır** kapalı bırakır. Kaldırılan bir uygulama bunu temizler ve yeni bir kurulum olmadan başlar. Yalnızca gerçekten ihtiyacı olan bir uygulama için açın. Fayans görünümünde, yönetici olarak açılacak şekilde ayarlanmış bir uygulama altın renginde bir **Yönetici** işareti gösterir; kurulmuş ancak ayarlanmamış bir uygulama aynı işareti gri renkte gösterir.

  | App | Yönetici olarak ayrıca şunları yapabilir |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | Hızlı sürücü okuma (tüm bir NTFS sürücüsünün dosya tablosu, Alan ve Bul için); Windows'un geçici dosyalarını, Windows Update indirmelerini, Teslimat Optimizasyonu önbelleğini, tam bellek dökümünü, NVIDIA sürücü kurulumu kalıntılarını ve Windows'un eski kurulum günlüklerini temizleme; yalnızca yöneticilerin açabileceği klasörleri okuma |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | Bir oyun için kilitlenme dökümlerini açma veya kapama, sürücü sağlığını kontrol etme ve ağ kartı düzeltmeleri yapma, Windows her seferinde sormadan |
| Diğer tüm uygulamalar | Yöneticiden hiçbir kazanç yok! |

- **Android'de Root (isteğe bağlı, kapalı):** *Sormadan Kur* Android'in istemi olmadan kurar; *Uygulamalarımı otomatik olarak güncelle* uygulamalarınızı arka planda güncel tutar. *Hemen Kur* (başlattığınız kontroller için) dışında, güncellemelerin kendi kendine kurulmasının tek yoludur.
- **Başlat menüsü kısayolları (isteğe bağlı, kapalı, Windows):** *Bir uygulama kurulurken Başlat menüsü kısayolu ekle*. Kapalı: uygulamalarınızı Hub'dan **Aç** ile açın.
- **Temiz Kaldırma:** uygulamanın .exe dosyasını, `Ayarlar`ını ve yardımcı programlarını (`bin`), Başlat menüsü ve masaüstü kısayollarını ve "Windows ile Başlat" girdisini kaldırır. Kaydedilmiş **Dosyalar**ınız, *Ayrıca kaydedilmiş dosyalarımı sil (N dosya, X MB)* kutusunu işaretlemediğiniz sürece (işaretlenmemiş, kaydedilmiş dosya varsa gösterilir); seçtiğiniz bir klasörde kaydettiği dosyalar her zaman kalır. ⚠️ Kaldırma geri alınamaz: ayarlarında sakladıklarını, örneğin [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public)'nin taslaklarını ve Benim memlerimi, [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public)'ın zamanlayıcılarını ve alarmlarını veya [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public)'ın kaydedilmiş taramalarını siler.
- **Görünümünüz:** Açık, Koyu ve AMOLED temaları, metin boyutu; sistem tepsisine küçültme / kapatma ve *Windows ile Başlat* (Linux: *Oturum açtığımda başlat*), hepsi kapalı. Linux'ta tepsi simgesi AppIndicator desteği gerektirir (GNOME'da bir uzantı).
- **Ayarlar → Günlükler (Windows ve Linux):** Hub, neyin yanlış gittiğini bulmaya yardım için kendi hatalarının kısa bir listesini yalnızca bu bilgisayarda tutar: `Settings` klasöründe `logs\errors.txt`, en fazla 512 KB, artı bir eski dosya. Hiçbir şey gönderilmez. **Günlüklerimi dışa aktar…** kişisel ayrıntıları önce çıkarılmış bir kopya kaydeder (kullanıcı adınız, bu bilgisayarın adı, ana klasörünüz, e-posta ve internet adresleri, anahtarlar) ve kaydetmeden önce gösterir. **Günlükleri sil** listeyi boşaltır, sıfırlama da öyle.
- **Ayarlar → Uygulamanın yeri (Windows ve Linux):** aGoldenHub'ın kendi `.exe` (AppImage) dosyasının yeri. **Göster** klasörünü açar; **Taşı…** onu seçtiğiniz bir klasöre kopyalar ve siz onaylayınca oradan yeniden başlar. *Windows ile birlikte başlat* ile masaüstü, Başlat menüsü ve görev çubuğu kısayollarınız onu izler; yeni kopya çalışınca eski dosya silinir. Ayarları olduğu yerde kalır.

**Her şey kapalı başlar.** Ayarlar'daki her anahtar ilk açtığınızda kapalıdır (İnternet de, AI da Kapalı'dadır) ve uygulama siz İnternet'i açıp bir şeye tıklayana kadar çevrimiçi olmaz. Tema, bir tane seçene kadar cihazınızın açık / koyu ayarını izler.

## İndirin ve çalıştırın

### Windows 10 / 11 (64-bit)
1. En son sürümü [buradan](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) indirin **`aGoldenHub.exe`**.
2. Çalıştırın. Kurulum gerektirmez.
3. Dosya kod imzalı değil (her yıl para tutuyor), bu yüzden Windows *"Windows bilgisayarınızı korudu"* uyarısı verebilir*: **Diğer Bilgiler → Yine de Çalıştır**'a tıklayın. Dosyanın gerçekten bu koddan oluşturulduğundan emin olmak için [kendiniz kontrol edin](#checking-it-yourself).

### Linux (64-bit)
1. En son sürümü [buradan](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) indirin: **`aGoldenHub.AppImage`**.
2. Çalıştırma izni verin: sağ tıklayın → Özellikler → *Dosyanın program olarak çalıştırılmasına izin ver*, veya `chmod +x aGoldenHub.AppImage`.
3. Açın. Kurulum gerektirmez, yönetici hakları gerekmez. İstediğiniz herhangi bir yere koyabilirsiniz, örneğin `~/Applications` klasörüne, kurduğu uygulamalarla birlikte. Açılmazsa, nedeni görmek için bir terminalden başlatın; bazı sistemlerin AppImage'ler için FUSE 2'ye ihtiyacı vardır (Ubuntu 24.04 veya daha yeni: `sudo apt install libfuse2t64`).

### Android 10 veya daha yeni
1. **`aGoldenHub.apk`** dosyasını [en son sürümden](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) telefonunuza indirin.
2. Açın ve Android sorunca tarayıcınızın uygulamaları yüklemesine izin verin.
3. Kurun. Güncellemeler yalnızca bu depodan gelir.

.exe ve AppImage dosyaları, koyduğunuz herhangi bir klasörden çalışır ve istediğiniz zaman taşıyabilirsiniz: uygulamanın sakladığı şeyler kendi klasöründe bulunur (bkz. [Nereye saklar](#where-it-keeps-things)), asla yanında değil.

## Neleri Saklar

- **Windows:** Uygulamanın sakladığı her şey, kendi Windows hesabınızdaki tek bir klasörde bulunur: `C:\Users\<you>\aGolden\aGoldenHub`:
  `Settings` (listesi, ayarlar, güncelleme günlüğü, her uygulama için GitHub'ın en son yanıtladığı (en son sürüm, indirme bağlantıları), GitHub'ın saatlik limiti aşıldıysa bitiş zamanı, *Yönetici olarak çalıştır* olarak ayarladığınız uygulamalar, kurulum klasörü ve masaüstü kısayolu seçimleriniz, eklerseniz anahtarlarınız ve yalnızca kullanım sıralaması etkinse kullanım verileri), `Backups` (yalnızca Yedekleme'yi kullanırsanız) ve uygulama bir yardımcı programa ihtiyaç duyarsa, `bin` (her başlatmadan önce SHA-256'sına göre kontrol edilir; hiçbir şey geçici bir klasörden çalıştırılmaz). Yalnızca hesabınız bunu açabilir, bu nedenle paylaşımlı bir bilgisayardaki her hesabın kendi klasörü vardır.
- **Linux:** Aynı şekilde, `~/aGolden/aGoldenHub` içinde.
- **Android:** Ayarlar ve anahtarlar uygulamanın içinde kalır.
- **.exe (veya AppImage) herhangi bir klasörde bulunabilir** ve istediğiniz zaman taşıyabilirsiniz: hiçbir şey bulunduğu yere bağlı değildir. Kendisi asla hareket etmez.
- **Daha eski bir sürümden geçiş:** ayarları bir kez `%APPDATA%\aGoldenHub` (Linux `~/.config/aGoldenHub`) konumundan buraya taşır; eski klasör yalnızca kopyalama kontrol edildikten sonra kaldırılır. Daha eski bir sürümün hala doslar içerdiği bir dosya klasörü, kullanılmaya devam eder (hiçbir şey kendi başına hareket etmez).
- **Anahtarlar ve parolalar (AI anahtarlarınız ile WebDAV ve Yedekleme parolaları) şifreli olarak saklanır:** Windows'ta hesabınız için Windows'un kendi korumasıyla (DPAPI), Linux'ta sistem anahtar halkasında (anahtar halkası yoksa: yalnızca uygulama çalışırken, bu nedenle bir sonraki seferde tekrar girersiniz), Android'de Android Keystore'da. Daha eski bir sürümde düz metin olarak saklanan ilk okunduğunda şifrelenir.

## Bilgisayarınızda Neleri Değiştiriyor

### Windows
| | |
|---|---|
| **Okur** | Yalnızca *Uygulamalarımı kullanım sıklığıma göre sırala* açık olduğunda: programın adı önde, her 30 saniyede bir (yalnızca aGolden uygulamalarındaki zaman sayılır). Çalışan programların listesi (hangi aGolden uygulamalarının açık olduğunu göstermek için). Masaüstü, İndirilenler ve Belgeler, yalnızca bir klasör derinliğinde, yalnızca aGolden uygulamalarının `.exe` adlarını arar. Bu `.exe` dosyalarındaki sürüm damgası. Her aGolden uygulamasının kendi `window.json` / `tray.json` dosyasının tarihi (yalnızca tarih), kutucukların sırası için. |
| **Yazar** | Başka bir aGolden uygulamasının kendi `Settings` klasöründe küçük bir not dosyası, yalnızca o uygulama üzerinde işlem yaptığınızda: `quit.txt` (ondan çıkmasını ister, bir güncelleme, kaldırma, Durdurma veya Zorla Kapatma için) veya `raise.txt` (zaten açık olan bir uygulamanın öne gelmesini ister). Uygulama, okuduğunda notu siler; Hub alınmayan bir notu siler. `C:\Users\<you>\aGolden\aGoldenHub\Settings` (listesi, ayarları, *Yönetici olarak çalıştır* olarak ayarladığınız uygulamalar, eklerseniz anahtarlarınız (şifrelenmiş) ve, **yalnızca kullanım sıralaması açıkken**, buradan açtığınız uygulamalar ve her aGolden uygulamasında 60 gün boyunca günde dakika başına; kapalıyken kullanım hakkında hiçbir şey saklanmaz ve önceki bir sürümün sakladığı silinir). Yüklediği uygulamalar `C:\Users\<you>\aGolden\<App>` (veya *Yeni uygulamaları yükle* klasöründe) içine gider; kısayollar *Başlat menüsü → aGolden* yalnızca bunu açarsanız. Yalnızca Yedekleme açıkken: kopyaları `C:\Users\<you>\aGolden\aGoldenHub\Backups` içinde ve seçtiğiniz klasörde veya USB bellekte. Kendi kısa hata listesi (Ayarlar → Günlükler) `Settings\logs` içinde, yalnızca bu PC'de, asla gönderilmez. |
| **Windows'ta Değişiklikler** | Yalnızca *Windows ile Başlat* açarsanız: kullanıcınızın başlangıç listesinde bir girdi. Bir uygulamayı kaldırmak, o uygulamanın kendi başlangıç girdisini ve kısayolunu kaldırır. Yalnızca *Yeni uygulamaları yükle* içinde bir sürücüde yeni, boş bir klasör seçerseniz: izinleri yalnızca hesabınıza ayarlanır (`icacls.exe`). Yalnızca *Uygulamanın yeri → Taşı…* düğmesine basıp onaylarsanız: aGoldenHub'ın `.exe` dosyası seçtiğiniz klasöre kopyalanır, başlangıç kaydı ve ona giden kısayollarınız (masaüstü, Başlat menüsü, görev çubuğu) yeni kopyayı gösterir ve eski dosya silinir. |
| **Başlat menüsü girdisi** | Uygulama ilk kez bir bildirim gösterdiğinde Windows'ta onun için bir girdi oluşur. Uygulama her açılışta bu girdinin (ve görev çubuğuna sabitlenmiş kopyasının) sakladığınız `.exe` dosyasını açtığını denetler; böylece simgesi ve girdi güncellemeden sonra da çalışır. Başlat menüsünde başka hiçbir şeye dokunulmaz. |
| **Başlattığı Programlar** | Açtığınız uygulamalar. Kendi yardımcı programı `aghelper.exe` (çalışan programları listeler, bir uygulamayı kapatır ve, yalnızca o uygulama için *Yönetici olarak çalıştır* açık olduğunda, Windows'un *Yönetici olarak çalıştır* istemi aracılığıyla açar). `icacls.exe` (yalnızca sürücüdeki yeni bir klasör için, yukarıda açıklandığı gibi). Windows'un kendi `taskkill.exe`'si, PowerShell'in *Yönetici olarak çalıştır* aracılığıyla, yalnızca güncellediğiniz, kaldırdığınız, durdurduğunuz veya zorla kapattığınız bir uygulama başka bir şekilde kapatılamadığında (aşağıya bakın). |
| **Yönetici Hakları** | aGoldenHub'ın kendisi asla yönetici olarak çalışmaz. Windows istemi yalnızca iki durumda görünür: *Yönetici olarak çalıştır* (uygulama başına kapalı) her seferinde bu uygulamayı onun aracılığıyla açar; ve güncellediğiniz, kaldırdığınız, durdurduğunuz veya zorla kapattığınız bir uygulama notuyla veya sonlandırarak kapatılamadığında, Hub bir kez sonlandırmasını ister (**Hayır** çalışır durumda bırakır ve bunu söyler). |

### Linux
| | |
|---|---|
| **Okur** | Yalnızca *Uygulamalarımı kullanım sıklığıma göre sırala* seçeneği açıksa: programın adı önde, her 30 saniyede bir. Açık olan aGolden uygulamalarının listesi. `~/Applications`, Masaüstü, İndirilenler ve Belgeler, yalnızca bir klasör derinliğinde, yalnızca aGolden uygulamalarının `.AppImage` adlarını arar. |
| **Yazar** | `~/aGolden/aGoldenHub/Settings` (listesi, ayarları, eklerseniz anahtarlarınız, şifrelenmiş ve yalnızca kullanım sıralaması açıksa, her aGolden uygulamasında 60 gün boyunca günlük dakika). Yüklediği uygulamalar `~/Applications` içine gider; uygulama menüsü girdileri yalnızca bunu açarsanız `~/.local/share/applications` içinde. Yalnızca Yedekleme açıkken: kopyaları `~/aGolden/aGoldenHub/Backups` içinde ve seçtiğiniz klasörde veya USB bellekte. Kendi kısa hata listesi (Ayarlar → Günlükler) `Settings/logs` içinde, yalnızca bu PC'de, asla gönderilmez. |
| **Sisteminizde yaptığı değişiklikler** | Yalnızca *Oturum açtığımda başlat* seçeneğini açarsanız: `~/.config/autostart` içinde bir dosya, kapatıldığında kaldırılır. Yalnızca *Uygulamanın yeri → Taşı…* düğmesine basıp onaylarsanız: AppImage seçtiğiniz klasöre kopyalanır, otomatik başlatma dosyası yeni kopyayı gösterir ve eski dosya silinir. |
| **Yönetici hakları** | Asla istenmez. |

### Android
| | |
|---|---|
| **Okur** | Hangi aGolden uygulamalarının yüklü olduğunu. Her birinin ne kadar süre kullanıldığı, yalnızca Android ayarlarında *Kullanım erişimi* verirseniz. |
| **Yazar** | Kendi özel depolama alanını ve kurulum sırasında indirilen `.apk` dosyasını. Yalnızca Yedekleme açıkken: ayarlarının kopyaları seçtiğiniz klasörde. |
| **İzinler** | İnternet; uygulamaları yükleme ve kaldırma (Android her seferinde sorar); bildirimler (yalnızca *Güncellemelerden haberdar et* açıldığında sorulur); başlangıçta çalışma ve arka plan işleri (yalnızca bildirimler veya kök *Otomatik güncelleme* için); Kullanım erişimi (yalnızca verirseniz). Yalnızca 4 aGolden herkese açık uygulamasını görebilir. |
| **Kök (isteğe bağlı)** | Yalnızca kök yöneticinizde izin verirseniz: güncellemeleri `pm install` ile yükler, böylece Android her seferinde sormaz. |

## İnternet Üzerinden Ne Gönderir

**Kendi başına:** hiçbir şey. **İnternet** (Ayarlar → AI/İnternet) kapalı başlar: siz açana kadar aşağıdakilerin hiçbiri olmaz; tek istisna, açarsanız *Bana Güncellemeler Hakkında Bilgi Ver* (kendi anahtarı). İnternet açıkken yalnızca *Güncellemeleri Kontrol Et* (Windows ve Linux) veya aşağı çekme (Android) tuşuna bastığınızda veya *Bana Güncellemeler Hakkında Bilgi Ver* seçeneğini etkinleştirdiğinizde birkaç günde bir kontrol eder. Başka hiçbir şey kendi kendine kurulmaz, şu istisnalar dışında: başlattığınız bir kontrolün hemen ardından *Güncellemeleri Kontrol Et* tuşuna bastığımda hemen kur* seçeneği açıksa; ve Android'de root erişimi ve *Uygulamalarımı Otomatik Olarak Güncelle* seçeneği açıksa. Android'de *Güncellemeler hakkında beni bilgilendir* de İnternet'i bekler. Yenilikler yalnızca *Güncellemeden sonra yenilikleri kendiliğinden oku* seçeneğini açarsanız kendiliğinden okunur.

- **Windows'ta,** yerleşik yazım denetleyicisi kapalıdır, bu nedenle uygulama açıldığında herhangi bir yazım sözlüğü indirilmez.

Diğer her şey yalnızca özelliği kullandığınızda gerçekleşir:

- **Güncelleme Kontrolleri:** Windows ve Linux'ta, her uygulamanın en son sürümünü o uygulamanın `github.com` üzerindeki sürüm sayfasından ( "en son sürüm" adresi) okur ve yalnızca sürümü değişen bir uygulama için `api.github.com`'dan dosyanın bağlantısını, boyutunu ve SHA-256'sını ister. Android'de her seferinde `api.github.com`'a sorar. Uygulamalar aGolden genel depolarıdır (`agolden…-public` depoları ve Windows'ta `agoldendiagnose-app`). Hesap, belirteç yok. GitHub, hesapsız yapılan istekleri sınırlar (saatte ağ adresi başına 60); bu sınıra ulaşıldığında Hub bunu, yeniden deneme zamanıyla birlikte bildirir.
- **Kur / Güncelle / Hepsini Güncelle:** uygulamanın `.exe`, `.AppImage` veya `.apk` dosyasını GitHub sürümünden indirir (sürümün kendi indirme bağlantısı `github.com`'da veya `api.github.com`'un verdiği bağlantı; GitHub daha sonra dosyayı dosya ana bilgisayarı olan bir `githubusercontent.com` adresinden gönderir), yalnızca siz tuşa bastığınızda (veya başlattığınız bir kontrolün hemen ardından *Hemen Kur* açıksa). SHA-256'sı kullanılmadan önce GitHub'ınkiyle karşılaştırılır.
- **✨ Yenilikler (isteğe bağlı, AI Kapalı olarak başlar):** sürümünüz ile GitHub'daki en son sürüm arasındaki değişiklik listesini (commit mesajları) alır ve seçtiğiniz AI'ye gönderir: `api.anthropic.com` (Claude, anahtarınız), `openrouter.ai` (OpenRouter, anahtarınız), yazdığınız adres (Başka hizmet, anahtarınız) veya `127.0.0.1:11434` (bu bilgisayardaki Ollama: hiçbir şey dışarı çıkmaz). *Güncellemeden sonra yenilikleri kendiliğinden oku* açıkken (başta kapalıdır) bu, basmadan her güncellemeden sonra bir kez de olur; yapay zekâ Kapalı ise yalnızca GitHub'a sorulur ve notlar olduğu gibi gösterilir.
- **AI'yi ayarlama:** model listesi `openrouter.ai`'den, yazdığınız adresten (onun `/models` adresi) veya bu bilgisayardaki Ollama'dan gelir; **Bağlantıyı test et** seçtiğiniz hizmete kısa bir soru gönderir.
- **WebDAV / Nextcloud'a yedekleme (isteğe bağlı, kapalı):** her kopya, kullanıcı adınız ve parolanızla, yazdığınız adrese gider; yalnızca İnternet açıkken.

- **aGoldenHub kartı ve çubuğu** (Ayarlar → aGoldenHub): kart, diğer genel aGolden uygulamalarından birini ve bir bağlantıyı gösterir
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Uygulamanın alt kısmında aGoldenHub çubuğunu göster** (başlangıçta kapalı) uygulamadaki bu uygulamalara giden bir çubuk ekler. Her ikisi de
  düz bağlantıdır: herhangi bir şey yüklenmez veya gönderilmez, tıklayana kadar.

Bu, kodda bulunan adreslerin tam listesidir. Hesap, reklam, analiz veya günlük sunucusu yoktur. Eklediğiniz bir anahtar cihazınızda (şifrelenmiş olarak) kalır ve yalnızca ait olduğu hizmete gider; o hizmetin ücretleri oradaki kendi hesabınıza yansır.

## Açılır Pencereler ve Komut Penceresi

Her soru ve mesaj, uygulamanın kendi görünümünde kendi açılır penceresidir. Bir komut penceresi yalnızca iki durumda görünür ve uygulama içi bir açılır pencere önce bunun ne yapacağını belirtir: bir güncelleme yüklenirken (**v…'ye Güncelle**, **Zorla Güncelle** veya **Güncellemeleri Kontrol Et'e bastığımda hemen yükle**: Windows'un kendi komut istemi, uygulamanın kapanmasını bekler, yeni sürümü eski .exe dosyasının yerine koyar, uygulamayı yeniden açar ve kendisini kapatır) ve Tehlike Bölgesi'ndeki **Uygulamayı Sıfırla** / **Kaldır** seçeneklerinde (işlemi uygulama kapandıktan sonra tamamlar).

**Zorla Kapat** (zaten açık bir tane varken ikinci bir kopya açtığınızda sunulur): açık kopya yönetici olarak çalışıyorsa ve Windows kapatmasına izin vermiyorsa, bir açılır pencere bunu söyler ve önce sorar. Yalnızca **Evet**'e bastıktan sonra uygulama bir kez Windows PowerShell'i penceresiz başlatır, Windows'tan yönetici hakları ister (Windows kendi sorusunu gösterir) ve o kopyayı kapatır; başka hiçbir şey çalıştırılmaz. **Hayır** her şeyi olduğu gibi bırakır.

**Çıkış Yap…?** sorusu (**Çıkış Yapmadan Önce Sor** açık olduğunda gösterilir) bir **Tekrar Sorma** kutusuna sahiptir: bunu işaretleyip **Çıkış Yap**'a basmak **Çıkış Yapmadan Önce Sor**'u kapatır ve Ayarlar tekrar açar. Başka hiçbir açılır pencerede böyle bir kutu yoktur; Tehlike Bölgesi ve dosyaları taşıyan veya silen her şey her seferinde sorar.

## Kendi Kontrolünüz

- **Kod:** Uygulamanın çalıştığı her şey bu depoda (`desktop/` ve `ui/` Windows ve Linux için, `android/` Android için).
- **GitHub tarafından oluşturuldu:** Her sürüm, bu koddan ([`.github/workflows/build.yml`](.github/workflows/build.yml)), GitHub'ın kendi makinelerinde GitHub Actions tarafından oluşturulur; hiçbir şey manuel olarak yüklenmez. Her sürüm, commit'i adlandırır ve tam derlemeye bağlantı verir.
- **İmzalı onaylar:** GitHub, her dosyayı oluşturan derlemeyi kaydeden bir kayıt imzalar. [GitHub CLI](https://cli.github.com) ile:

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 ve VirusTotal:** Her sürüm, her dosyanın SHA-256 değerini listeler ve VirusTotal taramasını (yaklaşık 70 antivirüs motoru) içeren bağlantıları sağlar.
- **Antivirüs uyarıları:** Birkaç antivirüs motoru, diğer uygulamaları indirip kurduğu ve kendini güncellediği için Windows `.exe` dosyasını işaretleyebilir. Yukarıdaki derleme onayı ve SHA-256 değeri, bunun GitHub'ın bu koddan oluşturduğu tam dosya olduğunu gösterir. Yanlış pozitif rapor edilmiştir.
- **Günlük sunucusu yok:** Uygulamanın günlük veya rapor gönderebileceği bir adresi bulunmuyor.
- **Android imzalama anahtarı** yalnızca aGolden genel sürümlerine aittir; sertifikası hiçbir kişiyi (`CN=aGolden public edition`) belirtmez.
- **Kendiniz oluşturun:** Depoyu çatallayın ve *Uygulamaları oluştur* iş akışını çalıştırın veya bilgisayarınızda:

  Windows (Node.js 22):

  ```
  cd desktop
  mkdir web & copy ..\ui\index.html web\index.html
  npm install
  npm run dist
  ```

Linux (Node.js 22):

  ```
  cd desktop
  mkdir -p web && cp ../ui/index.html web/index.html
  npm install
  npm run dist:linux
  ```

Android (JDK 17, Android SDK, Gradle 8.9):

  ```
  cd android
  gradle :app:assembleRelease
  ```

## Kaldırma

> ⚠️ **Uygulamayı Sıfırla** ve **Kaldır** geri alınamaz: bulduğu uygulamaların yerini, güncelleme kaydını, ayarlarınızı ve anahtarlarınızı siler. Yüklediği uygulamalar siz kaldırmadığınız sürece kalır; Yedekleme'nin kopyaları da (`Backups` ve seçtiğiniz yerler) kalır: gitmelerini istiyorsanız onları kendiniz silin.

**Uygulamadan:** Ayarlar → **Tehlike Bölgesi** (koyu kırmızı, açılana kadar katlanmış). Bir düğmeye 3 kez basın, ardından uygulama bir kez daha sorar ve nelerin gideceğini, nelerin kalacağını tam olarak gösterir; Evet demediğiniz sürece hiçbir şey olmaz.

- **Uygulamayı Sıfırla** `Settings` klasörünü boşaltır ve yeniden açar.
- **Kaldır** `Settings` ve `bin` klasörlerini, kısayollarınızı ve Windows ile birlikte başlatmayı (Linux: oturum açmada) kaldırır, ardından .exe dosyasının nerede olduğunu söyler (o da yalnızca kendi klasörünün içinde oturuyorsa silinir; aksi takdirde kendiniz silin). Yüklediği uygulamalar kalır. Android'de Kaldır, Android'in kendi kaldırma ekranını açar.

**Elle:**

**Windows:** Kapatın (görev çubuğundan da) ve `aGoldenHub.exe` dosyasını nereye koyduysanız silin, ardından `C:\Users\<you>\aGolden\aGoldenHub` ve istediğinizde ayarlarınızı ve kısayollarınızı kaldırmak için *Başlat menüsü → aGolden* klasörünü. Yüklediği uygulamalar, siz kaldırmadığınız sürece kalır (Hub'dan, veya `C:\Users\<you>\aGolden` klasöründeki klasörlerini silerek, veya eski kurulumlar için `%LOCALAPPDATA%\Programs\<App>`).
**Tümünü Güncelle** aGoldenHub'ı en son olarak günceller. Ayarlar, güncelleme kaydına sahiptir (son 500 satır, **Kaydı Temizle**).

**Linux:** Kapatın (görev çubuğundan da) ve `aGoldenHub.AppImage` dosyasını silin, ardından `~/aGolden/aGoldenHub`. Yüklediği uygulamalar, siz kaldırmadığınız sürece `~/Applications` içinde kalır. *Oturum açarken başlat* özelliğini etkinleştirdiyseniz, önce kapatın (veya dosyasını `~/.config/autostart` içinde silin). Sistem anahtar zincirinizde saklanan bir anahtar, masaüstü anahtar zinciri uygulamanızla silene kadar orada kalır.

**Android:** Herhangi bir uygulamayı kaldırdığınız gibi kaldırın (simgesine uzun basın → Kaldır); verileri de onunla birlikte gider.

## Notlar

- Windows 10 / 11 (64-bit), Linux (64-bit) ve Android 10 veya daha yeni.
- Kullanım sıralaması, siz etkinleştirene kadar kapalıdır; Android'de ayrıca *Kullanım Erişimi* de gereklidir.
- Bir hobi projesi olup, herhangi bir garanti olmaksızın "olduğu gibi" sağlanmaktadır.
- Bir hata buldunuz mu? [Yeni bir sorun açın](../../issues/new/choose) (kişisel bilgilerinizi paylaşmayın). Bir güvenlik sorunu mu? [SECURITY.md](.github/SECURITY.md) dosyasına bakın. Uygulamada: **Ayarlar → Fikir öner veya hata bildir** (bu sayfayı açar; uygulamanın kendisi hiçbir şey göndermez).

## Ne değişti

[CHANGELOG.md](CHANGELOG.md) bölümüne bakın. Her sürüm, önceki sürüme göre değişen dosyaların listesini ve satır satır karşılaştırma bağlantısını içerir.

## Lisans

[MIT](LICENSE).

## Hakkında

Tüm aGolden uygulamaları tek bir yerde, Windows, Linux ve Android'de: hangilerinin yüklü olduğu, hangi sürüm olduğu, yenilikler ve bunları tek tıklamayla yüklemek, açmak, güncellemek veya kaldırmak. Hesap gerekmiyor, izleme yapılmıyor. 🚀

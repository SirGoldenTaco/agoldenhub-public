<!-- source-sha256: 5b194855e9f6d04d140ea80881d65b3c5ddb5d01d87850e3667da242b1fc9f0b -->
> Ta strona została przetłumaczona maszynowo i może zawierać błędy. Wersją odniesienia jest strona po angielsku: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenHub" width="100%"></p>

# aGoldenHub

Wszystkie aplikacje aGolden w jednym miejscu, na Windows, Linux i Android: co jest zainstalowane na tym urządzeniu, która wersja, najnowsza wersja oraz możliwość instalacji, otwarcia, aktualizacji lub odinstalowania dowolnej z nich jednym kliknięciem.

Darmowy i otwarty kod źródłowy. Pliki do pobrania są budowane z kodu w tym repozytorium przez GitHub, a możesz to sprawdzić samodzielnie (zobacz [Sprawdź to samodzielnie](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 języków: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 i 繁體中文. Wszystkie poza angielskim zostały przetłumaczone za pomocą lokalnego modelu AI, a następnie sprawdzone: kilka linii może pozostać w języku angielskim lub brzmieć nieco sztywno. Poprawki mile widziane (utwórz zgłoszenie).

Aplikacja otwiera się w języku urządzenia, jeśli go posiada, w przeciwnym razie w języku angielskim. **Ustawienia → Język** zmienia go w dowolnym momencie: menu, które można zwinąć, z polem wyszukiwania, każdy język zapisany własną nazwą. Każdy tekst znajduje się w samej aplikacji (`ui/lang/`): nic nie jest tłumaczone online i nic nie jest pobierane.

## Specjalne podziękowania

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): mózg, testy i pomysły
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mózg, testy i pomysły
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mózg, testy i pomysły
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mózg, testy i pomysły

## Podgląd

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Your apps (one opened on the right)"></a><br><b>Twoje aplikacje (jedna otwarta po prawej)</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Light theme"></a><br><b>Tryb jasny</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Settings"></a><br><b>Ustawienia</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Na Androidzie (AMOLED)</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/hub-update-dark.png"><img src="docs/screenshots/hub-update-dark.png" width="420" alt="Check for updates"></a><br><b>Sprawdź dostępność aktualizacji</b></td></tr>
</table>

<sub>Zrzuty ekranu przedstawiają samą aplikację, zbudowaną z tego kodu i uruchomioną z fikcyjną listą aplikacji (które są zainstalowane, ich wersje, co nowego): nic na nich nie pochodzi z prawdziwego komputera, a ścieżki mają postać `C:\Users\You\…`. Zdjęcie telefonu to ta sama strona w rozmiarze telefonu, w wyglądzie Androida.</sub>

## Pierwsze uruchomienie

Za pierwszym uruchomieniem (i raz po aktualizacji) krótki **Start setup** przeprowadzi Cię przez każde ustawienie, po kilka naraz. Nic się nie zmieni, chyba że sam to zmienisz; **Pomiń start setup** pozostawi wszystko bez zmian, a Ustawienia → Start setup → **Uruchom start setup ponownie** wyświetli go ponownie. **Zapytaj przed zamknięciem** (Ustawienia, wyłączone) spowoduje, że X i Zamknij najpierw poproszą o potwierdzenie.

## Co to robi

- **Wszystkie aplikacje aGolden w jednej liście:** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), [aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public), [aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) i [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), plus [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app), [aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public), [aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public), [aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public), [aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public), [aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public), [aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) i [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) na Windows i Linux, z wersją, którą posiadasz, i najnowszą. Są też [aGoldenNovelMaker](https://github.com/SirGoldenTaco/agoldennovelmaker-public) i [aGoldenCOF](https://github.com/SirGoldenTaco/agoldencof-public), na Windows.
- **Jedno kliknięcie:** Zainstaluj, Otwórz, Zaktualizuj, Odinstaluj oraz link do strony GitHub każdej aplikacji. Na Windows i Linux, **Otwórz folder** i **Pliki** na karcie zainstalowanej aplikacji otwierają folder, w którym jest zainstalowana, oraz folder z plikami.
- **Twoje aplikacje jako płytki:** pole wyszukiwania (nazwy i opisy; **Esc** czyści je) oraz filtry: **Wszystkie aplikacje**, **Aktualizacje**, **Uruchomione**, **Zainstalowane**, **Niezainstalowane**. Zielona kropka oznacza uruchomioną aplikację, **↑** aplikację z aktualizacją. Kliknięcie płytki pokazuje szczegóły i przyciski tej aplikacji (na komputerze po prawej stronie; **✕** lub **Esc** je zamyka); dwukrotne kliknięcie otwiera zainstalowaną aplikację.
- **Pierwsze uruchomienie:** dopóki aGoldenHub nie zapytał GitHub raz, linia mówi *Naciśnij Sprawdź aktualizacje, aby zobaczyć, co możesz zainstalować* (Android: *Przeciągnij w dół…*). Nic nie jest pytane samodzielnie.
- **Kolejność płytek:** najpierw aGoldenHub, potem aplikacje uruchomione w tej chwili, następnie pozostałe zainstalowane aplikacje (ostatnio używana na początku), potem aplikacje niezainstalowane, a na końcu te, których nie można zainstalować na tym urządzeniu. "Ostatnio używana" to tylko to, co ten komputer już pokazuje: data ostatniego zapisu pozycji okna (jego własny `window.json` / `tray.json`, tylko odczyt), aplikacje otwarte z aGoldenHub od jego uruchomienia (przechowywane w pamięci, nie zapisywane) i, tylko z włączonym *Sortuj moje aplikacje według częstotliwości użycia*, aplikacje otwarte z tego miejsca wcześniej oraz aplikacja, której okno było ostatnio na pierwszym planie.
- **Sortuj (Windows i Linux):** menu **Sortuj** obok wyszukiwania układa kafelki w **Zwykłej kolejności** (powyżej), **A–Z**, **Ostatnio używane** lub **Najczęściej używane** (Najczęściej używane liczy się tylko z włączonym *Sortuj moje aplikacje według częstotliwości użycia*; inaczej działa jak Ostatnio używane). aGoldenHub zostaje pierwszy, a to urządzenie pamięta Twój wybór.
- **Otwieranie aplikacji:** jej płytka lub przycisk pulsuje złotem i mówi **Otwieram aGoldenX!** dopóki nie zostanie uruchomiona (aplikacja, która była już uruchomiona, zostaje wysunięta na pierwszy plan i mówi **aGoldenX jest otwarte**). Nierozpoczęta po 15 sekundach lub Nie w oknie administratora Windows: mówi o tym (*nie uruchomiło się*, *Anulowano w oknie Windows*). Tylko ten komputer jest pytany, które programy uruchamiać; nic nie jest wysyłane online.
- **Sprawdź aktualizacje:** sprawdza wszystkie aplikacje naraz (Windows: przycisk u góry; Android: przeciągnij w dół) i pokazuje, co znalazło, z **Zaktualizuj wszystko** i **Później**. Nic nie jest pobierane, dopóki nie naciśniesz **Zaktualizuj wszystko** lub własnego **Zaktualizuj** aplikacji, chyba że włączysz *Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje* (Ustawienia → Aktualizacje, wyłączone).
- **Ekran aktualizacji:** podczas aktualizacji aplikacji, oś czasu pokazuje, co zostało sprawdzone, a każda aplikacja podczas pobierania i instalacji, z **Zatrzymaj po tym**, **Spróbuj ponownie** dla aplikacji, która się nie zaktualizowała, i **Wróć do aplikacji**. *Zamknij ekran aktualizacji samodzielnie* (Ustawienia → Aktualizacje, wyłączone) zamyka go po ustawionej liczbie sekund, tylko gdy wszystko przebiegło pomyślnie.
- **Aplikacja, która się nie zamyka** (uruchomiona jako administrator lub która restartuje się sama) może nadal być aktualizowana, odinstalowywana, zatrzymywana lub zamykana na siłę: Hub najpierw prosi ją o zamknięcie za pomocą małego pliku tekstowego (`quit.txt`) w jej własnym folderze `Settings`, a następnie ją kończy i tylko jeśli to zawiedzie, prosi Windows o uprawnienia administratora, aby ją zakończyć (jedno okno Windows; **Nie** pozostawia ją uruchomioną). Aplikacja, która była otwarta przed aktualizacją, jest otwierana ponownie po jej zakończeniu.
- **Każde pobranie jest sprawdzane:** jego SHA-256 musi pasować do tego, który GitHub wymienia dla tej wersji, w przeciwnym razie nie jest instalowany.
- **Gdzie trafiają aplikacje (Windows):** **Zainstaluj** najpierw pyta, gdzie (Windows; na Linux aplikacje trafiają do `~/Applications`, każda zachowując swoje ustawienia i pliki w `~/aGolden/<app>`): domyślnie folder twojego konta Windows, `C:\Users\<you>\aGolden\<app>` (plik .exe aplikacji tam, jej `Settings` i `Pliki` obok), lub **Wybierz inny folder…**, z odznaczoną opcją *Dodaj skrót na pulpit* (ostatni wybór jest zapamiętany). Tylko twoje konto może otworzyć `C:\Users\<you>\aGolden` (jak reszta twojego folderu użytkownika), więc każde konto na współdzielonym komputerze ma swoje własne. **Ustawienia → Zainstaluj nowe aplikacje w** wybiera domyślny folder. Folder, który wybierzesz, zachowuje swoje uprawnienia: utworzony bezpośrednio na dysku (`C:\`, `D:\`) może być otwarty przez każde konto na komputerze, więc jeśli aGoldenHub znajdzie go nowy i pusty tam, otwiera go tylko dla twojego konta (za pomocą `icacls.exe` Windows). Istniejący folder, który wybierzesz, który inne konta mogą otworzyć, pozostawia twoje aplikacje i ich pliki otwarte dla nich również. Aplikacje już zainstalowane w innym miejscu (np. `%LOCALAPPDATA%\Programs`, z wcześniejszych wersji) pozostają i są aktualizowane tam.
- **Przenieś do własnego folderu:** aplikacja, której .exe znajduje się gdzie indziej, pokazuje **Przenieś do własnego folderu**: tylko po naciśnięciu go (i potwierdzeniu w wyskakującym okienku, które pokazuje **Z** i **Do**), jej .exe trafia do `C:\Users\<you>\aGolden\<app>`, jej skróty i "uruchom z Windowsem" podążają, a stary folder jest usuwany, jeśli jest pusty. aGoldenHub może zrobić to samo dla siebie (wtedy restartuje się z nowego folderu). Żadne .exe nie przesuwa się bez tego potwierdzenia.
- **Brak okna poleceń dla innych aplikacji:** instalując lub aktualizując inną aplikację, aGoldenHub kopiuje nowe .exe (nic innego nie jest uruchamiane). Tylko aktualizacja samego aGoldenHub pokazuje małe okno poleceń na kilka sekund (własne okno poleceń Windows umieszcza nowe aGoldenHub.exe na miejscu po zamknięciu, a następnie otwiera je ponownie); jego wyskakujące okienko mówi o tym najpierw.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)** to jeden .exe na Windows, jak pozostałe.
- **Na Linux:** aplikacje trafiają do `~/Applications` (twój własny folder, brak uprawnień administratora). Opcjonalnie (wyłączone): *Dodaj aplikacje do menu aplikacji* (jeden mały plik `.desktop` na aplikację w `~/.local/share/applications`).
- **Powiadomienia o aktualizacjach (opcjonalne):** wyłączone, dopóki nie włączysz *Powiadom mnie o aktualizacjach*; sprawdzane kilka razy dziennie, na Windows z zasobnika systemowego.
- **Internet jest na początku wyłączony.** Ustawienia → AI/Internet → **Internet** jest wyłączony przy pierwszym otwarciu Huba: pokazuje, co jest zainstalowane na tym urządzeniu, a sprawdzanie, instalowanie i aktualizowanie wyświetlają *Internet jest wyłączony w tej aplikacji*, dopóki go nie włączysz. Ponowne wyłączenie najpierw wyświetla listę wszystkiego, co zostanie zatrzymane. Nie jest przez niego zatrzymywane: *Powiadom mnie o aktualizacjach* (Ustawienia → Ogólne, osobny przełącznik, wyłączony). Na Androidzie wyłączony Internet zatrzymuje także to.
- **✨ Co nowego (opcjonalne):** co się zmieniło w aktualizacji, prostymi słowami, od wybranego przez Ciebie AI. Zostaje zapisane do ponownego przeczytania: na kafelku aplikacji i w Ustawienia → Aktualizacje (5 ostatnich dla Huba, 3 ostatnie dla każdej innej aplikacji). *Czytaj nowości samoczynnie po aktualizacji* (Ustawienia → Ogólne, wyłączone): bez naciskania, raz po każdej aktualizacji.
- **AI zaczyna od Wył.** Ustawienia → AI/Internet → **Kto odpowiada ✨** zaczyna od **Wył.**: każdy przycisk ✨ jest ukryty i nic nigdy nie jest wysyłane do AI. Do wyboru: **Claude** (Twój własny klucz API Claude), **OpenRouter** (Twój własny klucz OpenRouter; darmowe lub płatne modele), **Inna usługa** (dowolny adres zgodny z OpenAI i klucz, które wpiszesz) oraz **Na tym komputerze (Ollama)** (model na tym komputerze: nic go nie opuszcza). Przy wyłączonym Internecie odpowiadać może tylko Ollama.
- **Kopia zapasowa (opcjonalna, wyłączona):** ikona zapisu obok Ustawień. Kopia ustawień Huba (jego pliki ustawień i własne ustawienia strony; Twoje klucze tylko w kopii zabezpieczonej hasłem) trafia do wybranych przez Ciebie miejsc: **folder** (foldery OneDrive, Google Drive lub Dropbox też działają), **pendrive USB** (kopiowane po podłączeniu) lub **WebDAV / Nextcloud** (adres, który wpiszesz; tylko gdy Internet jest włączony). **Przy każdej zmianie**, **Raz dziennie** lub **Tylko gdy nacisnę**; w każdym miejscu przechowywanych jest 10 ostatnich kopii, a każda kopia jest też przechowywana w `C:\Users\<you>\aGolden\aGoldenHub\Backups`. **Zabezpiecz hasłem**: kopia jest szyfrowana (AES-256-GCM, kluczem utworzonym z Twojego hasła przez scrypt); hasła nie da się odzyskać. **Porównaj** pokazuje, co kopia by zmieniła, a **Przywróć** ją przywraca (najpierw tworzona jest kopia obecnego stanu). Każda kopia nazywa urządzenie fikcyjną etykietą (np. *PC 4F2A*), nigdy nazwą Twojego komputera. Na Androidzie jest w Ustawieniach: kopia w samej aplikacji, w wybranym **folderze** (także karta SD lub pendrive) albo na **WebDAV / Nextcloud**.
- **Ekrany dotykowe:** przesuń w lewo lub w prawo, aby zmienić kartę.
- **Sortuj moje aplikacje według częstotliwości użycia (opcjonalne, wyłączone):** notuje, która aplikacja jest na pierwszym planie podczas działania aGoldenHub i które aplikacje otwierasz z tego miejsca, tylko na tym komputerze, aby umieścić te, których używasz najczęściej, na pierwszym miejscu (zobacz *Co dotyka*). **Wyłączone: nic nie jest notowane**, a to, co zostało zanotowane wcześniej, jest zapominane; lista pozostaje alfabetyczna, a płytki u góry działają zgodnie z powyższym opisem.
- **Uruchom jako administrator (opcjonalne, Windows, wyłączone, dla każdej aplikacji):** tylko dla aplikacji, które na tym skorzystają; pozostałe mówią **Nic nie zyska z uprawnień administratora!** zamiast tego. Włączenie go najpierw otwiera wyskakujące okienko aGoldenHub: **Jako administrator, <aplikacja> może również:** z listą tej aplikacji, a następnie co to oznacza (pełny dostęp do komputera, Windows pyta za każdym razem). Tylko **Włącz to** włącza to (**Anuluj**, **✕** i **Esc** pozostawiają to wyłączone). Następnie aGoldenHub otwiera tę aplikację za pomocą własnego pomocnika z oknem *Uruchom jako administrator* Windows, za każdym razem; **Nie** pozostawia ją zamkniętą. Tylko po otwarciu z aGoldenHub. Odinstalowanie aplikacji czyści to, a nowa instalacja rozpoczyna się bez tego. Włącz to tylko dla aplikacji, która tego naprawdę potrzebuje. W widoku płytek aplikacja ustawiona na otwarcie jako administrator pokazuje złotą ikonę **Admin**; zainstalowana aplikacja, która mogłaby, ale nie jest ustawiona, pokazuje tę samą ikonę na szaro.

  | App | Jako administrator może również |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | Szybkie odczytywanie dysku (tablica plików całego dysku NTFS, dla Space i Find); czyszczenie plików tymczasowych Windows, pobrań Windows Update, pamięci podręcznej Delivery Optimization, pełnego zrzutu pamięci, pozostałości instalatora sterowników NVIDIA i starych dzienników instalacji Windows; odczytywanie folderów, do których dostęp mają tylko administratorzy |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | Włączanie lub wyłączanie zrzutów awaryjnych dla gry, sprawdzanie stanu dysku i naprawa karty sieciowej, bez pytania Windows za każdym razem |
| Pozostałe aplikacje | Brak korzyści z uprawnień administratora! |

- **Root na Androidzie (opcjonalne, wyłączone):** *Zainstaluj bez pytania* instaluje bez monitu Androida; *Automatycznie aktualizuj moje aplikacje* utrzymuje aplikacje na bieżąco w tle. Poza *Zainstaluj od razu* (dla sprawdzania, które uruchamiasz), jest to jedyny sposób, w jaki aktualizacje instalują się samodzielnie.
- **Skróty w menu Start (opcjonalne, wyłączone, Windows):** *Dodaj skrót do menu Start podczas instalacji aplikacji*. Wyłączone: uruchamiaj aplikacje z Hub za pomocą **Otwórz**.
- **Czysta deinstalacja:** usuwa plik .exe aplikacji, jej `Ustawienia` i programy pomocnicze (`bin`), skróty w menu Start i na pulpicie oraz wpis „uruchom z Windows”. Jej zapisane **Pliki** pozostają, chyba że zaznaczysz *Usuń również moje zapisane pliki (N plików, X MB)* (domyślnie odznaczone, wyświetlane tylko, gdy istnieją zapisane pliki); pliki zapisane w wybranym folderze zawsze pozostają. ⚠️ Deinstalacji nie można cofnąć: usuwa to, co aplikacja przechowuje w ustawieniach, na przykład szkice i moje memy [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), timery i alarmy [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public) lub zapisane skany [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public).
- **Twój wygląd:** Jasny, ciemny i motyw AMOLED, rozmiar tekstu; minimalizuj / zamykaj do zasobnika systemowego i *Uruchom z Windows* (Linux: *Uruchom podczas logowania się*), wszystko wyłączone. Na Linuksie ikona zasobnika wymaga obsługi AppIndicator (na GNOME, rozszerzenie).
- **Ustawienia → Dzienniki (Windows i Linux):** Hub przechowuje krótką listę własnych błędów tylko na tym komputerze, by pomóc znaleźć przyczynę problemu: `logs\errors.txt` w folderze `Settings`, do 512 KB, plus jeden starszy plik. Nic nie jest wysyłane. **Eksportuj moje dzienniki…** zapisuje kopię, z której najpierw usunięto dane osobowe (nazwę użytkownika, nazwę tego komputera, folder domowy, adresy e-mail i internetowe, klucze), i pokazuje ją przed zapisaniem. **Usuń dzienniki** czyści listę, podobnie jak reset.
- **Ustawienia → Gdzie jest aplikacja (Windows i Linux):** gdzie jest sam plik `.exe` (AppImage) aGoldenHub. **Pokaż** otwiera jego folder; **Przenieś…** kopiuje go do wybranego folderu i po Twojej zgodzie uruchamia się stamtąd. *Uruchom z Windowsem* i Twoje skróty na pulpicie, w menu Start i na pasku zadań idą za nim, a stary plik jest usuwany, gdy nowa kopia działa. Ustawienia zostają tam, gdzie są.

**Wszystko jest domyślnie wyłączone.** Każdy przełącznik w Ustawieniach jest wyłączony za pierwszym razem, gdy go otworzysz (Internet też, a AI jest na Wył.), a aplikacja nie łączy się z Internetem, dopóki nie włączysz Internetu i nie naciśniesz czegokolwiek. Motyw podąża za ustawieniem jasnego/ciemnego twojego urządzenia, dopóki nie wybierzesz go samodzielnie.

## Pobierz i uruchom

### Windows 10 / 11 (64-bit)
1. Pobierz **`aGoldenHub.exe`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Uruchom. Nie wymaga instalacji.
3. Plik nie jest podpisany cyfrowo (to kosztuje pieniądze co roku), więc Windows może wyświetlić komunikat *"Windows chroni twój komputer"*: kliknij **Więcej informacji → Uruchom i tak**. Aby upewnić się, że plik został rzeczywiście zbudowany z tego kodu, zobacz [Sprawdź samodzielnie](#checking-it-yourself).

### Linux (64-bit)
1. Pobierz **`aGoldenHub.AppImage`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Uczyń go wykonywalnym: prawy przycisk myszy → Właściwości → *Zezwól na uruchamianie pliku jako programu*, lub `chmod +x aGoldenHub.AppImage`.
3. Otwórz go. Nic nie trzeba instalować, nie wymaga uprawnień administratora. Przechowuj go w dowolnym miejscu, na przykład w `~/Applications` razem z aplikacjami, które instaluje. Jeśli się nie otwiera, uruchom go z terminala, aby zobaczyć przyczynę; niektóre systemy wymagają FUSE 2 dla AppImages (Ubuntu 24.04 lub nowsze: `sudo apt install libfuse2t64`).

### Android 10 lub nowszy
1. Pobierz **`aGoldenHub.apk`** z [najnowszej wersji](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) na swój telefon.
2. Otwórz go i zezwól przeglądarce na instalowanie aplikacji, gdy Android o to zapyta.
3. Zainstaluj. Aktualizacje pochodzą tylko z tego repozytorium.

Plik .exe i AppImage uruchamiają się z dowolnego folderu, w którym je umieścisz, i możesz je przenosić w dowolnym momencie: aplikacja przechowuje dane w
swoim własnym folderze (zobacz [Gdzie przechowuje dane](#where-it-keeps-things)), nigdy obok niego.

## Gdzie przechowuje dane

- **Windows:** wszystko, co aplikacja przechowuje, znajduje się w jednym folderze w Twoim koncie Windows, `C:\Users\<you>\aGolden\aGoldenHub`:
  `Settings` (jej lista, ustawienia, dziennik aktualizacji, co GitHub ostatnio odpowiedział dla każdej aplikacji (najnowsza wersja, linki do pobrania), czas zakończenia godzinnego limitu GitHub, jeśli został osiągnięty, aplikacje, które ustawiłeś na *Uruchom jako administrator*, Twoje wybory folderu instalacji i skrótu na pulpicie, Twoje klucze, jeśli je dodasz, oraz dane dotyczące użytkowania tylko z włączonym sortowaniem użytkowania), `Backups` (tylko jeśli używasz kopii zapasowej) oraz, jeśli aplikacja potrzebuje programu pomocniczego, `bin` (sprawdzany pod kątem jego
  SHA-256 przed każdym uruchomieniem; nic nie jest uruchamiane z folderu tymczasowego). Tylko Twoje konto może go otworzyć, więc każde konto
  na współdzielonym komputerze ma swój własny.
- **Linux:** to samo, w `~/aGolden/aGoldenHub`.
- **Android:** ustawienia i klucze pozostają wewnątrz aplikacji.
- **Plik .exe (lub AppImage) może znajdować się w dowolnym folderze** i możesz go przenieść w dowolnym momencie: nic od tego nie zależy. Nigdy
  nie przesuwa się samodzielnie.
- **Przechodząc z wcześniejszej wersji:** ustawienia są przenoszone tutaj raz z `%APPDATA%\aGoldenHub` (Linux `~/.config/aGoldenHub`);
  stary folder jest usuwany dopiero po sprawdzeniu kopiowania. Folder z plikami, którego używała wcześniejsza wersja, nadal jest używany (nic nie przesuwa się samodzielnie).
- **Klucze i hasła (Twoje klucze AI oraz hasła do WebDAV i kopii zapasowej) są przechowywane w postaci zaszyfrowanej:** w systemie Windows za pomocą wbudowanej ochrony konta Windows (DPAPI), w systemie Linux w
  systemowym keyringu (bez keyringu: tylko podczas działania aplikacji, więc wpisujesz go ponownie następnym razem), na Androidzie w Android Keystore.
  Klucz z wcześniejszej wersji przechowywany w postaci jawnej jest szyfrowany za pierwszym razem, gdy jest odczytywany.

## Co dotyka w Twoim komputerze PC

### Windows
| | |
|---|---|
| **Odczytuje** | Tylko jeśli włączona jest opcja *Sortuj moje aplikacje według częstotliwości użycia*: nazwa programu na początku, co 30 s (liczony jest tylko czas w aplikacjach aGolden). Lista uruchomionych programów (aby pokazać, które aplikacje aGolden są otwarte). Pulpit, Pobrania i Dokumenty, jeden poziom głębokości, szukając tylko nazw plików `.exe` aplikacji aGolden. Wersja zapisana w tych plikach `.exe`. Data (tylko data) każdego pliku `window.json` / `tray.json` aplikacji aGolden, dla kolejności kafelków. |
| **Zapisuje** | Mały plik notatki w folderze `Settings` danej aplikacji aGolden, tylko gdy wykonujesz akcję na tej aplikacji: `quit.txt` (prosi o zamknięcie, w celu aktualizacji, odinstalowania, Zatrzymaj lub Wymuś zamknięcie) lub `raise.txt` (prosi aplikację, która jest już otwarta, o przejście na pierwszy plan). Aplikacja usuwa notatkę po jej odczytaniu; Hub usuwa tę, która nie została obsłużona. `C:\Users\<you>\aGolden\aGoldenHub\Settings` (jej lista, ustawienia, aplikacje ustawione na *Uruchom jako administrator*, Twoje klucze, jeśli je dodasz, zaszyfrowane i, **tylko przy włączonym sortowaniu użycia**, które aplikacje otworzyłeś stąd i minuty dziennie w każdej aplikacji aGolden przez 60 dni; z wyłączonym, nic o użyciu nie jest przechowywane, a to, co zachowała wcześniejsza wersja, jest usuwane). Aplikacje, które instaluje, trafiają do `C:\Users\<you>\aGolden\<App>` (lub folderu w *Zainstaluj nowe aplikacje w*); skróty w *Menu Start → aGolden* tylko jeśli włączysz tę opcję. Tylko z włączoną kopią zapasową: jej kopie w `C:\Users\<you>\aGolden\aGoldenHub\Backups` oraz w wybranym folderze lub na wybranym pendrive USB. Jego krótka lista błędów (Ustawienia → Dzienniki) w `Settings\logs`, tylko na tym komputerze, nigdy niewysyłana. |
| **Zmiany w Windows** | Tylko jeśli włączysz *Uruchom z Windows*: jeden wpis w liście autostartu twojego użytkownika. Odinstalowanie aplikacji usuwa jej własny wpis autostartu i skrót. Tylko jeśli wybierzesz nowy, pusty folder bezpośrednio na dysku w *Zainstaluj nowe aplikacje w*: jego uprawnienia są ustawiane tylko dla twojego konta (`icacls.exe`). Tylko jeśli naciśniesz *Gdzie jest aplikacja → Przenieś…* i potwierdzisz: plik `.exe` aGoldenHub jest kopiowany do wybranego folderu, jego wpis autostartu i Twoje skróty do niego (pulpit, menu Start, pasek zadań) wskazują nową kopię, a stary plik jest usuwany. |
| **Wpis w menu Start** | Windows otrzymuje wpis dla aplikacji, gdy po raz pierwszy pokaże ona powiadomienie. Przy każdym uruchomieniu aplikacja sprawdza, czy ten wpis (i kopia przypięta do paska zadań) otwiera zachowany przez Ciebie plik `.exe`, aby ikona i wpis działały także po aktualizacji. Nic innego w menu Start nie jest zmieniane. |
| **Programy, które uruchamia** | Aplikacje, które otwierasz. Własny pomocnik `aghelper.exe` (wyświetla listę uruchomionych programów, zamyka aplikację i, tylko gdy włączona jest opcja *Uruchom jako administrator* dla tej aplikacji, otwiera ją za pomocą okna *Uruchom jako administrator* w Windows). `icacls.exe` (tylko dla nowego folderu na dysku, jak wyżej). Własne `taskkill.exe` w Windows przez PowerShell'a *Uruchom jako administrator*, tylko gdy aplikację, którą aktualizujesz, odinstalowujesz, zatrzymujesz lub zmuszasz do zamknięcia, nie można było zamknąć w inny sposób (patrz poniżej). |
| **Prawa administratora** | aGoldenHub nigdy nie uruchamia się jako administrator. Okno Windows pojawia się tylko w dwóch przypadkach: *Uruchom jako administrator* (wyłączone, dla każdej aplikacji) otwiera tę aplikację przez nie za każdym razem; a gdy aplikację, którą aktualizujesz, odinstalowujesz, zatrzymujesz lub zmuszasz do zamknięcia, nie można było zamknąć przez jej notatkę lub przez jej zakończenie, Hub raz prosi o jej zakończenie (**Nie** pozostawia ją uruchomioną i informuje o tym). |

### Linux
| | |
|---|---|
| **Odczytuje** | Tylko jeśli włączona jest opcja *Sortuj moje aplikacje według częstotliwości użycia*: nazwa programu na początku, co 30 sekund. Lista uruchomionych programów (aby pokazać, które aplikacje aGolden są otwarte). `~/Applications`, Pulpit, Pobrania i Dokumenty, tylko jeden poziom głębokości, szukając tylko nazw `.AppImage` aplikacji aGolden. |
| **Zapisuje** | `~/aGolden/aGoldenHub/Settings` (jej lista, ustawienia, Twoje klucze, jeśli je dodasz, zaszyfrowane oraz, tylko przy włączonym sortowaniu użycia, minuty dziennie w każdej aplikacji aGolden przez 60 dni). Aplikacje, które instaluje, trafiają do `~/Applications`; wpisy menu aplikacji do `~/.local/share/applications` tylko jeśli włączysz tę opcję. Tylko z włączoną kopią zapasową: jej kopie w `~/aGolden/aGoldenHub/Backups` oraz w wybranym folderze lub na wybranym pendrive USB. Jego krótka lista błędów (Ustawienia → Dzienniki) w `Settings/logs`, tylko na tym komputerze, nigdy niewysyłana. |
| **Zmiany w systemie** | Tylko jeśli włączysz *Uruchamiaj przy logowaniu*: jeden plik w `~/.config/autostart`, usuwany po wyłączeniu tej opcji. Tylko jeśli naciśniesz *Gdzie jest aplikacja → Przenieś…* i potwierdzisz: AppImage jest kopiowany do wybranego folderu, jego plik autostartu wskazuje nową kopię, a stary plik jest usuwany. |
| **Prawa administratora** | Nigdy nie są wymagane. |

### Android
| | |
|---|---|
| **Odczytuje** | Jakie aplikacje aGolden są zainstalowane. Jak długo każda z nich była używana, tylko jeśli udzielisz dostępu do *Użycia* w ustawieniach Androida. |
| **Zapisuje** | Własne prywatne miejsce przechowywania oraz pobrany plik `.apk` podczas instalacji. Tylko przy włączonej kopii zapasowej: kopie ustawień w wybranym folderze. |
| **Uprawnienia** | Internet; instalacja i odinstalowywanie aplikacji (Android pyta za każdym razem); powiadomienia (pytane tylko po włączeniu *Powiadom mnie o aktualizacjach*); uruchamianie przy starcie i zadania w tle (tylko dla powiadomień lub root *Aktualizuj automatycznie*); dostęp do użycia (tylko jeśli go udzielisz). Może zobaczyć tylko 4 publiczne aplikacje aGolden. |
| **Root (opcjonalnie)** | Tylko jeśli zezwolisz na to w swoim menedżerze root: instaluje aktualizacje za pomocą `pm install`, aby Android nie pytał za każdym razem. |

## Co wysyła przez Internet

**Samo w sobie:** nic. **Internet** (Ustawienia → AI/Internet) jest na początku wyłączony: dopóki go nie włączysz, nic z poniższych rzeczy się nie dzieje, z wyjątkiem *Powiadom mnie o aktualizacjach*, jeśli to włączysz (osobny przełącznik). Przy włączonym Internecie sprawdza tylko, kiedy naciśniesz *Sprawdź aktualizacje* (Windows i Linux) lub wykonasz gest przeciągnięcia w dół (Android), albo kilka razy dziennie, jeśli włączysz *Powiadom mnie o aktualizacjach*. Nic nie instaluje się samodzielnie, z wyjątkiem: tuż po rozpoczęciu sprawdzenia, jeśli masz włączoną opcję *Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje*; oraz na Androidzie z uprawnieniami roota i włączoną opcją *Automatycznie aktualizuj aplikacje*. Na Androidzie *Powiadom mnie o aktualizacjach* też czeka na Internet. Nowości są czytane samoczynnie tylko wtedy, gdy włączysz *Czytaj nowości samoczynnie po aktualizacji*.

- **Na Windows,** domyślna korekta pisowni jest wyłączona, więc żadny słownik nie jest pobierany po uruchomieniu aplikacji.

Wszystko inne dzieje się tylko wtedy, gdy używasz danej funkcji:

- **Sprawdzanie aktualizacji:** na Windows i Linux odczytuje najnowszą wersję każdej aplikacji ze strony wydań tej aplikacji na `github.com` (adres "najnowszego wydania") i pyta `api.github.com` tylko dla aplikacji, której wersja się zmieniła, o link do pliku, jego rozmiar i SHA-256. Na Androidzie pyta `api.github.com` za każdym razem. Aplikacjami są publiczne repozytoria aGolden (repozytoria `agolden…-public` oraz `agoldendiagnose-app` na Windows). Bez konta, bez tokena. GitHub ogranicza liczbę żądań wykonywanych bez konta (60 na godzinę na adres sieciowy); gdy ten limit zostanie osiągnięty, Hub o tym informuje, podając czas ponownej próby.
- **Zainstaluj / Aktualizuj / Zaktualizuj wszystko:** pobiera `.exe`, `.AppImage` lub `.apk` danej aplikacji z jej wydania na GitHub (własny link do pobrania wydania na `github.com` lub ten, który podaje `api.github.com`); GitHub wysyła wtedy plik ze swojego hosta plików, pod adresem `githubusercontent.com`, tylko gdy naciśniesz przycisk (lub tuż po rozpoczęciu sprawdzenia, jeśli masz włączoną opcję *Zainstaluj od razu*). Jego SHA-256 jest sprawdzane w stosunku do GitHub przed użyciem.
- **✨ Co nowego (opcjonalnie, AI zaczyna od Wył.):** pobiera listę zmian (komunikaty commitów) między Twoją wersją a najnowszą z GitHub i wysyła ją do wybranego przez Ciebie AI: `api.anthropic.com` (Claude, Twój klucz), `openrouter.ai` (OpenRouter, Twój klucz), wpisany przez Ciebie adres (Inna usługa, Twój klucz) lub `127.0.0.1:11434` (Ollama na tym komputerze: nic go nie opuszcza). Gdy *Czytaj nowości samoczynnie po aktualizacji* jest włączone (na początku wyłączone), dzieje się to także raz po każdej aktualizacji, bez naciskania; przy wyłączonym AI pytany jest tylko GitHub, a notatki są pokazywane bez zmian.
- **Konfiguracja AI:** lista modeli pochodzi z `openrouter.ai`, z wpisanego przez Ciebie adresu (jego `/models`) lub z Ollama na tym komputerze; **Testuj połączenie** wysyła jedno krótkie pytanie do wybranej usługi.
- **Kopia zapasowa do WebDAV / Nextcloud (opcjonalna, wyłączona):** każda kopia trafia na wpisany przez Ciebie adres, z Twoją nazwą użytkownika i hasłem, tylko gdy Internet jest włączony.

- **Karta i pasek aGoldenHub** (Ustawienia → aGoldenHub): karta wyświetla jedną z pozostałych publicznych aplikacji aGolden, z linkiem do
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Pokaż pasek aGoldenHub na dole aplikacji** (domyślnie wyłączony) dodaje pasek, który przechodzi przez nie. Obydwa to
  zwykłe linki: nic nie jest ładowane ani wysyłane, dopóki nie klikniesz jednego z nich.

To kompletna lista adresów w kodzie. Brak konta, reklam, analiz i serwera logów. Klucz, który dodasz, pozostaje na Twoim urządzeniu (zaszyfrowany) i trafia tylko do usługi, dla której jest przeznaczony; opłaty tej usługi naliczane są na Twoim własnym koncie w niej.

## Okna wyskakujące i okna poleceń

Każde pytanie i wiadomość to własne okno wyskakujące aplikacji, o jej własnym wyglądzie. Okno poleceń pojawia się tylko w dwóch przypadkach, a okno wyskakujące w aplikacji informuje o tym wcześniej, co robi: podczas instalacji aktualizacji (**Aktualizacja do v…**, **Wymuś aktualizację** lub **Zainstaluj od razu po naciśnięciu Sprawdź aktualizacje**: wiersz poleceń Windows czeka na zamknięcie aplikacji, umieszcza nową wersję w miejscu starego .exe, otwiera aplikację ponownie i zamyka się), oraz dla **Zresetuj aplikację** / **Odinstaluj** w Strefie Zagrożenia (kończy zadanie po zamknięciu aplikacji).

**Wymuś zamknięcie** (oferowane po otwarciu drugiej kopii, gdy jedna już działa): jeśli otwarta kopia działa jako administrator i Windows odmawia jej zamknięcia, pojawia się okno wyskakujące z informacją i prośbą o potwierdzenie. Dopiero po naciśnięciu **Tak** aplikacja uruchamia Windows PowerShell raz, bez okna, aby poprosić Windows o uprawnienia administratora (Windows wyświetla własne pytanie) i zamknąć tę kopię; nic innego nie jest uruchamiane. **Nie** pozostawia wszystko bez zmian.

Pytanie **Czy na pewno zamknąć…?** (wyświetlane, gdy włączona jest opcja **Zapytaj przed zamknięciem**) ma pole wyboru **Nie pytaj ponownie**: zaznaczenie go i naciśnięcie **Zamknij** wyłącza opcję **Zapytaj przed zamknięciem**, a Ustawienia pozwalają ją ponownie włączyć. Żadne inne okno wyskakujące nie ma takiego pola wyboru; Strefa Zagrożenia i wszystko, co przenosi lub usuwa pliki, pyta za każdym razem.

## Sprawdzenie samodzielnie

- **Kod:** wszystko, co uruchamia aplikacja, znajduje się w tym repozytorium (`desktop/` i `ui/` dla Windows i Linux, `android/` dla Androida).
- **Zbudowane przez GitHub:** każda wersja jest tworzona przez GitHub Actions z tego kodu ([`.github/workflows/build.yml`](.github/workflows/build.yml)), na maszynach samego GitHub; nic nie jest przesyłane ręcznie. Każda wersja podaje nazwę commita i linkuje do dokładnego procesu budowania.
- **Podpisane potwierdzenia:** GitHub podpisuje rekord, który plik został zbudowany z którego procesu. Za pomocą [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 i VirusTotal:** każda wersja zawiera sumę SHA-256 każdego pliku i link do skanu VirusTotal (około 70 silników antywirusowych).
- **Ostrzeżenia antywirusowe:** kilka silników antywirusowych może oznaczyć plik `.exe` dla systemu Windows, ponieważ pobiera i instaluje inne aplikacje oraz aktualizuje się. Jego potwierdzenie kompilacji i SHA-256 powyżej pokazują, że jest to dokładnie plik zbudowany przez GitHub z tego kodu. Fałszywy alarm został zgłoszony.
- **Brak serwera logów:** aplikacja nie ma adresu do wysyłania logów ani raportów.
- **Klucz podpisu Android** należy tylko do publicznych edycji aGolden; nazwa jego certyfikatu nie wskazuje żadnej osoby (`CN=aGolden public edition`).
- **Skompiluj samodzielnie:** rozwidl repozytorium i uruchom workflow *Build apps*, lub na swoim komputerze:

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

## Usuwanie

> ⚠️ **Zresetuj aplikację** i **Odinstaluj** są nieodwracalne: usuwają miejsce, w którym znalazła Twoje aplikacje, jej dziennik aktualizacji, ustawienia i Twoje klucze. Zainstalowane aplikacje pozostają do momentu ich odinstalowania, podobnie jak kopie z kopii zapasowej (`Backups` i wybrane przez Ciebie miejsca): usuń je samodzielnie, jeśli chcesz się ich pozbyć.

**Z poziomu aplikacji:** Ustawienia → **Strefa zagrożenia** (ciemnoczerwona, zwinięta, dopóki jej nie otworzysz). Naciśnij przycisk 3 razy, a następnie aplikacja
zadaje jeszcze jedno pytanie i pokazuje dokładnie, co zostanie usunięte, a co pozostanie; nic się nie stanie, dopóki nie powiesz Tak.

- **Zresetuj aplikację** opróżnia folder `Settings` i otwiera go ponownie.
- **Odinstaluj** usuwa `Settings` i `bin`, skróty oraz uruchamianie wraz z Windows (Linux: przy logowaniu), a następnie informuje
  o tym, gdzie znajduje się .exe (zostanie usunięty tylko wtedy, gdy znajduje się w jego własnym folderze; w przeciwnym razie usuń go samodzielnie). Zainstalowane aplikacje pozostają. Na Androidzie Odinstaluj otwiera natywne okno odinstalowywania Androida.

**Ręcznie:**

**Windows:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenHub.exe` gdziekolwiek go umieściłeś, a następnie `C:\Users\<you>\aGolden\aGoldenHub`
i folder *Menu Start → aGolden*, jeśli chcesz usunąć ustawienia i skróty. Zainstalowane aplikacje pozostają do momentu ich odinstalowania
(z poziomu Hub, lub przez usunięcie ich folderu w `C:\Users\<you>\aGolden`, lub `%LOCALAPPDATA%\Programs\<App>` dla starszych instalacji).
**Zaktualizuj wszystko** aktualizuje aGoldenHub na końcu. Ustawienia zawierają dziennik aktualizacji (ostatnie 500 linii, **Wyczyść dziennik**).

**Linux:** Zamknij ją (również z zasobnika systemowego) i usuń `aGoldenHub.AppImage`, a następnie `~/aGolden/aGoldenHub`. Zainstalowane aplikacje pozostają w
`~/Applications` do momentu ich odinstalowania. Jeśli włączyłeś *Uruchamiaj przy logowaniu*, wyłącz ją najpierw (lub usuń jej plik w
`~/.config/autostart`). Klucz przechowywany w systemowym keyringu pozostaje tam do momentu jego usunięcia za pomocą aplikacji keyringu Twojego pulpitu.

**Android:** Odinstaluj ją jak każdą inną aplikację (długo naciśnij ikonę → Odinstaluj); jej dane zostaną z nią usunięte.

## Notes

- Windows 10 / 11 (64-bit), Linux (64-bit) i Android 10 lub nowszy.
- Sortowanie według użycia jest wyłączone, dopóki go nie włączysz; na Androidzie potrzebny jest również *dostęp do użycia*.
- Projekt hobbystyczny, udostępniany w takiej postaci, w jakiej jest, bez gwarancji.
- Znalazłeś błąd? [Zgłoś problem](../../issues/new/choose) (nie udostępniaj w nim danych osobowych). Problem z bezpieczeństwem? Zobacz [SECURITY.md](.github/SECURITY.md). W aplikacji: **Ustawienia → Zaproponuj pomysł lub zgłoś błąd** (otwiera tę stronę; sama aplikacja niczego nie wysyła).

## Co się zmieniło

Zobacz [CHANGELOG.md](CHANGELOG.md). Każda wersja zawiera również listę zmienionych plików od poprzedniej, wraz z linkiem do porównania wiersz po wierszu.

## Licencja

[MIT](LICENSE).

## O programie

Wszystkie aplikacje aGolden w jednym miejscu, na Windows, Linux i Android: co jest zainstalowane, jaka wersja, co nowego, oraz możliwość instalacji, otwarcia, aktualizacji lub odinstalowania jednym kliknięciem. Bez konta, bez śledzenia.

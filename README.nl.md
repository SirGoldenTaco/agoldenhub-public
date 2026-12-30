<!-- source-sha256: 5b194855e9f6d04d140ea80881d65b3c5ddb5d01d87850e3667da242b1fc9f0b -->
> Deze pagina is automatisch vertaald en kan fouten bevatten. De Engelse pagina is de referentie: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenHub" width="100%"></p>

# aGoldenHub

Alle aGolden apps op één plek, op Windows, Linux en Android: welke zijn geïnstalleerd op dit apparaat, welke versie, de nieuwste versie, en met één klik te installeren, openen, bijwerken of verwijderen.

Gratis en open source. De downloads worden gebouwd van de code in deze repository door GitHub, en je kunt dat zelf controleren (zie [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 talen: Engels, Frans, Spaans, Duits, Portugees (Brazilië), Italiaans, Nederlands, Pools, Russisch,
Oekraïens, Turks, Japans, Koreaans, Vereenvoudigd Chinees en Traditioneel Chinees. Alle talen behalve Engels zijn vertaald met een lokaal AI-model en vervolgens gecontroleerd: enkele regels kunnen in het Engels blijven staan of wat stijfjes lezen. Correcties zijn welkom (open een issue).

De app opent in de taal van je apparaat als deze beschikbaar is, anders in het Engels. **Instellingen → Taal** wijzigt dit op elk moment: een menu dat je kunt inklappen, met een zoekvak, waarbij elke taal in zijn eigen naam wordt weergegeven. Alle tekst bevindt zich in de app zelf (`ui/lang/`): er wordt niets online vertaald en niets gedownload.

## Speciale dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): hersenen, testen & ideeën
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): hersenen, testen & ideeën
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): hersenen, testen & ideeën
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): hersenen, testen & ideeën

## Voorbeeld

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Your apps (one opened on the right)"></a><br><b>Je apps (één rechts geopend)</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Light theme"></a><br><b>Licht thema</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Settings"></a><br><b>Instellingen</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Op Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/hub-update-dark.png"><img src="docs/screenshots/hub-update-dark.png" width="420" alt="Check for updates"></a><br><b>Controleer op updates</b></td></tr>
</table>

<sub>De screenshots zijn de app zelf, gemaakt met deze code en gestart met een verzonnen lijst apps (welke zijn geïnstalleerd, hun versies, wat er nieuw is): niets erin komt van een echte pc, en paden luiden `C:\Users\You\…`. De telefoonafbeelding is dezelfde pagina op telefoonformaat, in de Android-look.</sub>

## Eerste start

De eerste keer dat je het opent (en één keer na een update), doorloopt een korte **Start configuratie** elke instelling, een paar tegelijk. Er verandert niets tenzij je het zelf wijzigt; **Sla de start configuratie over** laat alles zoals het is, en Instellingen → Start configuratie → **Voer de start configuratie opnieuw uit** toont het opnieuw. **Vraag voor het afsluiten** (Instellingen, uit) zorgt ervoor dat de X en Afsluiten eerst om bevestiging vragen.

## Wat het doet

- **Elke aGolden app in één lijst:** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), [aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public), [aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) en [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), plus [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app), [aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public), [aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public), [aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public), [aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public), [aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public), [aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) en [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) op Windows en Linux, met de versie die je hebt en de nieuwste. Ook [aGoldenNovelMaker](https://github.com/SirGoldenTaco/agoldennovelmaker-public) en [aGoldenCOF](https://github.com/SirGoldenTaco/agoldencof-public) staan erbij, op Windows.
- **Eén klik:** Installeren, Openen, Bijwerken, Verwijderen, en een link naar de GitHub-pagina van elke app. Op Windows en Linux openen **Map openen** en **Bestanden** op de kaart van een geïnstalleerde app de map waarin deze is geïnstalleerd en de map met bestanden.
- **Je apps als tegels:** een zoekvak (namen en beschrijvingen; **Esc** wist het) en filters: **Alle apps**, **Updates**, **Actief**, **Geïnstalleerd**, **Niet geïnstalleerd**. Een groene stip markeert een app die draait, **↑** een met een update. Een klik op een tegel toont de details en knoppen van die app (op een computer aan de rechterkant; **✕** of **Esc** sluit ze); een dubbelklik opent een geïnstalleerde app.
- **Eerste start:** totdat aGoldenHub GitHub één keer heeft gevraagd, zegt een regel *Druk op Controleer op updates om te zien wat je kunt installeren* (Android: *Sleep naar beneden…*). Er wordt niets automatisch gevraagd.
- **De volgorde van de tegels:** eerst aGoldenHub, dan de apps die nu draaien, dan je andere geïnstalleerde apps (de laatst gebruikte eerst), dan de niet-geïnstalleerde apps, en als laatste de apps die niet op dit apparaat kunnen worden geïnstalleerd. "Laatst gebruikt" is alleen wat deze computer al laat zien: de datum waarop elke app voor het laatst heeft opgeslagen waar het venster stond (zijn eigen `window.json` / `tray.json`, alleen gelezen), de apps die zijn geopend vanuit aGoldenHub sinds het is gestart (in het geheugen bewaard, niet opgeslagen), en, alleen met *Mijn apps sorteren op gebruik* aan, de apps die hiervoor zijn geopend en de app waarvan het venster als laatste voorop stond.
- **Sorteren (Windows en Linux):** het menu **Sorteren** naast de zoekbalk zet de tegels in **Gewone volgorde** (hierboven), **A–Z**, **Laatst gebruikt** of **Meest gebruikt** (Meest gebruikt telt alleen met *Mijn apps sorteren op basis van hoe vaak ik ze gebruik* aan; anders is het hetzelfde als Laatst gebruikt). aGoldenHub blijft eerst, en dit apparaat onthoudt je keuze.
- **Een app openen:** de tegel of knop pulseert goud en zegt **aGoldenX wordt geopend!** totdat het draait (een app die al draaide, wordt naar voren gebracht en zegt **aGoldenX is open**). Niet draaiend na 15 seconden, of Nee in de administratorprompt van Windows: het zegt het (*is niet gestart*, *Geannuleerd in de Windows-prompt*). Alleen deze pc wordt gevraagd welke programma's draaien; er wordt niets online gestuurd.
- **Controleer op updates:** controleert elke app tegelijkertijd (Windows: de knop bovenaan; Android: sleep naar beneden) en laat zien wat het heeft gevonden, met **Alles bijwerken** en **Later**. Er wordt niets gedownload totdat je op **Alles bijwerken** of de eigen **Bijwerken** van een app drukt, tenzij je *Direct installeren wanneer ik op Controleer op updates druk* inschakelt (Instellingen → Updates, uit).
- **Het updatescherm:** terwijl apps worden bijgewerkt, laat een tijdlijn zien wat er is gecontroleerd en elke app terwijl deze wordt gedownload en geïnstalleerd, met **Stop na deze**, **Opnieuw proberen** op een app die niet is bijgewerkt, en **Terug naar de apps**. *Sluit het updatescherm automatisch* (Instellingen → Updates, uit) sluit het na de ingestelde seconden, alleen als alles goed is gegaan.
- **Een app die niet sluit** (er draait er een als administrator, of er een die zichzelf opnieuw start) kan nog steeds worden bijgewerkt, verwijderd, gestopt of geforceerd worden gesloten: de Hub vraagt het eerst om te stoppen via een klein tekstbestand (`quit.txt`) in de eigen `Instellingen`-map van die app, en sluit het dan, en vraagt Windows pas als dat mislukt om administratorrechten om het te sluiten (één Windows-prompt; **Nee** laat het draaien). Een app die open was voordat de update, wordt daarna weer geopend.
- **Elke download wordt gecontroleerd:** de SHA-256 moet overeenkomen met de waarde die GitHub voor die release vermeldt, anders wordt deze niet geïnstalleerd.
- **Waar apps naartoe gaan (Windows):** **Installeren** vraagt eerst waar (Windows; op Linux gaan apps naar `~/Applications`, elk met zijn instellingen en bestanden in `~/aGolden/<app>`): standaard de map van je eigen Windows-account, `C:\Users\<jouw naam>\aGolden\<app>` (de .exe van de app daar, zijn `Instellingen` en `Bestanden` ernaast), of **Een andere map kiezen…**, met een niet-aangevinkt vakje *Een snelkoppeling op mijn bureaublad plaatsen* (je laatste keuze wordt onthouden). Alleen je account kan `C:\Users\<jouw naam>\aGolden` openen (zoals de rest van je gebruikersmap), dus elk account op een gedeelde pc heeft zijn eigen. **Instellingen → Installeer nieuwe apps in** kiest de standaardmap. Een map die je kiest, behoudt zijn eigen machtigingen: een map die direct op een schijf is gemaakt (`C:\`, `D:\`) kan door elk account op de pc worden geopend, dus als aGoldenHub het daar nieuw en leeg vindt, opent het het alleen voor je account (met het eigen `icacls.exe` van Windows). Een bestaande map die je kiest en die andere accounts kunnen openen, laat je apps en hun bestanden ook voor hen openstaan. Apps die al elders zijn geïnstalleerd (bijvoorbeeld `%LOCALAPPDATA%\Programs`, van eerdere versies) blijven daar staan en worden daar bijgewerkt.
- **Verplaatsen naar een eigen map:** een app waarvan de .exe ergens anders zit, laat **Verplaatsen naar een eigen map** zien: alleen wanneer je erop drukt (en ja zegt in een pop-up die **Van** en **Naar** laat zien), gaat de .exe naar `C:\Users\<jouw naam>\aGolden\<app>`, volgen zijn snelkoppelingen en "starten met Windows", en gaat de oude map weg als deze leeg is. aGoldenHub kan hetzelfde voor zichzelf doen (het start dan opnieuw op vanuit de nieuwe map). Er wordt geen .exe verplaatst zonder dat ja.
- **Geen opdrachtvenster voor andere apps:** bij het installeren of bijwerken van een andere app kopieert aGoldenHub de nieuwe .exe zelf (er wordt niets anders gestart). Alleen bij het bijwerken van aGoldenHub zelf verschijnt er een klein opdrachtvenster voor een paar seconden (de eigen opdrachtprompt van Windows plaatst de nieuwe aGoldenHub.exe op zijn plaats nadat deze is gesloten, en opent deze vervolgens opnieuw); de pop-up zegt het eerst.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)** is één .exe op Windows, net als de andere.
- **Op Linux:** apps gaan naar `~/Applications` (je eigen map, geen administratorrechten). Optioneel (uit): *Apps toevoegen aan het app-menu* (één klein `.desktop`-bestand per app in `~/.local/share/applications`).
- **Update-meldingen (optioneel):** uit totdat je *Waarschuw me over updates* inschakelt; een paar keer per dag gecontroleerd, op Windows vanaf het systeemvak.
- **Internet staat standaard uit.** Instellingen → AI/Internet → **Internet** staat uit de eerste keer dat je de Hub opent: hij toont wat er op dit apparaat is geïnstalleerd, en controleren, installeren en bijwerken zeggen *Internet staat uit in deze app* totdat je het inschakelt. Als je het weer uitschakelt, krijg je eerst een lijst van alles wat ermee stopt. Niet gestopt door deze schakelaar: *Waarschuw me over updates* (Instellingen → Algemeen, een eigen schakelaar, uit). Op Android stopt Internet uit dit ook.
- **✨ Wat is er nieuw (optioneel):** wat er is veranderd in een update, in begrijpelijke taal, van de AI die je kiest. Het blijft bewaard om terug te lezen: op de tegel van de app en onder Instellingen → Updates (de laatste 5 voor de Hub, de laatste 3 voor elke andere app). *Lees vanzelf wat er nieuw is na een update* (Instellingen → Algemeen, uit): zonder te drukken, één keer na elke update.
- **AI staat op Uit.** Instellingen → AI/Internet → **Wie antwoordt ✨** staat standaard op **Uit**: elke ✨-knop is uit het zicht en er wordt nooit iets naar een AI gestuurd. De keuzes: **Claude** (je eigen Claude API-sleutel), **OpenRouter** (je eigen OpenRouter-sleutel; gratis of betaalde modellen), **Andere dienst** (elk OpenAI-compatibel adres en elke sleutel die je invoert) en **Op deze pc (Ollama)** (een model op deze computer: er gaat niets naar buiten). Met Internet uit kan alleen Ollama antwoorden.
- **Back-up (optioneel, uit):** het opslaan-pictogram naast Instellingen. Een kopie van de instellingen van de Hub (zijn instellingenbestanden en de eigen instellingen van de pagina; je sleutels alleen in een kopie die met een wachtwoord is vergrendeld) gaat naar de plekken die je kiest: **een map** (mappen van OneDrive, Google Drive of Dropbox werken ook), **een USB-stick** (gekopieerd wanneer die wordt aangesloten) of **WebDAV / Nextcloud** (een adres dat je invoert; alleen zolang Internet aan staat). **Bij elke wijziging**, **Eén keer per dag** of **Alleen als ik druk**; de laatste 10 kopieën worden op elke plek bewaard, en elke kopie wordt ook bewaard in `C:\Users\<you>\aGolden\aGoldenHub\Backups`. **Vergrendelen met een wachtwoord**: de kopie wordt versleuteld (AES-256-GCM, met een sleutel die door scrypt van je wachtwoord wordt gemaakt); het wachtwoord kan niet worden hersteld. **Vergelijken** toont wat een kopie zou veranderen en **Terugzetten** herstelt hem (eerst wordt een kopie van de huidige toestand gemaakt). Elke kopie noemt het apparaat met een verzonnen label (zoals *PC 4F2A*), nooit met de naam van je pc. Op Android staat het bij Instellingen: een kopie in de app zelf, in **een map** die je kiest (ook een SD-kaart of USB-stick) of op **WebDAV / Nextcloud**.
- **Touchscreens:** veeg naar links of rechts om van tabblad te wisselen.
- **Mijn apps sorteren op gebruik (optioneel, uit):** noteert welke app voorop staat terwijl aGoldenHub draait en welke apps je hier opent, alleen op deze pc, om de apps die je het meest gebruikt eerst te zetten (zie *Wat het aanraakt*). **Uit: er wordt niets genoteerd**, en wat er eerder is genoteerd, wordt vergeten; de lijst blijft alfabetisch en de tegels bovenaan werken zoals hierboven beschreven.
- **Als administrator uitvoeren (optioneel, Windows, uit, per app):** alleen op de apps die er baat bij hebben; de andere zeggen **Geen voordeel van administrator!** in plaats daarvan. Het inschakelen opent eerst de eigen pop-up van aGoldenHub: **Als administrator kan <app> ook:** met de lijst van die app, en vervolgens wat het betekent (volledige toegang tot de pc, Windows vraagt het elke keer). Alleen **Inschakelen** schakelt het in (**Annuleren**, **✕** en **Esc** laten het uit). Daarna opent aGoldenHub die app via zijn eigen helper met de Windows-prompt *Als administrator uitvoeren*, elke keer; **Nee** laat het gesloten. Alleen wanneer geopend vanuit aGoldenHub. Het verwijderen van een app wist het, en een nieuwe installatie begint zonder het. Schakel het alleen in voor een app die het echt nodig heeft. In het tegeloverzicht heeft een app die is ingesteld om als administrator te openen een gouden **Admin**-markering; een geïnstalleerde app die dat zou kunnen maar niet is ingesteld, laat dezelfde markering grijs zien.

  | App | Als administrator kan het ook |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | Snelle schijflectie (de bestandstabel van een hele NTFS-schijf, voor Space en Find); het opschonen van Windows' tijdelijke bestanden, Windows Update-downloads, de Delivery Optimization-cache, het volledige geheugendump, NVIDIA-driverinstallatieresten en Windows' oude setup-logs; het lezen van mappen die alleen beheerders kunnen openen |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | Crashdumps aan of uit voor een game, de controle van de schijfgezondheid en de netwerkkaartreparaties, zonder dat Windows telkens vraagt |
| Elke andere app | Geen voordeel van administrator! |

- **Root op Android (optioneel, uit):** *Zonder te vragen installeren* installeert zonder de Android-prompt; *Mijn apps automatisch bijwerken* houdt je apps op de achtergrond up-to-date. Afgezien van *Direct installeren* (voor controles die je start), is het de enige manier waarop updates ooit zelfstandig worden geïnstalleerd.
- **Startmenu-snelkoppelingen (optioneel, uit, Windows):** *Een Startmenu-snelkoppeling toevoegen bij het installeren van een app*. Uit: open je apps vanuit de Hub met **Openen**.
- **Schoon verwijderen:** verwijdert de .exe van de app, de `Instellingen` en hulpprogramma's (`bin`), de Startmenu- en bureaublad-snelkoppelingen en de "starten met Windows"-invoer. De opgeslagen **Bestanden** blijven bewaard, tenzij je *Ook mijn opgeslagen bestanden verwijderen (N bestanden, X MB)* aanvinkt (standaard uitgeschakeld, wordt alleen weergegeven als er opgeslagen bestanden zijn); bestanden die het in een door jou gekozen map heeft opgeslagen, blijven altijd bewaard. ⚠️ Verwijderen kan niet ongedaan worden gemaakt: het verwijdert wat de app in zijn instellingen bewaart, bijvoorbeeld de concepten en Mijn memes van [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), de timers en alarmen van [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), of de opgeslagen scans van [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public).
- **Jouw uiterlijk:** Licht, Donker en AMOLED-thema's, tekstgrootte; minimaliseren / sluiten naar het systeemvak en *Starten met Windows* (Linux: *Starten wanneer ik inlog*), alles uit. Op Linux vereist het systeemvaksymbool AppIndicator-ondersteuning (op GNOME, een extensie).
- **Instellingen → Logboeken (Windows en Linux):** de Hub houdt alleen op deze computer een korte lijst bij van zijn eigen fouten, om te helpen vinden wat er misging: `logs\errors.txt` in zijn map `Settings`, hoogstens 512 KB, plus één ouder bestand. Er wordt niets verstuurd. **Mijn logboeken exporteren…** slaat een kopie op waaruit eerst persoonlijke gegevens zijn gehaald (je gebruikersnaam, de naam van deze computer, je thuismap, e-mail- en internetadressen, sleutels) en toont die voor het opslaan. **Logboeken wissen** maakt de lijst leeg, net als Terugzetten.
- **Instellingen → Waar de app staat (Windows en Linux):** waar de `.exe` (AppImage) van aGoldenHub zelf staat. **Tonen** opent de map; **Verplaatsen…** kopieert hem naar een map die je kiest en start, nadat je ja zegt, daarvandaan opnieuw. *Start met Windows* en je snelkoppelingen op het bureaublad, in het Startmenu en op de taakbalk gaan mee, en het oude bestand wordt gewist zodra de nieuwe kopie draait. De instellingen blijven waar ze zijn.

**Alles staat standaard uit.** Elke schakelaar in Instellingen staat de eerste keer dat je het opent uit (Internet ook, en AI op Uit), en de app gaat niet online totdat je Internet inschakelt en op iets drukt. Het thema volgt de licht / donker-instelling van je apparaat totdat je er een kiest.

## Downloaden en uitvoeren

### Windows 10 / 11 (64-bit)
1. Download **`aGoldenHub.exe`** van de [nieuwste release](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Voer het uit. Er is niets te installeren.
3. Het bestand is niet code-ondertekend (dat kost elk jaar geld), dus Windows kan zeggen *"Windows heeft uw pc beschermd"*: klik **Meer informatie → Toch uitvoeren**. Om er zeker van te zijn dat het bestand echt gebouwd is van deze code, zie [Controleer het zelf](#checking-it-yourself).

### Linux (64-bit)
1. Download **`aGoldenHub.AppImage`** van de [laatste versie](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Maak het uitvoerbaar: rechtsklik → Eigenschappen → *Sta toe dat het bestand als programma wordt uitgevoerd*, of `chmod +x aGoldenHub.AppImage`.
3. Open het. Er is niets te installeren, geen administratorrechten nodig. Bewaar het waar je wilt, bijvoorbeeld in `~/Applications` met de apps die het installeert. Als het niet opent, start het dan vanaf de terminal om te zien waarom; sommige systemen hebben FUSE 2 nodig voor AppImages (Ubuntu 24.04 of nieuwer: `sudo apt install libfuse2t64`).

### Android 10 of nieuwer
1. Download **`aGoldenHub.apk`** van de [laatste release](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) op je telefoon.
2. Open het en sta je browser toe apps te installeren wanneer Android dit vraagt.
3. Installeer. Updates komen enkel van deze repo.

De .exe en de AppImage draaien vanaf elke map waarin je ze plaatst, en je kunt ze op elk moment verplaatsen: wat de app bewaart, staat in
zijn eigen map (zie [Waar het dingen bewaart](#where-it-keeps-things)), nooit ernaast.

## Waar het dingen bewaart

- **Windows:** alles wat de app bewaart, staat in één map van je eigen Windows-account, `C:\Users\<you>\aGolden\aGoldenHub`:
  `Settings` (de lijst, instellingen, update-logboek, wat GitHub als laatste antwoordde voor elke app (nieuwste versie, downloadlinks), het tijdstip waarop GitHub's uurgrens bereikt is, de apps die je hebt ingesteld op *Als administrator uitvoeren*, je installatiemap- en snelkoppelingenkeuzes, je sleutels als je die toevoegt, en gebruiksgegevens alleen met sorteeropties voor gebruik), `Backups` (alleen als je Back-up gebruikt) en, als de app een hulpprogramma nodig heeft, `bin` (gecontroleerd aan de hand van de
  SHA-256 vóór elke start; er wordt niets uitgevoerd vanuit een tijdelijke map). Alleen je account kan het openen, dus elk account
  op een gedeelde pc heeft zijn eigen.
- **Linux:** hetzelfde, in `~/aGolden/aGoldenHub`.
- **Android:** instellingen en sleutels blijven binnen de app.
- **Het .exe (of AppImage) kan in elke map staan** en je kunt het op elk moment verplaatsen: niets is afhankelijk van de locatie. Het verplaatst zichzelf nooit.
- **Overstappen van een eerdere versie:** de instellingen worden één keer verplaatst vanuit `%APPDATA%\aGoldenHub` (Linux `~/.config/aGoldenHub`);
  de oude map wordt pas verwijderd nadat de kopie is gecontroleerd. Een map met bestanden die een eerdere versie gebruikte en die nog bestanden bevat, blijft worden gebruikt (er wordt niets zelfstandig verplaatst).
- **Sleutels en wachtwoorden (je AI-sleutels, en de wachtwoorden voor WebDAV en Back-up) worden versleuteld bewaard:** op Windows met de eigen bescherming van Windows voor je account (DPAPI), op Linux in de
  systeem keyring (zonder keyring: alleen terwijl de app draait, dus je voert hem de volgende keer opnieuw in), op Android in de Android Keystore.
  Een sleutel die in een eerdere versie in platte tekst werd bewaard, wordt de eerste keer dat hij wordt gelezen versleuteld.

## Waar het op je PC mee in aanraking komt

### Windows
| | |
|---|---|
| **Leest** | Alleen als *Sorteer mijn apps op gebruiksfrequentie* aan staat: de naam van het programma vooraan, elke 30 s (alleen tijd in aGolden apps wordt geteld). De lijst met actieve programma's (om te laten zien welke aGolden apps open zijn). Desktop, Downloads en Documenten, één map diep, zoekend naar de `.exe`-namen van aGolden apps. De versie die in die `.exe`-bestanden staat. De datum (alleen de datum) van elke aGolden app's eigen `window.json` / `tray.json`, voor de volgorde van de tegels. |
| **Schrijft** | Een klein notitiebestand in de eigen `Settings`-map van een andere aGolden app, alleen wanneer je actie onderneemt op die app: `quit.txt` (vraagt om te sluiten, voor een update, verwijderen, Stoppen of Geforceerd sluiten) of `raise.txt` (vraagt een app die al open is om naar voren te komen). De app verwijdert de notitie wanneer deze wordt gelezen; de Hub verwijdert er één die niet is opgepikt. `C:\Users\<you>\aGolden\aGoldenHub\Settings` (zijn lijst, instellingen, de apps die je instelt op *Als administrator uitvoeren*, je sleutels als je die toevoegt, versleuteld, en, **alleen met gebruikssortering aan**, welke apps je hier hebt geopend en minuten per dag in elke aGolden app gedurende 60 dagen; met het uitgeschakeld, wordt er niets over gebruik bewaard en wat een eerdere versie bewaarde wordt verwijderd). Apps die het installeert, komen in `C:\Users\<you>\aGolden\<App>` (of de map in *Installeer nieuwe apps in*); snelkoppelingen in *Startmenu → aGolden* alleen als je dat inschakelt. Alleen met Back-up aan: zijn kopieën in `C:\Users\<you>\aGolden\aGoldenHub\Backups` en in de map of op de USB-stick die je kiest. Zijn korte foutenlijst (Instellingen → Logboeken) in `Settings\logs`, alleen op deze pc, nooit verstuurd. |
| **Wijzigingen aan Windows** | Alleen als je *Starten met Windows* inschakelt: één vermelding in de opstartlijst van je gebruiker. Het verwijderen van een app verwijdert de eigen opstartvermelding en snelkoppeling van die app. Alleen als je een nieuwe, lege map direct op een schijf kiest in *Installeer nieuwe apps in*: de machtigingen worden ingesteld op alleen jouw account (`icacls.exe`). Alleen als je op *Waar de app staat → Verplaatsen…* drukt en ja zegt: de `.exe` van aGoldenHub wordt naar de gekozen map gekopieerd, de opstartvermelding en je snelkoppelingen ernaar (bureaublad, Startmenu, taakbalk) wijzen naar de nieuwe kopie, en het oude bestand wordt gewist. |
| **Item in het menu Start** | Windows krijgt er een voor de app zodra die voor het eerst een melding toont. Bij elke start controleert de app of dit item (en een kopie die aan de taakbalk is vastgemaakt) de `.exe` opent die u bewaart, zodat het pictogram en het item ook na een update blijven werken. Verder wordt niets in het menu Start aangeraakt. |
| **Programma's die het start** | De apps die je opent. Zijn eigen helper `aghelper.exe` (lijst actieve programma's, sluit een app, en, alleen met *Als administrator uitvoeren* aan voor die app, opent het via de *Als administrator uitvoeren*-prompt van Windows). `icacls.exe` (alleen voor een nieuwe map op een schijf, zoals hierboven). De eigen `taskkill.exe` van Windows via PowerShell's *Als administrator uitvoeren*, alleen wanneer een app die je bijwerkt, verwijdert, stopt of geforceerd sluit niet op een andere manier kon worden gesloten (zie hieronder). |
| **Administratorrechten** | aGoldenHub zelf draait nooit als administrator. De prompt van Windows verschijnt slechts in twee gevallen: *Als administrator uitvoeren* (uit, per app) opent die ene app er elke keer via; en wanneer een app die je bijwerkt, verwijdert, stopt of geforceerd sluit niet kon worden gesloten door zijn notitie of door het te beëindigen, vraagt de Hub één keer om het te beëindigen (**Nee** laat het draaien en zegt dit). |

### Linux
| | |
|---|---|
| **Leest** | Alleen als *Sorteer mijn apps op gebruiksfrequentie* is ingeschakeld: de naam van het programma vooraan, elke 30 seconden. De lijst met actieve programma's (om te laten zien welke aGolden apps open zijn). `~/Applications`, Desktop, Downloads en Documenten, één map diep, zoekend naar de `.AppImage` bestandsnamen van aGolden apps. |
| **Schrijft** | `~/aGolden/aGoldenHub/Settings` (zijn lijst, instellingen, je sleutels als je die toevoegt, versleuteld, en, alleen bij gebruikssortering ingeschakeld, minuten per dag in elke aGolden app voor 60 dagen). Apps die het installeert komen in `~/Applications`; app-menu items in `~/.local/share/applications` alleen als je dat inschakelt. Alleen met Back-up aan: zijn kopieën in `~/aGolden/aGoldenHub/Backups` en in de map of op de USB-stick die je kiest. Zijn korte foutenlijst (Instellingen → Logboeken) in `Settings/logs`, alleen op deze pc, nooit verstuurd. |
| **Wijzigingen aan je systeem** | Alleen als je *Start bij inloggen* inschakelt: één bestand in `~/.config/autostart`, verwijderd wanneer je het uitschakelt. Alleen als je op *Waar de app staat → Verplaatsen…* drukt en ja zegt: de AppImage wordt naar de gekozen map gekopieerd, het autostartbestand wijst naar de nieuwe kopie, en het oude bestand wordt gewist. |
| **Administratorrechten** | Nooit gevraagd. |

### Android
| | |
|---|---|
| **Leest** | Welke aGolden apps zijn geïnstalleerd. Hoe lang elke app is gebruikt, alleen als je *Gebruiksgegevens* toestaat in de Android-instellingen. |
| **Schrijft** | Zijn eigen privéopslag en de gedownloade `.apk` tijdens de installatie. Alleen met Back-up aan: kopieën van de instellingen in de map die je kiest. |
| **Rechten** | Internet; apps installeren en verwijderen (Android vraagt dit telkens); meldingen (alleen gevraagd als je *Laat me weten over updates* inschakelt); opstarten en achtergrondtaken (alleen voor meldingen of root *Automatisch bijwerken*); Gebruiksgegevens (alleen als je dit toestaat). Het kan alleen de 4 publieke aGolden apps zien. |
| **Root (optioneel)** | Alleen als je dit toestaat in je root manager: installeert updates met `pm install` zodat Android dit niet telkens vraagt. |

## Wat het via het internet verstuurt

**Op zichzelf:** niets. **Internet** (Instellingen → AI/Internet) staat standaard uit: totdat je het inschakelt, gebeurt niets van wat hieronder staat, behalve *Laat me weten over updates* als je dat inschakelt (een eigen schakelaar). Met Internet aan controleert het alleen wanneer je op *Controleer op updates* (Windows en Linux) of naar beneden trekt (Android) drukt, of een paar keer per dag als je *Laat me weten over updates* inschakelt. Niets installeert zichzelf, behalve: direct na een controle die je bent gestart, als *Direct installeren wanneer ik op Controleer op updates druk* is ingeschakeld; en op Android met root en *Apps automatisch bijwerken* aan. Op Android wacht *Waarschuw me over updates* ook op Internet. Wat er nieuw is, wordt alleen vanzelf gelezen als je *Lees vanzelf wat er nieuw is na een update* aanzet.

- **Op Windows** is de ingebouwde spellingcontrole uitgeschakeld, dus wordt er geen spellingwoordenboek gedownload wanneer de app wordt geopend.

Alles anders gebeurt alleen wanneer je de functie gebruikt:

- **Updatecontroles:** op Windows en Linux leest het de nieuwste versie van elke app van de releasepagina van die app op `github.com` (het adres van de "nieuwste release"), en vraagt het `api.github.com` alleen voor een app waarvan de versie is gewijzigd, om de link, grootte en SHA-256 van het bestand. Op Android vraagt het `api.github.com` elke keer. De apps zijn de aGolden publieke repositories (de `agolden…-public` repositories, en `agoldendiagnose-app` op Windows). Geen account, geen token. GitHub beperkt verzoeken die zonder account worden gedaan (60 per uur per netwerkadres); wanneer dat is bereikt, laat de Hub dit weten, met het tijdstip om het opnieuw te proberen.
- **Installeren / Bijwerken / Alles bijwerken:** downloadt de `.exe`, `.AppImage` of `.apk` van die app van zijn GitHub release (de eigen downloadlink van de release op `github.com`, of de link die `api.github.com` geeft; GitHub stuurt het bestand dan vanaf zijn bestandshost, een `githubusercontent.com` adres), alleen wanneer je erop drukt (of direct na een controle die je bent gestart, als *Direct installeren* is ingeschakeld). De SHA-256 wordt gecontroleerd aan de hand van die van GitHub voordat deze wordt gebruikt.
- **✨ Wat is nieuw (optioneel, AI staat op Uit):** haalt de lijst met wijzigingen (commitberichten) tussen jouw versie en de nieuwste van GitHub op, en stuurt deze naar de AI die je hebt gekozen: `api.anthropic.com` (Claude, jouw sleutel), `openrouter.ai` (OpenRouter, jouw sleutel), het adres dat je hebt ingevoerd (Andere dienst, jouw sleutel) of `127.0.0.1:11434` (Ollama op deze computer: er gaat niets naar buiten). Met *Lees vanzelf wat er nieuw is na een update* aan (staat eerst uit) gebeurt dit ook één keer na elke update, zonder te drukken; staat AI op Uit, dan wordt alleen GitHub gevraagd en zie je de notities zoals ze zijn.
- **AI instellen:** de lijst met modellen komt van `openrouter.ai`, van het adres dat je hebt ingevoerd (zijn `/models`) of van Ollama op deze computer; **Verbinding testen** stuurt één korte vraag naar de dienst die je hebt gekozen.
- **Back-up naar WebDAV / Nextcloud (optioneel, uit):** elke kopie gaat naar het adres dat je hebt ingevoerd, met je gebruikersnaam en wachtwoord, alleen zolang Internet aan staat.

- **De aGoldenHub kaart en balk** (Instellingen → aGoldenHub): de kaart toont een van de andere publieke aGolden apps, met een link naar
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Toon de aGoldenHub balk onderaan de app** (standaard uitgeschakeld) voegt een balk toe die erdoorheen gaat. Beide zijn
  gewone links: er wordt niets geladen of verzonden totdat je op een klikt.

Dit is de volledige lijst met adressen in de code. Er is geen account, geen advertenties, geen analyses en geen logserver. Een sleutel die je toevoegt, blijft (versleuteld) op jouw apparaat en gaat alleen naar de dienst waarvoor hij bedoeld is; wat die dienst rekent, staat op jouw eigen account daar.

## Pop-ups en opdrachtvensters

Elke vraag en bericht is een eigen pop-up van de app, met een eigen uitstraling. Een opdrachtvenster verschijnt slechts in twee gevallen, en een pop-up in de app kondigt dit eerst aan, met wat het doet: tijdens de installatie van een update (**Update naar v…**, **Geforceerde update**, of **Direct installeren wanneer ik op Controleer op updates druk**: de eigen opdrachtprompt van Windows wacht tot de app sluit, plaatst de nieuwe versie in plaats van de oude .exe, opent de app opnieuw en sluit zichzelf), en voor **Reset de app** / **Verwijderen** in de Gevaarzone (het voltooit de taak zodra de app is gesloten).

**Geforceerd sluiten** (aangeboden wanneer je een tweede exemplaar opent terwijl er al één open staat): als het open exemplaar als administrator wordt uitgevoerd en Windows weigert het te sluiten, geeft een pop-up dit aan en vraagt het eerst. Pas na **Ja** start de app één keer Windows PowerShell, zonder venster, om Windows om beheerdersrechten te vragen (Windows toont zijn eigen vraag) en sluit dat exemplaar; er wordt niets anders uitgevoerd. **Nee** laat alles zoals het is.

De vraag **Sluiten…?** (weergegeven wanneer **Vraag voor het sluiten** is ingeschakeld) heeft een vakje **Niet nogmaals vragen**: het aanvinken en drukken op **Sluiten** schakelt **Vraag voor het sluiten** uit, en Instellingen schakelt het weer in. Geen andere pop-up heeft zo'n vakje; de Gevaarzone en alles wat bestanden verplaatst of verwijdert vragen elke keer.

## Zelf controleren

- **De code:** alles wat de app uitvoert staat in deze repo (`desktop/` en `ui/` voor Windows en Linux, `android/` voor Android).
- **Gebouwd door GitHub:** elke release wordt gemaakt door GitHub Actions van deze code ([`.github/workflows/build.yml`](.github/workflows/build.yml)), op de eigen machines van GitHub; er wordt niets handmatig geüpload. Elke release noemt de commit en linkt naar de exacte build.
- **Ondertekende verklaringen:** GitHub ondertekent een overzicht van welke build elk bestand heeft gemaakt. Met de [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 en VirusTotal:** bij elke release staat de SHA-256 van elk bestand vermeld en een link naar de VirusTotal scan (ongeveer 70 antivirus engines).
- **Antivirus waarschuwingen:** een paar antivirus engines kunnen de Windows `.exe` markeren omdat deze andere apps downloadt en zichzelf bijwerkt. De build attestation en SHA-256 hierboven laten zien dat dit precies het bestand is dat GitHub heeft gebouwd op basis van deze code. De vals-positieve melding is gerapporteerd.
- **Geen logserver:** de app heeft geen adres om logs of rapporten naar te sturen.
- **De Android signing key** behoort alleen tot de aGolden publieke edities; het certificaat noemt geen persoon (`CN=aGolden public edition`).
- **Bouw het zelf:** fork de repo en voer de *Build apps* workflow uit, of op je PC:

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

## Removing it

> ⚠️ **Reset the app** en **Uninstalleren** kunnen niet ongedaan gemaakt worden: ze verwijderen waar het je apps vond, het update-logboek, de instellingen en je sleutels. Apps die het installeerde blijven totdat je ze verwijdert, en dat geldt ook voor de kopieën van Back-up (`Backups`, en de plekken die je hebt gekozen): verwijder ze zelf als je ze kwijt wilt.

**Vanuit de app:** Instellingen → **Gevaarlijke zone** (donkerrood, ingeklapt tot je het opent). Druk 3 keer op een knop, dan vraagt de app het nog een keer en toont precies wat er gaat en wat er blijft; er gebeurt niets tenzij je Ja zegt.

- **Reset the app** leegt de `Settings` map en opent deze opnieuw.
- **Uninstall** verwijdert de `Settings` en `bin` mappen, de snelkoppelingen en bij het opstarten van Windows (Linux: bij inloggen), en vertelt je
  waar de .exe zich bevindt (die wordt ook verwijderd, maar alleen als hij in zijn eigen map zit; anders moet je hem zelf verwijderen). De apps die het
  installeerde blijven. Op Android opent Uninstall het eigen scherm voor het verwijderen van Android.

**Handmatig:**

**Windows:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenHub.exe` waar je het ook hebt geplaatst, dan `C:\Users\<you>\aGolden\aGoldenHub`
en de *Startmenu → aGolden* map als je de instellingen en snelkoppelingen wilt verwijderen. Apps die het installeerde blijven totdat je ze verwijdert
(vanuit de Hub, of door hun map te verwijderen in `C:\Users\<you>\aGolden`, of `%LOCALAPPDATA%\Programs\<App>` voor oudere installaties).
**Update all** werkt aGoldenHub zelf als laatste bij. Instellingen heeft een update-logboek (laatste 500 regels, **Wis het logboek**).

**Linux:** Sluit het (ook vanuit het systeemvak) en verwijder `aGoldenHub.AppImage`, dan `~/aGolden/aGoldenHub`. Apps die het installeerde blijven in
`~/Applications` totdat je ze verwijdert. Als je *Start bij inloggen* hebt ingeschakeld, schakel het dan eerst uit (of verwijder het bestand in
`~/.config/autostart`). Een sleutel die in je systeem keyring is opgeslagen, blijft daar totdat je hem verwijdert met de keyring-app van je desktop.

**Android:** Verwijder het zoals elke app (houd het pictogram ingedrukt → Uninstalleren); de gegevens gaan er mee weg.

## Notes

- Windows 10 / 11 (64-bits), Linux (64-bits) en Android 10 of nieuwer.
- Gebruikssortering is uitgeschakeld totdat je het inschakelt; op Android heb je ook *Gebruikstoegang* nodig.
- Een hobbyproject, aangeboden zoals het is, zonder garantie.
- Een bug gevonden? [Open een issue](../../issues/new/choose) (houd persoonlijke gegevens buiten beschouwing). Een beveiligingsprobleem? Bekijk [SECURITY.md](.github/SECURITY.md). In de app: **Instellingen → Idee voorstellen of bug melden** (opent deze pagina; de app zelf verstuurt niets).

## Wat is er veranderd

Bekijk [CHANGELOG.md](CHANGELOG.md). Bij elke release staat ook een overzicht van de gewijzigde bestanden ten opzichte van de vorige versie, met een link naar de regel-voor-regel vergelijking.

## Licentie

[MIT](LICENSE).

## About

Alle aGolden apps op één plek, voor Windows, Linux en Android: wat is er geïnstalleerd, welke versie, wat is er nieuw, en met één klik te installeren, openen, bijwerken of verwijderen. Geen account, geen tracking.

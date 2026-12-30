<!-- source-sha256: 5b194855e9f6d04d140ea80881d65b3c5ddb5d01d87850e3667da242b1fc9f0b -->
> Diese Seite wurde maschinell übersetzt und kann Fehler enthalten. Maßgeblich ist die englische Seite: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenHub" width="100%"></p>

# aGoldenHub

Alle aGolden Apps an einem Ort, für Windows, Linux und Android: Welche sind auf diesem Gerät installiert, welche Version, die neueste Version und mit einem Klick installieren, öffnen, aktualisieren oder deinstallieren.

Kostenlos und Open Source. Die Downloads werden aus dem Code in diesem Repository von GitHub erstellt, und Sie können das selbst überprüfen (siehe [Checking it yourself](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 Sprachen: Englisch, Französisch, Spanisch, Deutsch, Portugiesisch (Brasilien), Italienisch, Niederländisch, Polnisch, Russisch,
Ukrainisch, Türkisch, Japanisch, Koreanisch, Vereinfachtes Chinesisch und Traditionelles Chinesisch. Alle außer Englisch wurden mit einem lokalen KI-Modell übersetzt und dann überprüft: Einige Zeilen können auf Englisch bleiben oder etwas steif klingen. Korrekturen sind willkommen (öffnen Sie ein Issue).

Die App öffnet sich in der Sprache Ihres Geräts, falls vorhanden, andernfalls auf Englisch. **Einstellungen → Sprache** ändert diese jederzeit: ein einklappbares Menü mit einem Suchfeld, in dem jede Sprache in ihrem eigenen Namen angezeigt wird. Jeder Text befindet sich direkt in der App (`ui/lang/`): Nichts wird online übersetzt und nichts heruntergeladen.

## Besonderer Dank

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): menschliches Gehirn, Tests & Ideen
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): menschliches Gehirn, Tests & Ideen
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): menschliches Gehirn, Tests & Ideen
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): menschliches Gehirn, Tests & Ideen

## Vorschau

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Your apps (one opened on the right)"></a><br><b>Ihre Apps (eine rechts geöffnet)</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Light theme"></a><br><b>Helles Design</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Settings"></a><br><b>Einstellungen</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Auf Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/hub-update-dark.png"><img src="docs/screenshots/hub-update-dark.png" width="420" alt="Check for updates"></a><br><b>Auf Updates prüfen</b></td></tr>
</table>

<sub>Die Screenshots zeigen die App selbst, erstellt aus diesem Code und gestartet mit einer erfundenen Liste von Apps (welche installiert sind, ihre Versionen, was neu ist): Nichts darin stammt von einem echten PC, und die Pfade lauten `C:\Users\You\…`. Das Handybild ist dieselbe Seite in Handygröße, im Android-Look.</sub>

## Erster Start

Wenn Sie die App zum ersten Mal öffnen (und einmal nach einem Update), führt eine kurze **Ersteinrichtung** Sie durch jede Einstellung, jeweils ein paar auf einmal. Nichts ändert sich, es sei denn, Sie ändern es selbst; **Ersteinrichtung überspringen** lässt alles unverändert, und Einstellungen → Ersteinrichtung → **Ersteinrichtung erneut ausführen** zeigt sie erneut an. **Vor dem Beenden fragen** (Einstellungen, deaktiviert) bewirkt, dass das X und Beenden zuerst nachfragen.

## Was es tut

- **Alle aGolden-Apps in einer Liste:** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), [aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public), [aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) und [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), sowie [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app), [aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public), [aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public), [aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public), [aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public), [aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public), [aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) und [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) unter Windows und Linux, mit der installierten und der neuesten Version. Auch [aGoldenNovelMaker](https://github.com/SirGoldenTaco/agoldennovelmaker-public) und [aGoldenCOF](https://github.com/SirGoldenTaco/agoldencof-public) sind dabei, unter Windows.
- **Ein Klick:** Installieren, Öffnen, Aktualisieren, Deinstallieren und ein Link zu jeder App's GitHub-Seite. Unter Windows und Linux öffnen **Ordner öffnen** und **Dateien** auf der Karte einer installierten App den Installationsordner bzw. den Ordner mit den Dateien.
- **Ihre Apps als Kacheln:** ein Suchfeld (Namen und Beschreibungen; **Esc** leert es) und Filter: **Alle Apps**, **Updates**, **Läuft**, **Installiert**, **Nicht installiert**. Ein grüner Punkt markiert eine laufende App, **↑** eine mit Update. Ein Klick auf eine Kachel zeigt die Details und Buttons dieser App (auf einem Computer rechts; **✕** oder **Esc** schließt sie); ein Doppelklick öffnet eine installierte App.
- **Erster Start:** bis aGoldenHub GitHub einmal abgefragt hat, wird eine Zeile angezeigt: *Auf Updates prüfen, um zu sehen, was Sie installieren können* (Android: *Nach unten ziehen…*). Nichts wird von selbst abgefragt.
- **Die Reihenfolge der Kacheln:** zuerst aGoldenHub, dann die aktuell laufenden Apps, dann Ihre anderen installierten Apps (die zuletzt verwendete zuerst), dann die nicht installierten Apps und zuletzt die, die auf diesem Gerät nicht installiert werden können. „Zuletzt verwendet“ ist nur das, was dieser Computer bereits anzeigt: das Datum, an dem jede App zuletzt ihren Fensterstand gespeichert hat (ihre eigene `window.json` / `tray.json`, nur gelesen), die Apps, die seit dem Start von aGoldenHub geöffnet wurden (im Speicher gespeichert, nicht gespeichert) und, nur bei aktiviertem *Meine Apps nach Nutzung sortieren*, die Apps, die zuvor von hier geöffnet wurden und die App, deren Fenster zuletzt im Vordergrund war.
- **Sortieren (Windows und Linux):** Das Menü **Sortieren** neben der Suche ordnet die Kacheln in **Übliche Reihenfolge** (oben), **A–Z**, **Zuletzt genutzt** oder **Meistgenutzt** (Meistgenutzt zählt nur mit *Meine Apps nach Nutzung sortieren* an; sonst ist es wie Zuletzt genutzt). aGoldenHub bleibt vorn, und dieses Gerät merkt sich Ihre Wahl.
- **Eine App öffnen:** ihre Kachel oder ihr Button pulsiert golden und zeigt **aGoldenX wird geöffnet!** an, bis sie ausgeführt wird (eine bereits laufende App wird in den Vordergrund gebracht und zeigt **aGoldenX ist geöffnet**). Läuft sie nicht innerhalb von 15 Sekunden oder wird in Windows' Administrator-Abfrage ein Nein gegeben: wird dies angezeigt (*Start fehlgeschlagen*, *In Windows-Abfrage abgebrochen*). Nur dieser PC wird gefragt, welche Programme ausgeführt werden sollen; nichts wird online gesendet.
- **Auf Updates prüfen:** prüft alle Apps gleichzeitig (Windows: der Button oben; Android: nach unten ziehen) und zeigt, was gefunden wurde, mit **Alle aktualisieren** und **Später**. Nichts wird heruntergeladen, bis Sie **Alle aktualisieren** oder das eigene **Aktualisieren** einer App drücken, es sei denn, Sie aktivieren *Installiere sofort, wenn ich auf Updates prüfen drücke* (Einstellungen → Updates, deaktiviert).
- **Der Update-Bildschirm:** während Apps aktualisiert werden, zeigt eine Zeitleiste, was geprüft wurde und jede App beim Herunterladen und Installieren, mit **Nach dieser App stoppen**, **Erneut versuchen** bei einer App, die nicht aktualisiert wurde, und **Zurück zu den Apps**. *Update-Bildschirm automatisch schließen* (Einstellungen → Updates, deaktiviert) schließt ihn nach den eingestellten Sekunden, nur wenn alles erfolgreich war.
- **Eine App, die sich nicht schließen lässt** (eine als Administrator ausgeführt wird oder sich selbst neu startet) kann trotzdem aktualisiert, deinstalliert, gestoppt oder zwangsweise geschlossen werden: das Hub fordert sie zuerst über eine kleine Notizdatei (`quit.txt`) in ihrem eigenen `Settings`-Ordner auf, sie zu beenden, beendet sie dann und fragt nur, wenn das fehlschlägt, Windows nach Administratorrechten, um sie zu beenden (eine Windows-Abfrage; **Nein** lässt sie laufen). Eine App, die vor ihrem Update geöffnet war, wird danach wieder geöffnet.
- **Jeder Download wird geprüft:** sein SHA-256 muss mit dem übereinstimmen, den GitHub für diese Version auflistet, andernfalls wird er nicht installiert.
- **Wo Apps hingelangen (Windows):** **Installieren** fragt zuerst nach dem Ort (Windows; unter Linux gehen Apps nach `~/Applications`, jede behält ihre Einstellungen und Dateien in `~/aGolden/<app>`): standardmäßig der eigene Ordner Ihres Windows-Kontos, `C:\Users\<you>\aGolden\<app>` (die .exe-Datei dort, ihre `Settings` und `Files` daneben) oder **Anderen Ordner auswählen…**, mit einem deaktivierten Kästchen *Verknüpfung auf meinem Desktop erstellen* (Ihre letzte Auswahl wird gespeichert). Nur Ihr Konto kann `C:\Users\<you>\aGolden` öffnen (wie den Rest Ihres Benutzerordners), sodass jedes Konto auf einem gemeinsam genutzten PC ein eigenes hat. **Einstellungen → Installiere neue Apps in** wählt den Standardordner aus. Ein Ordner, den Sie auswählen, behält seine eigenen Berechtigungen: ein Ordner, der direkt auf einem Laufwerk erstellt wird (`C:\`, `D:\`), kann von jedem Konto auf dem PC geöffnet werden, sodass aGoldenHub ihn, wenn er ihn neu und leer findet, nur für Ihr Konto öffnet (mit Windows' eigenem `icacls.exe`). Ein vorhandener Ordner, den Sie auswählen, der für andere Konten geöffnet ist, lässt Ihre Apps und ihre Dateien auch für sie zugänglich. Apps, die bereits an anderer Stelle installiert sind (z. B. `%LOCALAPPDATA%\Programs` von früheren Versionen), bleiben dort und werden dort aktualisiert.
- **In den eigenen Ordner verschieben:** eine App, deren .exe sich woanders befindet, zeigt **In den eigenen Ordner verschieben** an: nur wenn Sie darauf drücken (und in einem Pop-up mit **Von** und **Nach** Ja sagen), wird ihre .exe nach `C:\Users\<you>\aGolden\<app>` verschoben, ihre Verknüpfungen und „mit Windows starten“ folgen, und ihr alter Ordner wird gelöscht, wenn er leer ist. aGoldenHub kann dasselbe für sich selbst tun (startet dann aus dem neuen Ordner neu). Keine .exe wird ohne dieses Ja verschoben.
- **Kein Befehlsfenster für andere Apps:** beim Installieren oder Aktualisieren einer anderen App kopiert aGoldenHub die neue .exe selbst (nichts anderes wird gestartet). Nur bei der Aktualisierung von aGoldenHub selbst wird ein kleines Befehlsfenster für einige Sekunden angezeigt (Windows' eigenes Befehlsfenster legt die neue aGoldenHub.exe ab, nachdem es geschlossen wurde, und öffnet sie dann wieder); sein Pop-up sagt dies zuerst.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)** ist eine .exe-Datei unter Windows, wie die anderen.
- **Unter Linux:** Apps gehen nach `~/Applications` (Ihr eigener Ordner, keine Administratorrechte). Optional (deaktiviert): *Apps zum App-Menü hinzufügen* (eine kleine `.desktop`-Datei pro App in `~/.local/share/applications`).
- **Update-Benachrichtigungen (optional):** deaktiviert, bis Sie *Mich über Updates informieren* aktivieren; mehrmals täglich geprüft, unter Windows vom Tray aus.
- **Internet startet deaktiviert.** Einstellungen → KI/Internet → **Internet** ist beim ersten Öffnen des Hubs deaktiviert: Es zeigt, was auf diesem Gerät installiert ist, und Prüfen, Installieren und Aktualisieren melden *Internet ist in dieser App deaktiviert*, bis Sie es aktivieren. Beim erneuten Deaktivieren wird zuerst alles aufgelistet, was dadurch gestoppt wird. Nicht davon gestoppt: *Mich über Updates informieren* (Einstellungen → Allgemein, eigener Schalter, deaktiviert). Auf Android stoppt „Internet aus“ auch das.
- **✨ Was ist neu (optional):** was sich in einem Update geändert hat, in einfachen Worten, von der KI Ihrer Wahl. Es bleibt zum Nachlesen erhalten: auf der Kachel der App und unter Einstellungen → Updates (die letzten 5 für den Hub, die letzten 3 für jede andere App). *Neuigkeiten nach einem Update von selbst lesen* (Einstellungen → Allgemein, aus): ohne Tastendruck, einmal nach jedem Update.
- **KI startet bei Aus.** Einstellungen → KI/Internet → **Wer antwortet ✨** startet bei **Aus**: Jeder ✨-Button ist ausgeblendet und nichts wird jemals an eine KI gesendet. Die Auswahl: **Claude** (Ihr eigener Claude API-Schlüssel), **OpenRouter** (Ihr eigener OpenRouter-Schlüssel; kostenlose oder kostenpflichtige Modelle), **Anderer Dienst** (eine beliebige OpenAI-kompatible Adresse und ein Schlüssel, die Sie eingeben) und **Auf diesem PC (Ollama)** (ein Modell auf diesem Computer: nichts verlässt ihn). Bei deaktiviertem Internet kann nur Ollama antworten.
- **Backup (optional, deaktiviert):** das Speichern-Symbol neben den Einstellungen. Eine Kopie der Einstellungen des Hubs (seine Einstellungsdateien und die eigenen Einstellungen der Seite; Ihre Schlüssel nur in einer mit Passwort gesperrten Kopie) geht an die Orte, die Sie auswählen: **einen Ordner** (OneDrive-, Google Drive- oder Dropbox-Ordner funktionieren auch), **einen USB-Stick** (kopiert, wenn er eingesteckt wird) oder **WebDAV / Nextcloud** (eine Adresse, die Sie eingeben; nur solange Internet aktiviert ist). **Bei jeder Änderung**, **Einmal täglich** oder **Nur wenn ich drücke**; die letzten 10 Kopien werden an jedem Ort aufbewahrt, und jede Kopie wird außerdem in `C:\Users\<you>\aGolden\aGoldenHub\Backups` aufbewahrt. **Mit Passwort sperren**: Die Kopie wird verschlüsselt (AES-256-GCM, mit einem Schlüssel, der per scrypt aus Ihrem Passwort erzeugt wird); das Passwort kann nicht wiederhergestellt werden. **Vergleichen** zeigt, was eine Kopie ändern würde, und **Zurückholen** stellt sie wieder her (vorher wird eine Kopie des aktuellen Zustands erstellt). Jede Kopie benennt das Gerät mit einer erfundenen Bezeichnung (wie *PC 4F2A*), nie mit dem Namen Ihres PCs. Unter Android steht es in den Einstellungen: eine Kopie in der App selbst, in **einem Ordner** deiner Wahl (auch SD-Karte oder USB-Stick) oder auf **WebDAV / Nextcloud**.
- **Touchscreens:** nach links oder rechts wischen, um den Tab zu wechseln.
- **Meine Apps nach Nutzung sortieren (optional, deaktiviert):** notiert, welche App gerade im Vordergrund ist, während aGoldenHub läuft, und welche Apps Sie von hier aus öffnen, nur auf diesem PC, um die am häufigsten verwendeten Apps zuerst anzuzeigen (siehe *Was es berührt*). **Deaktiviert: nichts wird notiert**, und was zuvor notiert wurde, wird vergessen; die Liste bleibt alphabetisch und die Kacheln oben funktionieren wie oben beschrieben.
- **Als Administrator ausführen (optional, Windows, deaktiviert, pro App):** nur bei den Apps, die davon profitieren; die anderen zeigen stattdessen **Als Administrator bringt nichts!** an. Das Aktivieren öffnet zuerst ein Pop-up von aGoldenHub: **Als Administrator kann <App> auch:** mit der Liste dieser App, dann was es bedeutet (voller Zugriff auf den PC, Windows fragt jedes Mal). Nur **Aktivieren** aktiviert es (**Abbrechen**, **✕** und **Esc** lassen es deaktiviert). Dann öffnet aGoldenHub diese App über seinen eigenen Helfer mit Windows' *Als Administrator ausführen*-Abfrage, jedes Mal; **Nein** lässt sie geschlossen. Nur beim Öffnen von aGoldenHub. Das Deinstallieren einer App löscht es, und eine neue Installation startet ohne es. Nur für eine App aktivieren, die es wirklich benötigt. In der Kachelansicht zeigt eine App, die als Administrator geöffnet werden soll, ein goldenes **Admin**-Symbol; eine installierte App, die es könnte, aber nicht aktiviert ist, zeigt dasselbe Symbol in Grau.

  | App | Als Administrator kann es zusätzlich |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | Schnelles Lesen von Laufwerken (die Dateitabelle eines gesamten NTFS-Laufwerks für Space und Find); Bereinigung temporärer Windows-Dateien, Windows Update-Downloads, des Delivery Optimization-Cache, des vollständigen Speicherabbilds, NVIDIA-Treiberinstallationsreste und alter Windows-Einrichtungsprotokolle; Lesen von Ordnern, die nur Administratoren öffnen können |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | Aktivieren oder Deaktivieren von Crash-Dumps für ein Spiel, Überprüfung der Laufwerksintegrität und Behebung von Netzwerkadapterproblemen, ohne dass Windows jedes Mal nachfragt |
| Jede andere App | Keine Vorteile durch Administratorrechte! |

- **Root auf Android (optional, deaktiviert):** *Ohne Nachfrage installieren* installiert ohne die Android-Abfrage; *Meine Apps automatisch aktualisieren* hält Ihre Apps im Hintergrund auf dem neuesten Stand. Abgesehen von *Sofort installieren* (für von Ihnen gestartete Prüfungen) ist dies die einzige Möglichkeit, wie Updates jemals selbstständig installiert werden.
- **Startmenü-Verknüpfungen (optional, deaktiviert, Windows):** *Startmenü-Verknüpfung bei der Installation einer App hinzufügen*. Deaktiviert: Öffnen Sie Ihre Apps über die Hub-Oberfläche mit **Öffnen**.
- **Saubere Deinstallation:** entfernt die .exe-Datei der App, ihre `Settings` und Hilfsprogramme (`bin`), ihre Startmenü- und Desktop-Verknüpfungen sowie ihren Eintrag für den automatischen Start mit Windows. Ihre gespeicherten **Dateien** bleiben erhalten, es sei denn, Sie aktivieren *Auch meine gespeicherten Dateien löschen (N Dateien, X MB)* (standardmäßig deaktiviert, wird nur angezeigt, wenn gespeicherte Dateien vorhanden sind); Dateien, die es in einem von Ihnen ausgewählten Ordner gespeichert hat, bleiben immer erhalten. ⚠️ Eine Deinstallation kann nicht rückgängig gemacht werden: Sie löscht, was die App in ihren Einstellungen speichert, zum Beispiel Entwürfe und Meine Memes von [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), Timer und Alarme von [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public) oder gespeicherte Scans von [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public).
- **Ihr Erscheinungsbild:** Helle, dunkle und AMOLED-Designs, Textgröße; Minimieren/Schließen in die Systemablage und *Mit Windows starten* (Linux: *Beim Anmelden starten*), alles deaktivieren. Unter Linux wird Unterstützung für AppIndicator-Symbole in der Systemablage benötigt (unter GNOME eine Erweiterung).
- **Einstellungen → Protokolle (Windows und Linux):** Der Hub führt nur auf diesem Computer eine kurze Liste seiner eigenen Fehler, um zu finden, was schiefging: `logs\errors.txt` in seinem Ordner `Settings`, höchstens 512 KB, plus eine ältere Datei. Nichts wird gesendet. **Meine Protokolle exportieren…** speichert eine Kopie, aus der persönliche Angaben vorher entfernt werden (Ihr Benutzername, der Name dieses Computers, Ihr Benutzerordner, E-Mail- und Internetadressen, Schlüssel), und zeigt sie vor dem Speichern. **Protokolle löschen** leert sie, ebenso das Zurücksetzen.
- **Einstellungen → Wo die App liegt (Windows und Linux):** wo die `.exe` (AppImage) von aGoldenHub selbst liegt. **Zeigen** öffnet ihren Ordner; **Verschieben…** kopiert sie in einen Ordner Ihrer Wahl und startet nach Ihrer Zustimmung von dort neu. *Mit Windows starten* und Ihre Verknüpfungen auf dem Desktop, im Startmenü und in der Taskleiste ziehen mit, und die alte Datei wird gelöscht, sobald die neue Kopie läuft. Die Einstellungen bleiben, wo sie sind.

**Alles startet deaktiviert.** Jeder Schalter in den Einstellungen ist beim ersten Öffnen deaktiviert (auch Internet, und KI steht auf Aus), und die App geht erst online, wenn Sie Internet aktivieren und etwas anklicken. Das Design orientiert sich an den Helligkeits-/Dunkelmodus Ihres Geräts, bis Sie eines auswählen.

## Herunterladen und ausführen

### Windows 10 / 11 (64-bit)
1. Lade **`aGoldenHub.exe`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) herunter.
2. Führe sie aus. Es ist keine Installation erforderlich.
3. Die Datei ist nicht code-signiert (das kostet jedes Jahr Geld), daher kann Windows *"Windows hat Ihren PC geschützt"* anzeigen: klicke **Weitere Informationen → Trotzdem ausführen**. Um sicherzustellen, dass die Datei wirklich aus diesem Code erstellt wurde, sieh dir [die manuelle Überprüfung](#checking-it-yourself) an.

### Linux (64-bit)
1. Lade **`aGoldenHub.AppImage`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) herunter.
2. Mache es ausführbar: Rechtsklick → Eigenschaften → *Datei als Programm ausführbar erlauben*, oder `chmod +x aGoldenHub.AppImage`.
3. Öffne es. Es muss nichts installiert werden, keine Administratorrechte erforderlich. Bewahre es überall auf, zum Beispiel in `~/Applications` zusammen mit den installierten Apps. Wenn es sich nicht öffnet, starte es über ein Terminal, um die Ursache zu sehen; einige Systeme benötigen FUSE 2 für AppImages (Ubuntu 24.04 oder neuer: `sudo apt install libfuse2t64`).

### Android 10 oder neuer
1. Lade **`aGoldenHub.apk`** von der [neuesten Version](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) auf dein Handy herunter.
2. Öffne sie und erlaube deinem Browser, Apps zu installieren, wenn Android dich dazu auffordert.
3. Installiere. Updates kommen ausschließlich von diesem Repository.

Die .exe- und die AppImage-Dateien können von jedem Ordner aus ausgeführt werden und du kannst sie jederzeit verschieben: Die App speichert ihre Daten in
einem eigenen Ordner (siehe [Wo es Dinge speichert](#where-it-keeps-things)), niemals neben der ausführbaren Datei.

## Wo es Dinge speichert

- **Windows:** alles, was die App speichert, befindet sich in einem Ordner Ihres Windows-Kontos, `C:\Users\<you>\aGolden\aGoldenHub`:
  `Settings` (dessen Liste, Einstellungen, Update-Protokoll, was GitHub für jede App zuletzt geantwortet hat (neueste Version, Download-Links), wann das stündliche GitHub-Limit erreicht wurde, die Apps, die Sie auf *Als Administrator ausführen* gesetzt haben, Ihre Installationsordner- und Desktop-Shortcut-Auswahl, Ihre Schlüssel, falls Sie welche hinzufügen, und Nutzungsdaten nur bei aktivierter Nutzungssortierung), `Backups` (nur wenn Sie Backup verwenden) und, falls die App ein Hilfsprogramm benötigt, `bin` (vor jedem Start anhand seines
  SHA-256 geprüft; nichts wird aus einem temporären Ordner ausgeführt). Nur Ihr Konto kann darauf zugreifen, sodass jedes Konto
  auf einem gemeinsam genutzten PC seine eigenen Daten hat.
- **Linux:** das Gleiche, in `~/aGolden/aGoldenHub`.
- **Android:** Einstellungen und Schlüssel bleiben innerhalb der App.
- **Die .exe (oder AppImage) kann in jedem Ordner liegen** und Sie können sie jederzeit verschieben: nichts hängt von ihrem Speicherort ab. Sie bewegt sich niemals
  von selbst.
- **Von einer früheren Version migriert:** Die Einstellungen werden einmal von `%APPDATA%\aGoldenHub` (Linux `~/.config/aGoldenHub`) hierher verschoben;
  der alte Ordner wird erst nach erfolgreicher Kopie entfernt. Ein Ordner mit Dateien, der von einer früheren Version verwendet wurde und noch Dateien enthält, wird weiterhin verwendet (nichts bewegt sich von selbst).
- **Schlüssel und Passwörter (Ihre KI-Schlüssel sowie die WebDAV- und Backup-Passwörter) werden verschlüsselt gespeichert:** Unter Windows mit dem eigenen Schutz von Windows für Ihr Konto (DPAPI), unter Linux im
  System-Schlüsselbund (ohne Schlüsselbund: nur während der Ausführung der App, sodass Sie ihn beim nächsten Mal erneut eingeben müssen), unter Android im Android Keystore.
  Ein Schlüssel, der in einer früheren Version im Klartext gespeichert wurde, wird beim ersten Lesen verschlüsselt.

## Was auf Ihrem PC betroffen ist

### Windows
| | |
|---|---|
| **Liest** | Nur wenn *Sortiere meine Apps nach Nutzung* aktiviert ist: der Name des Programms davor, alle 30 s (nur die Zeit in aGolden Apps wird gezählt). Die Liste der laufenden Programme (um anzuzeigen, welche aGolden Apps geöffnet sind). Desktop, Downloads und Dokumente, eine Ordner-Ebene tief, nur nach den `.exe`-Namen der aGolden Apps suchend. Die in diesen `.exe`-Dateien gestempelte Version. Das Datum (nur das Datum) von jeder aGolden App's eigener `window.json` / `tray.json`, für die Reihenfolge der Kacheln. |
| **Schreibt** | Eine kleine Notizdatei in einem aGolden App's eigenem `Settings`-Ordner, nur wenn Sie mit dieser App interagieren: `quit.txt` (fordert sie auf, zu beenden, für ein Update, Deinstallation, Stopp oder Erzwingen des Schließens) oder `raise.txt` (fordert eine bereits geöffnete App auf, in den Vordergrund zu kommen). Die App löscht die Notiz, wenn sie sie liest; der Hub löscht eine, die nicht berücksichtigt wurde. `C:\Users\<you>\aGolden\aGoldenHub\Settings` (seine Liste, Einstellungen, die Apps, die Sie auf *Als Administrator ausführen* gesetzt haben, Ihre Schlüssel, falls Sie welche hinzufügen, verschlüsselt und, **nur bei aktivierter Nutzungssortierung**, welche Apps Sie von hier aus geöffnet haben und Minuten pro Tag in jeder aGolden App für 60 Tage; bei Deaktivierung wird keine Nutzung gespeichert und was eine frühere Version gespeichert hat, wird gelöscht). Apps, die es installiert, werden in `C:\Users\<you>\aGolden\<App>` (oder dem Ordner in *Neue Apps installieren in*) abgelegt; Verknüpfungen in *Startmenü → aGolden* nur, wenn Sie dies aktivieren. Nur bei aktiviertem Backup: seine Kopien in `C:\Users\<you>\aGolden\aGoldenHub\Backups` und in dem Ordner oder auf dem USB-Stick, den Sie auswählen. Seine kurze Fehlerliste (Einstellungen → Protokolle) in `Settings\logs`, nur auf diesem PC, nie gesendet. |
| **Änderungen an Windows** | Nur wenn Sie *Mit Windows starten* aktivieren: ein Eintrag in der Startliste Ihres Benutzers. Das Deinstallieren einer App entfernt den eigenen Starteintrag und die Verknüpfung dieser App. Nur wenn Sie einen neuen, leeren Ordner direkt auf einem Laufwerk in *Neue Apps installieren in* auswählen: dessen Berechtigungen werden nur für Ihr Konto festgelegt (`icacls.exe`). Nur wenn Sie *Wo die App liegt → Verschieben…* drücken und zustimmen: Die `.exe` von aGoldenHub wird in den gewählten Ordner kopiert, ihr Autostart-Eintrag und Ihre Verknüpfungen dazu (Desktop, Startmenü, Taskleiste) zeigen auf die neue Kopie, und die alte Datei wird gelöscht. |
| **Startmenü-Eintrag** | Windows bekommt einen für die App, wenn sie zum ersten Mal eine Meldung zeigt. Bei jedem Start prüft die App, ob dieser Eintrag (und eine an die Taskleiste angeheftete Kopie) die `.exe` öffnet, die Sie behalten, damit Symbol und Eintrag auch nach einem Update funktionieren. Sonst wird im Startmenü nichts angefasst. |
| **Programme, die es startet** | Die Apps, die Sie öffnen. Sein eigener Helfer `aghelper.exe` (listet laufende Programme auf, schließt eine App und, nur wenn *Als Administrator ausführen* für diese App aktiviert ist, öffnet sie über die Windows-Eingabeaufforderung *Als Administrator ausführen*). `icacls.exe` (nur für einen neuen Ordner auf einem Laufwerk, wie oben). Windows' eigenes `taskkill.exe` über PowerShell's *Als Administrator ausführen*, nur wenn eine App, die Sie aktualisieren, deinstallieren, stoppen oder zwangsweise schließen, nicht auf andere Weise geschlossen werden konnte (siehe unten). |
| **Administratorrechte** | aGoldenHub selbst wird niemals als Administrator ausgeführt. Die Windows-Eingabeaufforderung erscheint nur in zwei Fällen: *Als Administrator ausführen* (deaktiviert, pro App) öffnet diese eine App jedes Mal darüber; und wenn eine App, die Sie aktualisieren, deinstallieren, stoppen oder zwangsweise schließen, nicht durch ihre Notiz oder durch das Beenden geschlossen werden konnte, fragt der Hub einmal, ob sie beendet werden soll (**Nein** lässt sie laufen und sagt dies). |

### Linux
| | |
|---|---|
| **Liest** | Nur wenn *Sortiere meine Apps nach Nutzung* aktiviert ist: den Namen des Programms davor, alle 30 Sekunden. Die Liste der laufenden Programme (um anzuzeigen, welche aGolden Apps geöffnet sind). `~/Applications`, Desktop, Downloads und Dokumente, jeweils eine Ebene tief, nur nach den `.AppImage`-Dateinamen der aGolden Apps suchend. |
| **Schreibt** | `~/aGolden/aGoldenHub/Settings` (ihre Liste, Einstellungen, Ihre Schlüssel, falls Sie welche hinzufügen, verschlüsselt, und, nur bei aktivierter Nutzungssortierung, Minuten pro Tag in jeder aGolden App für 60 Tage). Apps, die es installiert, werden in `~/Applications` gespeichert; App-Menüeinträge in `~/.local/share/applications` nur, wenn Sie dies aktivieren. Nur bei aktiviertem Backup: seine Kopien in `~/aGolden/aGoldenHub/Backups` und in dem Ordner oder auf dem USB-Stick, den Sie auswählen. Seine kurze Fehlerliste (Einstellungen → Protokolle) in `Settings/logs`, nur auf diesem PC, nie gesendet. |
| **Änderungen an Ihrem System** | Nur wenn Sie *Beim Anmelden starten* aktivieren: eine Datei in `~/.config/autostart`, die beim Deaktivieren entfernt wird. Nur wenn Sie *Wo die App liegt → Verschieben…* drücken und zustimmen: Das AppImage wird in den gewählten Ordner kopiert, seine Autostart-Datei zeigt auf die neue Kopie, und die alte Datei wird gelöscht. |
| **Administratorrechte** | Werden niemals angefordert. |

### Android
| | |
|---|---|
| **Liest** | Welche aGolden Apps installiert sind. Wie lange jede App genutzt wurde, nur wenn du *Nutzungszugriff* in den Android-Einstellungen gewährst. |
| **Schreibt** | Eigene private Speicherung und die heruntergeladene `.apk`-Datei während der Installation. Nur bei eingeschaltetem Backup: Kopien seiner Einstellungen in dem Ordner, den du wählst. |
| **Berechtigungen** | Internet; Apps installieren und deinstallieren (Android fragt jedes Mal); Benachrichtigungen (nur wenn du *Mich über Updates informieren* aktivierst); beim Start ausführen und Hintergrundjobs (nur für Benachrichtigungen oder Root *Automatisch aktualisieren*); Nutzungszugriff (nur wenn du ihn gewährst). Es kann nur die 4 öffentlichen aGolden Apps sehen. |
| **Root (optional)** | Nur wenn du es in deinem Root-Manager erlaubst: Installiert Updates mit `pm install`, sodass Android nicht jedes Mal fragt. |

## Was es über das Internet sendet

**Von selbst:** nichts. **Internet** (Einstellungen → KI/Internet) startet deaktiviert: Bis Sie es aktivieren, passiert nichts von dem Folgenden, außer *Mich über Updates informieren*, wenn Sie das aktivieren (eigener Schalter). Bei aktiviertem Internet prüft es nur, wenn Sie *Nach Updates suchen* (Windows und Linux) oder herunterziehen (Android) drücken, oder ein paar Mal am Tag, wenn Sie *Mich über Updates informieren* aktivieren. Nichts wird von selbst installiert, außer: direkt nach einer von Ihnen gestarteten Prüfung, wenn *Sofort installieren, wenn ich nach Updates suche* aktiviert ist; und auf Android mit Root und *Apps automatisch aktualisieren* aktiviert. Auf Android wartet auch *Mich über Updates informieren* auf Internet. Neuigkeiten werden nur dann von selbst gelesen, wenn Sie *Neuigkeiten nach einem Update von selbst lesen* einschalten.

- **Unter Windows** ist die integrierte Rechtschreibprüfung deaktiviert, sodass beim Öffnen der App kein Rechtschreibwörterbuch heruntergeladen wird.

Alles andere geschieht nur, wenn Sie die Funktion verwenden:

- **Update-Prüfungen:** Unter Windows und Linux liest es die neueste Version jeder App von der Release-Seite dieser App auf `github.com` (der Adresse für die "neueste Version") und fragt `api.github.com` nur für eine App, deren Version sich geändert hat, nach dem Dateilink, der Größe und dem SHA-256. Unter Android fragt es bei jedem Mal `api.github.com`. Die Apps sind die öffentlichen aGolden-Repos (die `agolden…-public`-Repos und `agoldendiagnose-app` unter Windows). Kein Konto, kein Token. GitHub begrenzt Anfragen, die ohne Konto gestellt werden (60 pro Stunde pro Netzwerkadresse); wenn dieses Limit erreicht ist, teilt der Hub dies mit, zusammen mit der Zeit für den nächsten Versuch.
- **Installieren / Aktualisieren / Alle aktualisieren:** Lädt die `.exe`, `.AppImage` oder `.apk` dieser App von ihrem GitHub-Release herunter (der eigene Download-Link des Releases auf `github.com` oder der von `api.github.com` bereitgestellte; GitHub sendet die Datei dann von seinem Datei-Host, einer Adresse von `githubusercontent.com`), nur wenn Sie darauf drücken (oder direkt nach einer von Ihnen gestarteten Prüfung, wenn *Sofort installieren* aktiviert ist). Sein SHA-256 wird vor der Verwendung mit dem von GitHub verglichen.
- **✨ Was ist neu (optional, KI startet bei Aus):** Ruft die Liste der Änderungen (Commit-Nachrichten) zwischen Ihrer Version und der neuesten von GitHub ab und sendet sie an die von Ihnen gewählte KI: `api.anthropic.com` (Claude, Ihr Schlüssel), `openrouter.ai` (OpenRouter, Ihr Schlüssel), die von Ihnen eingegebene Adresse (Anderer Dienst, Ihr Schlüssel) oder `127.0.0.1:11434` (Ollama auf diesem Computer: nichts verlässt ihn). Ist *Neuigkeiten nach einem Update von selbst lesen* eingeschaltet (anfangs aus), geschieht das auch einmal nach jedem Update, ohne Tastendruck; steht die KI auf Aus, wird nur GitHub gefragt und die Notizen werden unverändert angezeigt.
- **KI einrichten:** Die Liste der Modelle kommt von `openrouter.ai`, von der von Ihnen eingegebenen Adresse (ihr `/models`) oder von Ollama auf diesem Computer; **Verbindung testen** sendet eine kurze Frage an den gewählten Dienst.
- **Backup auf WebDAV / Nextcloud (optional, deaktiviert):** Jede Kopie geht mit Ihrem Benutzernamen und Passwort an die von Ihnen eingegebene Adresse, nur solange Internet aktiviert ist.

- **Die aGoldenHub-Karte und -Leiste** (Einstellungen → aGoldenHub): Die Karte zeigt eine der anderen öffentlichen aGolden-Apps mit einem Link zu
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Zeigen Sie die aGoldenHub-Leiste am unteren Rand der App an** (standardmäßig deaktiviert) fügt eine Leiste hinzu, die durch diese Apps führt. Beides sind
  einfache Links: Nichts wird geladen oder gesendet, bis Sie auf einen klicken.

Dies ist die vollständige Liste der Adressen im Code. Es gibt kein Konto, keine Werbung, keine Analyse und keinen Log-Server. Ein Schlüssel, den Sie hinzufügen, verbleibt (verschlüsselt) auf Ihrem Gerät und wird nur an den Dienst gesendet, für den er bestimmt ist; was dieser Dienst berechnet, läuft über Ihr eigenes Konto dort.

## Pop-ups und Befehlsfenster

Jede Frage und Nachricht erscheint in einem eigenen Pop-up-Fenster im Look der App. Ein Befehlsfenster wird nur in zwei Fällen angezeigt, und ein Pop-up-Fenster innerhalb der App informiert Sie vorher darüber, was passiert: während einer Aktualisierung (**Update auf v…**, **Erzwinge Update** oder **Sofort aktualisieren, wenn ich auf Nach Updates suchen drücke**): die eigene Eingabeaufforderung von Windows wartet, bis die App geschlossen ist, ersetzt die alte .exe-Datei durch die neue, öffnet die App erneut und schließt sich dann. Und für **App zurücksetzen** / **Deinstallieren** im Gefahrenbereich (es führt den Vorgang aus, sobald die App geschlossen wurde).

**Erzwungenes Schließen** (angeboten, wenn Sie eine zweite Kopie öffnen, während eine bereits geöffnet ist): Wenn die geöffnete Kopie als Administrator ausgeführt wird und Windows das Schließen verweigert, wird dies in einem Pop-up-Fenster angezeigt und Sie werden zuerst gefragt. Nur nach Bestätigung mit **Ja** startet die App einmalig Windows PowerShell ohne Fenster, um Windows nach Administratorrechten zu fragen (Windows zeigt eine eigene Abfrage an) und schließt diese Kopie; nichts anderes wird ausgeführt. **Nein** lässt alles unverändert.

Die Frage **Beenden…?** (angezeigt, wenn **Vor dem Beenden fragen** aktiviert ist) hat eine Kontrollkästke **Nicht erneut fragen**: Wenn Sie diese aktivieren und auf **Beenden** drücken, wird **Vor dem Beenden fragen** deaktiviert, und die Einstellungen können sie wieder aktivieren. Kein anderes Pop-up-Fenster verfügt über eine solche Kontrollkästke; der Gefahrenbereich und alles, was Dateien verschiebt oder löscht, fragt jedes Mal.

## Selbst überprüfen

- **Der Code:** Alles, was die App ausführt, befindet sich in diesem Repository (`desktop/` und `ui/` für Windows und Linux, `android/` für Android).
- **Von GitHub erstellt:** Jede Veröffentlichung wird von GitHub Actions aus diesem Code ([`.github/workflows/build.yml`](.github/workflows/build.yml)) auf den eigenen Maschinen von GitHub erstellt; nichts wird manuell hochgeladen. Jede Veröffentlichung nennt den Commit und verlinkt zum genauen Build.
- **Signierte Bestätigungen:** GitHub signiert einen Datensatz, der angibt, welche Build welche Datei erstellt hat. Mit der [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 und VirusTotal:** Bei jeder Veröffentlichung werden die SHA-256-Werte jeder Datei aufgelistet und Links zu den VirusTotal-Scans bereitgestellt (ca. 70 Antiviren-Engines).
- **Antivirus-Warnungen:** Einige Antiviren-Engines können die Windows `.exe` kennzeichnen, da sie andere Apps herunterlädt und sich selbst aktualisiert. Die Build-Bestätigung und der SHA-256-Wert oben zeigen, dass es sich genau um die Datei handelt, die GitHub aus diesem Code erstellt hat. Der Fehlalarm wurde gemeldet.
- **Kein Log-Server:** Die App hat keine Adresse, an die Protokolle oder Berichte gesendet werden können.
- **Der Android-Signierschlüssel** gehört ausschließlich den öffentlichen aGolden-Editionen; sein Zertifikat nennt keine Person (`CN=aGolden public edition`).
- **Selbst erstellen:** Forken Sie das Repository und führen Sie den Workflow *Build apps* aus oder auf Ihrem PC:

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

> ⚠️ **Setze die App zurück** und **Deinstallieren** lassen sich nicht rückgängig machen: Sie löschen, wo sie Ihre Apps gefunden hat, ihr Update-Protokoll, ihre Einstellungen und Ihre Schlüssel. Apps, die sie installiert hat, bleiben bestehen, bis Sie sie deinstallieren, ebenso die Kopien von Backup (`Backups` und die von Ihnen gewählten Orte): Löschen Sie sie selbst, wenn Sie sie loswerden möchten.

**Von der App aus:** Einstellungen → **Gefahrenzone** (dunkelrot, zusammengeklappt, bis Sie sie öffnen). Drücken Sie dreimal auf eine Schaltfläche, dann fragt die App noch einmal nach und zeigt genau, was gelöscht und was beibehalten wird; nichts passiert, es sei denn, Sie sagen Ja.

- **Setze die App zurück** leert ihren `Settings`-Ordner und öffnet ihn erneut.
- **Deinstallieren** entfernt ihre `Settings`- und `bin`-Ordner, ihre Verknüpfungen und beim Start von Windows (Linux: bei der Anmeldung), und zeigt Ihnen dann,
  wo sich die .exe befindet (sie wird ebenfalls gelöscht, nur wenn sie sich in ihrem eigenen Ordner befindet; andernfalls löschen Sie sie selbst). Die Apps, die sie
  installiert hat, bleiben bestehen. Auf Android öffnet Deinstallieren den eigenen Deinstallationsbildschirm von Android.

**Manuell:**

**Windows:** Schließen Sie sie (auch aus dem Tray) und löschen Sie `aGoldenHub.exe` dort, wo Sie sie abgelegt haben, dann `C:\Users\<you>\aGolden\aGoldenHub`
und den *Startmenü → aGolden*-Ordner, wenn Sie ihre Einstellungen und Verknüpfungen entfernen möchten. Apps, die sie installiert hat, bleiben bestehen, bis Sie sie deinstallieren
(über das Hub, oder durch Löschen ihres Ordners in `C:\Users\<you>\aGolden`, oder `%LOCALAPPDATA%\Programs\<App>` für ältere Installationen).
**Update all** aktualisiert aGoldenHub selbst zuletzt. Einstellungen verfügt über ein Update-Protokoll (letzte 500 Zeilen, **Protokoll löschen**).

**Linux:** Schließen Sie sie (auch aus dem Tray) und löschen Sie `aGoldenHub.AppImage`, dann `~/aGolden/aGoldenHub`. Apps, die sie installiert hat, bleiben in
`~/Applications`, bis Sie sie deinstallieren. Wenn Sie *Beim Anmelden starten* aktiviert haben, deaktivieren Sie es zuerst (oder löschen Sie seine Datei in
`~/.config/autostart`). Ein Schlüssel, der in Ihrem System-Schlüsselbund gespeichert ist, bleibt dort, bis Sie ihn mit der Schlüsselbund-App Ihres Desktops entfernen.

**Android:** Deinstallieren Sie sie wie jede andere App (langes Drücken auf ihr Symbol → Deinstallieren); ihre Daten gehen damit verloren.

## Notes

- Windows 10 / 11 (64-Bit), Linux (64-Bit) und Android 10 oder neuer.
- Die Sortierung nach Nutzung ist deaktiviert, bis Sie sie aktivieren; auf Android benötigen Sie außerdem *Nutzungszugriff*.
- Ein Hobbyprojekt, das wie es ist bereitgestellt wird, ohne jegliche Garantie.
- Einen Fehler gefunden? [Problem melden](../../issues/new/choose) (bitte keine persönlichen Daten angeben). Ein Sicherheitsproblem? Siehe [SECURITY.md](.github/SECURITY.md). In der App: **Einstellungen → Idee vorschlagen oder Fehler melden** (öffnet diese Seite; die App selbst sendet nichts).

## Was hat sich geändert

Siehe [CHANGELOG.md](CHANGELOG.md). Jede Version listet auch die seit der vorherigen Version geänderten Dateien mit einem Link zum zeilenweisen Vergleich auf.

## Lizenz

[MIT](LICENSE).

## About

Alle aGolden Apps an einem Ort, für Windows, Linux und Android: was ist installiert, welche Version, was ist neu, und mit einem Klick installieren, öffnen, aktualisieren oder deinstallieren. Kein Konto, keine Nachverfolgung.

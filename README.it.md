<!-- source-sha256: 5b194855e9f6d04d140ea80881d65b3c5ddb5d01d87850e3667da242b1fc9f0b -->
> Questa pagina è stata tradotta automaticamente e può contenere errori. La pagina in inglese è il riferimento: [README.md](README.md).

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenHub" width="100%"></p>

# aGoldenHub

Tutte le app di aGolden in un unico posto, su Windows, Linux e Android: cosa è installato su questo dispositivo, quale versione, l'ultima versione disponibile e la possibilità di installare, aprire, aggiornare o disinstallare qualsiasi app con un solo clic.

Gratuito e open source. I download sono creati a partire dal codice presente in questo repository da GitHub, e puoi verificarlo tu stesso (vedi [Verificalo tu stesso](#checking-it-yourself)).

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 lingue: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 e 繁體中文. Tutte tranne l'inglese sono state tradotte con un modello AI locale e poi
verificate: alcune righe potrebbero rimanere in inglese o risultare un po' rigide. Benvenuti i suggerimenti (apri una segnalazione).

L'app si apre nella lingua del tuo dispositivo se disponibile, altrimenti in inglese. **Impostazioni → Lingua** la modifica in
qualsiasi momento: un menu che puoi comprimere, con una casella di ricerca, ogni lingua scritta nel suo nome. Ogni testo è all'interno
dell'app stessa (`ui/lang/`): nulla viene tradotto online e nulla viene scaricato.

## Ringraziamenti speciali

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): mente umana, test e idee
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): mente umana, test e idee
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): mente umana, test e idee
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): mente umana, test e idee

## Anteprima

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Your apps (one opened on the right)"></a><br><b>Le tue app (una aperta a destra)</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Light theme"></a><br><b>Tema chiaro</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Settings"></a><br><b>Impostazioni</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>Su Android (AMOLED)</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/hub-update-dark.png"><img src="docs/screenshots/hub-update-dark.png" width="420" alt="Check for updates"></a><br><b>Verifica aggiornamenti</b></td></tr>
</table>

<sub>Gli screenshot mostrano l'app stessa, creata con questo codice e avviata con un elenco di app inventato (quali sono installate, le loro versioni, le novità): niente proviene da un PC reale, e i percorsi sono `C:\Users\You\…`. L'immagine del telefono è la stessa pagina in formato telefono, con il suo aspetto Android.</sub>

## Primo avvio

La prima volta che lo apri (e una volta dopo un aggiornamento), una breve **Configurazione iniziale** ti guida attraverso ogni impostazione, poche alla volta. Nulla cambia a meno che tu non lo modifichi; **Salta la configurazione iniziale** lascia tutto invariato e Impostazioni → Configurazione iniziale → **Esegui di nuovo la configurazione iniziale** la mostra nuovamente. **Chiedi prima di uscire** (Impostazioni, disattivato) fa sì che la X e Uscita chiedano conferma prima di chiudere.

## A cosa serve

- **Ogni app aGolden in un unico elenco:** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public), [aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public), [aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) e [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), più [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app), [aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public), [aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public), [aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public), [aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public), [aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public), [aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) e [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) su Windows e Linux, con la versione che hai e l'ultima disponibile. Ci sono anche [aGoldenNovelMaker](https://github.com/SirGoldenTaco/agoldennovelmaker-public) e [aGoldenCOF](https://github.com/SirGoldenTaco/agoldencof-public), su Windows.
- **Un clic:** Installa, Apri, Aggiorna, Disinstalla e un link alla pagina GitHub di ogni app. Su Windows e Linux, **Apri cartella** e **File** sulla scheda di un'app installata aprono la cartella in cui è installata e la sua cartella dei file.
- **Le tue app come piastrelle:** una casella di ricerca (nomi e descrizioni; **Esc** la cancella) e filtri: **Tutte le app**, **Aggiornamenti**, **In esecuzione**, **Installate**, **Non installate**. Un punto verde indica un'app in esecuzione, **↑** una con un aggiornamento. Un clic su una piastrella mostra i dettagli e i pulsanti di quell'app (su un computer sul lato destro; **✕** o **Esc** li chiude); un doppio clic apre un'app installata.
- **Primo avvio:** finché aGoldenHub non ha chiesto a GitHub una volta, una riga dice *Premi Controlla aggiornamenti per vedere cosa puoi installare* (Android: *Scorri verso il basso…*). Nulla viene chiesto da solo.
- **L'ordine delle piastrelle:** prima aGoldenHub, poi le app in esecuzione, poi le altre app installate (prima quella che hai usato per ultima), poi le app non installate e infine quelle che non si possono installare su questo dispositivo. "Usata per ultima" è solo ciò che questo computer mostra già: la data in cui ogni app ha salvato dove si trovava la sua finestra (il suo `window.json` / `tray.json`, solo in lettura), le app aperte da aGoldenHub da quando è iniziato (mantenute in memoria, non salvate) e, solo con *Ordina le mie app in base a quanto le uso* attivo, le app aperte da qui prima e l'app la cui finestra era l'ultima in primo piano.
- **Ordina (Windows e Linux):** il menu **Ordina** accanto alla ricerca dispone i riquadri in **Ordine abituale** (sopra), **A–Z**, **Usate di recente** o **Più usate** (Più usate conta solo con *Ordina le mie app in base a quanto le uso* attivo; altrimenti è come Usate di recente). aGoldenHub resta primo, e questo dispositivo ricorda la tua scelta.
- **Apertura di un'app:** la sua piastrella o il suo pulsante pulsa dorato e dice **aGoldenX si sta aprendo!** finché non è in esecuzione (un'app che era già in esecuzione viene portata in primo piano e dice **aGoldenX è aperta**). Non in esecuzione dopo 15 secondi, o No nella richiesta di amministratore di Windows: lo dice (*non è partito*, *Annullato nella richiesta di Windows*). Solo questo PC viene chiesto quali programmi eseguire; nulla va online.
- **Controlla aggiornamenti:** controlla ogni app contemporaneamente (Windows: il pulsante in alto; Android: scorri verso il basso) e mostra cosa ha trovato, con **Aggiorna tutto** e **Più tardi**. Nulla viene scaricato finché non premi **Aggiorna tutto** o l'**Aggiorna** dell'app stessa, a meno che tu non attivi *Installa subito quando premo Controlla aggiornamenti* (Impostazioni → Aggiornamenti, disattivato).
- **La schermata di aggiornamento:** durante l'aggiornamento delle app, una timeline mostra cosa è stato controllato e ogni app mentre scarica e installa, con **Ferma dopo questa**, **Riprova** su un'app che non si è aggiornata e **Torna alle app**. *Chiudi la schermata di aggiornamento da sola* (Impostazioni → Aggiornamenti, disattivato) la chiude dopo i secondi impostati, solo quando tutto è andato a buon fine.
- **Un'app che non si chiude** (una in esecuzione come amministratore, o una che si riavvia da sola) può comunque essere aggiornata, disinstallata, interrotta o chiusa forzatamente: l'Hub prima le chiede di uscire tramite un piccolo file di testo (`quit.txt`) nella sua cartella `Impostazioni`, quindi la termina e solo se fallisce chiede a Windows i diritti di amministratore per terminarla (una richiesta di Windows; **No** la lascia in esecuzione). Un'app che era aperta prima del suo aggiornamento viene riaperta in seguito.
- **Ogni download viene controllato:** il suo SHA-256 deve corrispondere a quello elencato da GitHub per quella versione, altrimenti non viene installato.
- **Dove vanno le app (Windows):** **Installa** chiede dove prima (Windows; su Linux le app vanno in `~/Applications`, ognuna mantenendo le sue impostazioni e i suoi file in `~/aGolden/<app>`): per impostazione predefinita la cartella del tuo account Windows, `C:\Users\<tuo_nome>\aGolden\<app>` (l'eseguibile .exe lì, le sue `Impostazioni` e `File` accanto), o **Scegli un'altra cartella…**, con una casella non selezionata *Aggiungi un collegamento al mio desktop* (la tua ultima scelta viene ricordata). Solo il tuo account può aprire `C:\Users\<tuo_nome>\aGolden` (come il resto della tua cartella utente), quindi ogni account su un PC condiviso ha il suo. **Impostazioni → Installa le nuove app in** sceglie la cartella predefinita. Una cartella che scegli mantiene le sue autorizzazioni: una creata direttamente su un'unità (`C:\`, `D:\`) può essere aperta da ogni account sul PC, quindi se aGoldenHub la trova nuova e vuota lì, la apre solo al tuo account (con il `icacls.exe` di Windows). Una cartella esistente che scegli che altri account possono aprire lascia le tue app e i loro file aperti anche a loro. Le app già installate altrove (ad esempio `%LOCALAPPDATA%\Programs`, dalle versioni precedenti) rimangono e vengono aggiornate lì.
- **Sposta nella sua cartella:** un'app il cui .exe si trova altrove mostra **Sposta nella sua cartella**: solo quando la premi (e dici di sì in un pop-up che mostra **Da** e **A**), il suo .exe va in `C:\Users\<tuo_nome>\aGolden\<app>`, i suoi collegamenti e "avvia con Windows" lo seguono e la sua vecchia cartella va se è vuota. aGoldenHub può fare lo stesso per se stesso (poi si riavvia dalla nuova cartella). Nessun .exe si sposta senza quel sì.
- **Nessuna finestra di comando per altre app:** installando o aggiornando un'altra app, aGoldenHub copia il nuovo .exe stesso (nulla altro viene avviato). Solo l'aggiornamento di aGoldenHub stesso mostra una piccola finestra di comando per pochi secondi (il prompt dei comandi di Windows mette il nuovo aGoldenHub.exe al suo posto dopo che si chiude, quindi lo riapre); il suo pop-up lo dice prima.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)** è un .exe su Windows, come gli altri.
- **Su Linux:** le app vanno in `~/Applications` (la tua cartella, senza diritti di amministratore). Opzionale (disattivato): *Aggiungi le app al menu delle app* (un piccolo file `.desktop` per app in `~/.local/share/applications`).
- **Notifiche di aggiornamento (opzionale):** disattivate finché non attivi *Avvisami degli aggiornamenti*; controllate alcune volte al giorno, su Windows dalla barra delle applicazioni.
- **Internet parte disattivato.** Impostazioni → AI/Internet → **Internet** è disattivato la prima volta che apri l'Hub: mostra ciò che è installato su questo dispositivo, e controllo, installazione e aggiornamento dicono *Internet è disattivato in questa app* finché non lo attivi. Disattivarlo di nuovo elenca prima tutto ciò che interrompe. Non interrotto da esso: *Avvisami degli aggiornamenti* (Impostazioni → Generale, il suo interruttore, disattivato). Su Android, Internet disattivato ferma anche questo.
- **✨ Cosa c'è di nuovo (opzionale):** cosa è cambiato in un aggiornamento, in parole semplici, dall'AI che scegli. Restano salvate per rileggerle: nel riquadro dell'app e in Impostazioni → Aggiornamenti (le ultime 5 per l'Hub, le ultime 3 per ogni altra app). *Leggi le novità da solo dopo un aggiornamento* (Impostazioni → Generale, disattivato): senza premere nulla, una volta dopo ogni aggiornamento.
- **L'AI parte da Disattivato.** Impostazioni → AI/Internet → **Chi risponde ✨** parte da **Disattivato**: ogni pulsante ✨ è fuori dalla vista e nulla viene mai inviato a un'AI. Le scelte: **Claude** (la tua chiave API Claude), **OpenRouter** (la tua chiave OpenRouter; modelli gratuiti o a pagamento), **Altro servizio** (qualsiasi indirizzo compatibile con OpenAI e la chiave che digiti) e **Su questo PC (Ollama)** (un modello su questo computer: nulla esce da esso). Con Internet disattivato, solo Ollama può rispondere.
- **Backup (opzionale, disattivato):** l'icona di salvataggio accanto a Impostazioni. Una copia delle impostazioni dell'Hub (i suoi file di impostazioni e le impostazioni della pagina stessa; le tue chiavi solo in una copia bloccata con una password) va nei posti che scegli: **una cartella** (vanno bene anche le cartelle di OneDrive, Google Drive o Dropbox), **una chiavetta USB** (copiata quando è collegata) o **WebDAV / Nextcloud** (un indirizzo che digiti; solo mentre Internet è attivo). **A ogni modifica**, **Una volta al giorno** o **Solo quando premo**; le ultime 10 copie vengono conservate in ogni posto, e ogni copia viene conservata anche in `C:\Users\<you>\aGolden\aGoldenHub\Backups`. **Blocca con una password**: la copia è crittografata (AES-256-GCM, con una chiave ricavata dalla tua password tramite scrypt); la password non può essere recuperata. **Confronta** mostra cosa cambierebbe una copia e **Ripristina** la ripristina (prima viene fatta una copia dello stato attuale). Ogni copia indica il dispositivo con un'etichetta inventata (come *PC 4F2A*), mai con il nome del tuo PC. Su Android è nelle Impostazioni: una copia nell'app stessa, in **una cartella** a tua scelta (anche una scheda SD o una chiavetta USB) o su **WebDAV / Nextcloud**.
- **Schermi touch:** scorri a sinistra o a destra per cambiare scheda.
- **Ordina le mie app in base a quanto le uso (opzionale, disattivato):** registra quale app è in primo piano mentre aGoldenHub è in esecuzione e quali app apri da qui, solo su questo PC, per mettere per prime quelle che usi di più (vedi *Cosa tocca*). **Disattivato: nulla viene registrato** e ciò che era stato registrato prima viene dimenticato; l'elenco rimane alfabetico e le piastrelle in alto funzionano come descritto sopra.
- **Esegui come amministratore (opzionale, Windows, disattivato, per app):** solo sulle app che ne traggono beneficio; le altre mostrano **Niente da guadagnare con l'amministratore!** invece. Attivandolo prima apre il pop-up di aGoldenHub: **Come amministratore, <app> può anche:** con l'elenco di quell'app, quindi cosa significa (accesso completo al PC, Windows chiede ogni volta). Solo **Attivalo** lo attiva (**Annulla**, **✕** e **Esc** lo lasciano disattivato). Quindi aGoldenHub apre quell'app tramite il suo helper con la richiesta *Esegui come amministratore* di Windows, ogni volta; **No** la lascia chiusa. Solo quando aperta da aGoldenHub. La disinstallazione di un'app lo cancella e una nuova installazione inizia senza di esso. Attivalo solo per un'app che ne ha davvero bisogno. Nella visualizzazione delle piastrelle, un'app impostata per aprirsi come amministratore mostra un marchio dorato **Admin**; un'app installata che potrebbe ma non è impostata per mostrare lo stesso marchio in grigio.

  | App | Come amministratore può anche |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | Lettura rapida del disco (la tabella dei file di un intero disco NTFS, per Spazio e Trova); pulizia dei file temporanei di Windows, dei download di Windows Update, della cache di Delivery Optimization, dello scarico completo della memoria, dei residui dell'installazione del driver NVIDIA e dei vecchi log di installazione di Windows; lettura delle cartelle che solo gli amministratori possono aprire |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | Attivazione o disattivazione dei dump di errore per un gioco, controllo dello stato di salute del disco e correzione della scheda di rete, senza che Windows lo chieda ogni volta |
| Ogni altra app | Nessun vantaggio dall'essere amministratore! |

- **Root su Android (opzionale, disattivato):** *Installa senza chiedere* installa senza la richiesta di Android; *Aggiorna automaticamente le mie app* mantiene le tue app aggiornate in background. A parte *Installa subito* (per i controlli che avvii), è l'unico modo in cui gli aggiornamenti si installano da soli.
- **Scorciatoie del menu Start (opzionale, disattivato, Windows):** *Aggiungi una scorciatoia al menu Start durante l'installazione di un'app*. Disattivato: apri le tue app dall'Hub con **Apri**.
- **Disinstallazione pulita:** rimuove il file .exe dell'app, le sue `Impostazioni` e i programmi di supporto (`bin`), le sue scorciatoie nel menu Start e sul desktop e la sua voce "avvia con Windows". I suoi **File** salvati rimangono a meno che tu non spunti *Elimina anche i miei file salvati (N file, X MB)* (non spuntato, mostrato solo se ci sono file salvati); i file che ha salvato in una cartella che hai scelto rimangono sempre. ⚠️ La disinstallazione non può essere annullata: elimina ciò che l'app conserva nelle sue impostazioni, ad esempio le bozze e i miei meme di [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public), i timer e gli allarmi di [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public) o le scansioni salvate di [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public).
- **Il tuo aspetto:** Temi Chiaro, Scuro e AMOLED, dimensione del testo; minimizza / chiudi nella barra di sistema e *Avvia con Windows* (Linux: *Avvia quando effettuo l'accesso*), tutto disattivato. Su Linux l'icona nella barra di sistema richiede il supporto AppIndicator (su GNOME, un'estensione).
- **Impostazioni → Log (Windows e Linux):** l'Hub tiene un breve elenco dei propri errori solo su questo computer, per aiutare a capire cosa non va: `logs\errors.txt` nella sua cartella `Settings`, fino a 512 KB, più un file precedente. Non viene inviato niente. **Esporta i miei log…** salva una copia da cui i dati personali sono tolti prima (il tuo nome utente, il nome di questo computer, la tua cartella personale, indirizzi email e internet, chiavi) e te la mostra prima di salvarla. **Elimina i log** la svuota, come anche il ripristino.
- **Impostazioni → Dove si trova l'app (Windows e Linux):** dove si trova il `.exe` (AppImage) di aGoldenHub stesso. **Mostra** apre la sua cartella; **Sposta…** lo copia in una cartella che scegli e, dopo il tuo sì, si riavvia da lì. *Avvia con Windows* e i tuoi collegamenti sul desktop, nel menu Start e nella barra delle applicazioni lo seguono, e il vecchio file viene eliminato quando la nuova copia è in esecuzione. Le impostazioni restano dove sono.

**Tutto è inizialmente disattivato.** Ogni interruttore nelle Impostazioni è disattivato la prima volta che lo apri (anche Internet, e l'AI su Disattivato) e l'app non si connette online finché non attivi Internet e premi qualcosa. Il tema segue l'impostazione chiara/scura del tuo dispositivo finché non ne scegli uno.

## Scarica ed esegui

### Windows 10 / 11 (64-bit)
1. Scarica **`aGoldenHub.exe`** dall'[ultima versione](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Esegui il file. Non è necessaria alcuna installazione.
3. Il file non è firmato digitalmente (questo ha un costo annuale), quindi Windows potrebbe visualizzare *"Windows ha protetto il tuo PC"*: clicca **Maggiori informazioni → Esegui comunque**. Per assicurarti che il file sia effettivamente costruito da questo codice, consulta [Verificalo tu stesso](#checking-it-yourself).

### Linux (64-bit)
1. Scarica **`aGoldenHub.AppImage`** dalla [ultima versione](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest).
2. Rendilo eseguibile: clic destro → Proprietà → *Consenti l'esecuzione del file come programma*, oppure `chmod +x aGoldenHub.AppImage`.
3. Aprilo. Non c'è nulla da installare, non sono necessari diritti di amministratore. Conservalo dove preferisci, ad esempio in `~/Applications` insieme alle app che installa. Se non si apre, avvialo da terminale per capire perché; alcuni sistemi richiedono FUSE 2 per AppImages (Ubuntu 24.04 o versioni successive: `sudo apt install libfuse2t64`).

### Android 10 o successivo
1. Scarica **`aGoldenHub.apk`** dall' [ultima versione](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) sul tuo telefono.
2. Aprilo e consenti al tuo browser di installare app quando Android lo richiede.
3. Installa. Gli aggiornamenti provengono solo da questo repository.

Il file .exe e l'AppImage vengono eseguiti da qualsiasi cartella in cui li metti e puoi spostarli in qualsiasi momento: ciò che l'app conserva è nella
sua stessa cartella (vedi [Dove salva i dati](#where-it-keeps-things)), mai accanto ad essa.

## Dove salva i dati

- **Windows:** tutto ciò che l'app salva si trova in una cartella del tuo account Windows, `C:\Users\<you>\aGolden\aGoldenHub`:
  `Settings` (la sua lista, impostazioni, registro aggiornamenti, cosa GitHub ha risposto l'ultima volta per ogni app (versione più recente, link di download), l'ora in cui termina il limite orario di GitHub se è stato raggiunto, le app che hai impostato per *Esegui come amministratore*, le tue scelte di cartella di installazione e scorciatoia sul desktop, le tue chiavi se ne aggiungi, e dati di utilizzo solo con l'ordinamento per utilizzo attivo), `Backups` (solo se usi il Backup) e, se l'app necessita di un programma di supporto, `bin` (verificato rispetto al suo
  SHA-256 prima di ogni avvio; nulla viene eseguito da una cartella temporanea). Solo il tuo account può aprirla, quindi ogni account
  su un PC condiviso ha la propria.
- **Linux:** lo stesso, in `~/aGolden/aGoldenHub`.
- **Android:** impostazioni e chiavi rimangono all'interno dell'app.
- **L'eseguibile (.exe o AppImage) può essere posizionato in qualsiasi cartella** e puoi spostarlo in qualsiasi momento: nulla dipende da dove si trova. Non si sposta
  mai da solo.
- **Provenendo da una versione precedente:** le sue impostazioni vengono spostate qui una volta da `%APPDATA%\aGoldenHub` (Linux `~/.config/aGoldenHub`);
  la vecchia cartella viene rimossa solo dopo che la copia è stata verificata. Una cartella di file utilizzata da una versione precedente che contiene ancora
  file continua ad essere utilizzata (nulla si sposta da solo).
- **Le chiavi e le password (le tue chiavi AI e le password di WebDAV e del Backup) sono salvate in forma crittografata:** su Windows con la protezione nativa di Windows per il tuo account (DPAPI), su Linux nel
  keyring di sistema (senza keyring: solo mentre l'app è in esecuzione, quindi dovrai reinserirla la prossima volta), su Android nell'Android Keystore.
  Una chiave di una versione precedente conservata in testo semplice viene crittografata la prima volta che viene letta.

## Cosa tocca sul tuo PC

### Windows
| | |
|---|---|
| **Legge** | Solo se *Ordina le mie app in base a quanto le uso* è attivo: il nome del programma in primo piano, ogni 30 secondi (solo il tempo nelle app aGolden viene conteggiato). L'elenco dei programmi in esecuzione (per mostrare quali app aGolden sono aperte). Desktop, Download e Documenti, fino a una cartella di profondità, cercando solo i nomi dei file `.exe` delle app aGolden. La versione stampata in quei file `.exe`. La data (solo la data) di ciascun `window.json` / `tray.json` delle app aGolden, per l'ordine delle tile. |
| **Scrive** | Un piccolo file di nota nella cartella `Settings` di ciascuna app aGolden, solo quando agisci su quell'app: `quit.txt` (chiede di chiudere l'app, per un aggiornamento, disinstallazione, Stop o chiusura forzata) o `raise.txt` (chiede a un'app già aperta di venire in primo piano). L'app elimina la nota quando la legge; l'Hub elimina quella non presa in considerazione. `C:\Users\<you>\aGolden\aGoldenHub\Settings` (la sua lista, le impostazioni, le app che imposti su *Esegui come amministratore*, le tue chiavi se ne aggiungi, crittografate e, **solo con l'ordinamento per utilizzo attivo**, quali app hai aperto da qui e minuti al giorno in ciascuna app aGolden per 60 giorni; con esso disattivato, non viene conservato nulla sull'utilizzo e ciò che una versione precedente ha conservato viene eliminato). Le app che installa vanno in `C:\Users\<you>\aGolden\<App>` (o la cartella in *Installa le nuove app in*); collegamenti in *Menu Start → aGolden* solo se lo attivi. Solo con il Backup attivo: le sue copie in `C:\Users\<you>\aGolden\aGoldenHub\Backups` e nella cartella o chiavetta USB che scegli. Il suo breve elenco di errori (Impostazioni → Log) in `Settings\logs`, solo su questo PC, mai inviato. |
| **Modifiche a Windows** | Solo se attivi *Avvia con Windows*: una voce nella lista di avvio del tuo utente. Disinstallare un'app rimuove la voce di avvio e il collegamento di quell'app. Solo se scegli una nuova cartella vuota direttamente su un'unità in *Installa le nuove app in*: le sue autorizzazioni sono impostate solo per il tuo account (`icacls.exe`). Solo se premi *Dove si trova l'app → Sposta…* e confermi: il `.exe` di aGoldenHub viene copiato nella cartella scelta, la sua voce di avvio e i tuoi collegamenti (desktop, menu Start, barra delle applicazioni) puntano alla nuova copia, e il vecchio file viene eliminato. |
| **Voce del menu Start** | Windows ne riceve una per l'app la prima volta che mostra un avviso. A ogni avvio l'app controlla che questa voce (e una copia aggiunta alla barra delle applicazioni) apra il file `.exe` che conservi, così l'icona e la voce funzionano anche dopo un aggiornamento. Nient'altro nel menu Start viene toccato. |
| **Programmi che avvia** | Le app che apri. Il suo helper `aghelper.exe` (elenca i programmi in esecuzione, chiude un'app e, solo con *Esegui come amministratore* attivo per quell'app, la apre tramite la richiesta *Esegui come amministratore* di Windows). `icacls.exe` (solo per una nuova cartella su un'unità, come sopra). `taskkill.exe` di Windows tramite PowerShell's *Esegui come amministratore*, solo quando un'app che aggiorni, disinstalli, arresti o chiudi forzatamente non può essere chiusa in altro modo (vedi sotto). |
| **Diritti di amministratore** | aGoldenHub stesso non viene mai eseguito come amministratore. La richiesta di Windows appare solo in due casi: *Esegui come amministratore* (disattivato, per app) apre quell'app tramite esso, ogni volta; e quando un'app che aggiorni, disinstalli, arresti o chiudi forzatamente non può essere chiusa tramite la sua nota o terminandola, l'Hub chiede una volta di terminarla (**No** la lascia in esecuzione e lo comunica). |

### Linux
| | |
|---|---|
| **Letture** | Solo se *Ordina le mie app in base a quanto le uso* è attivo: il nome del programma in primo piano, ogni 30 secondi. L'elenco dei programmi in esecuzione (per mostrare quali app aGolden sono aperte). `~/Applications`, Desktop, Downloads e Documents, fino a una sottocartella, cercando solo i nomi `.AppImage` delle app aGolden. |
| **Scritture** | `~/aGolden/aGoldenHub/Settings` (la sua lista, le impostazioni, le tue chiavi se ne aggiungi, criptate e, solo con l'ordinamento per utilizzo attivo, minuti al giorno in ogni app aGolden per 60 giorni). Le app che installa vanno in `~/Applications`; le voci del menu app in `~/.local/share/applications` solo se lo attivi. Solo con il Backup attivo: le sue copie in `~/aGolden/aGoldenHub/Backups` e nella cartella o chiavetta USB che scegli. Il suo breve elenco di errori (Impostazioni → Log) in `Settings/logs`, solo su questo PC, mai inviato. |
| **Modifiche al tuo sistema** | Solo se attivi *Avvia all'accesso*: un file in `~/.config/autostart`, rimosso quando lo disattivi. Solo se premi *Dove si trova l'app → Sposta…* e confermi: l'AppImage viene copiata nella cartella scelta, il suo file di avvio automatico punta alla nuova copia, e il vecchio file viene eliminato. |
| **Privilegi di amministratore** | Mai richiesti. |

### Android
| | |
|---|---|
| **Legge** | Quali app aGolden sono installate. Per quanto tempo ciascuna è stata utilizzata, solo se concedi l'*Accesso all'utilizzo* nelle impostazioni di Android. |
| **Scrive** | La sua memoria privata e il file `.apk` scaricato durante l'installazione. Solo con il backup attivo: copie delle sue impostazioni nella cartella che scegli. |
| **Permessi** | Internet; installa e disinstalla app (Android chiede ogni volta); notifiche (richiesto solo quando attivi *Avvisami degli aggiornamenti*); esecuzione all'avvio e processi in background (solo per le notifiche o root *Aggiorna automaticamente*); Accesso all'utilizzo (solo se lo concedi). Può vedere solo le 4 app pubbliche aGolden. |
| **Root (opzionale)** | Solo se lo consenti nel tuo root manager: installa gli aggiornamenti con `pm install` in modo che Android non chieda ogni volta. |

## Cosa invia su Internet

**Di per sé:** nulla. **Internet** (Impostazioni → AI/Internet) parte disattivato: finché non lo attivi, nulla di quanto segue accade, tranne *Avvisami degli aggiornamenti* se lo attivi (il suo interruttore). Con Internet attivo, controlla solo quando premi *Verifica aggiornamenti* (Windows e Linux) o effettui un pull-down (Android), oppure alcune volte al giorno se attivi *Avvisami degli aggiornamenti*. Nulla si installa da solo, tranne: subito dopo un controllo che hai avviato, se *Installa subito quando premo Verifica aggiornamenti* è attivo; e su Android con root e *Aggiorna automaticamente le mie app* attivo. Su Android anche l'avviso sugli aggiornamenti aspetta Internet. Le novità vengono lette da sole solo se attivi *Leggi le novità da solo dopo un aggiornamento*.

- **Su Windows,** il correttore ortografico integrato è disattivato, quindi nessun dizionario ortografico viene scaricato all'apertura dell'app.

Tutto il resto avviene solo quando utilizzi la funzione:

- **Controlli aggiornamenti:** su Windows e Linux, legge l'ultima versione di ciascuna app dalla pagina delle release di quell'app su `github.com` (l'indirizzo della "release più recente") e chiede a `api.github.com` solo per un'app la cui versione è cambiata, il link, la dimensione e l'SHA-256 del file. Su Android chiede a `api.github.com` ogni volta. Le app sono i repository pubblici aGolden (i repository `agolden…-public` e `agoldendiagnose-app` su Windows). Nessun account, nessun token. GitHub limita le richieste effettuate senza un account (60 all'ora per indirizzo di rete); quando viene raggiunto il limite, l'Hub lo indica, con l'ora per riprovare.
- **Installa / Aggiorna / Aggiorna tutto:** scarica il file `.exe`, `.AppImage` o `.apk` di quell'app dalla sua release su GitHub (il link di download della release su `github.com`, o quello fornito da `api.github.com`); GitHub invia quindi il file dal suo host di file, un indirizzo `githubusercontent.com`, solo quando lo premi (o subito dopo un controllo che hai avviato, se *Installa subito* è attivo). Il suo SHA-256 viene verificato rispetto a quello di GitHub prima di essere utilizzato.
- **✨ Novità (opzionale, l'AI parte da Disattivato):** ottiene l'elenco delle modifiche (messaggi di commit) tra la tua versione e l'ultima su GitHub e lo invia all'AI che hai scelto: `api.anthropic.com` (Claude, la tua chiave), `openrouter.ai` (OpenRouter, la tua chiave), l'indirizzo che hai digitato (Altro servizio, la tua chiave) o `127.0.0.1:11434` (Ollama su questo computer: nulla esce da esso). Con *Leggi le novità da solo dopo un aggiornamento* attivo (all'inizio è disattivato), questo avviene anche una volta dopo ogni aggiornamento, senza premere nulla; con l'IA disattivata viene interrogato solo GitHub e le note sono mostrate così come sono.
- **Configurare l'AI:** l'elenco dei modelli arriva da `openrouter.ai`, dall'indirizzo che hai digitato (il suo `/models`) o da Ollama su questo computer; **Prova la connessione** invia una breve domanda al servizio che hai scelto.
- **Backup su WebDAV / Nextcloud (opzionale, disattivato):** ogni copia va all'indirizzo che hai digitato, con il tuo nome utente e la tua password, solo mentre Internet è attivo.

- **La scheda e la barra aGoldenHub** (Impostazioni → aGoldenHub): la scheda mostra una delle altre app pubbliche aGolden, con un link a
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public); **Mostra la barra aGoldenHub nella parte inferiore dell'app** (disattivata inizialmente) aggiunge una barra che le attraversa. Entrambi sono
  link semplici: nulla viene caricato o inviato finché non ne clicchi uno.

Questa è la lista completa degli indirizzi nel codice. Non ci sono account, pubblicità, analisi o server di log. Una chiave che aggiungi rimane sul tuo dispositivo (crittografata) e va solo al servizio a cui è destinata; ciò che quel servizio addebita è sul tuo account presso di esso.

## Pop-up e finestre di comando

Ogni domanda e messaggio è una pop-up propria dell'app, con il suo aspetto personalizzato. Una finestra di comando appare solo in due casi, e una pop-up interna lo comunica prima, spiegando cosa fa: durante l'installazione di un aggiornamento (**Aggiorna a v…**, **Aggiorna forzatamente**, o **Installa subito quando premo Controlla aggiornamenti**: il prompt dei comandi di Windows attende la chiusura dell'app, sostituisce il vecchio file .exe con la nuova versione, riapre l'app e si chiude), e per **Ripristina l'app** / **Disinstalla** nella Zona Pericolosa (completa l'operazione una volta che l'app è stata chiusa).

**Chiudi forzatamente** (proposto quando si apre una seconda copia mentre una è già aperta): se la copia aperta è in esecuzione come amministratore e Windows rifiuta di chiuderla, una pop-up lo comunica e chiede conferma. Solo dopo aver premuto **Sì** l'app avvia Windows PowerShell una sola volta, senza finestra, per chiedere a Windows i diritti di amministratore (Windows mostra la sua domanda) e chiudere quella copia; non viene eseguito altro. **No** lascia tutto invariato.

La domanda **Vuoi uscire…?** (visualizzata quando **Chiedi prima di uscire** è attivo) ha una casella **Non chiedere più**: spuntandola e premendo **Esci** disattiva **Chiedi prima di uscire**, e le Impostazioni lo riattivano. Nessun'altra pop-up ha una casella del genere; la Zona Pericolosa e qualsiasi operazione che sposti o elimini file chiedono conferma ogni volta.

## Verifica manuale

- **Il codice:** tutto il codice eseguito dall'app si trova in questo repository (`desktop/` e `ui/` per Windows e Linux, `android/` per Android).
- **Creato da GitHub:** ogni release è creata da GitHub Actions a partire da questo codice ([`.github/workflows/build.yml`](.github/workflows/build.yml)), sulle macchine di GitHub; nulla viene caricato manualmente. Ogni release indica il commit e fornisce un collegamento alla build esatta.
- **Attestazioni firmate:** GitHub firma un record di quale build ha creato ogni file. Con il [GitHub CLI](https://cli.github.com):

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 e VirusTotal:** ogni release elenca l'SHA-256 di ogni file e collega la scansione VirusTotal (circa 70 motori antivirus).
- **Avvisi antivirus:** alcuni motori antivirus potrebbero segnalare il file `.exe` di Windows perché scarica e installa altre app e si aggiorna automaticamente. La sua attestazione di build e l'SHA-256 sopra dimostrano che è esattamente il file che GitHub ha costruito da questo codice. Il falso positivo è stato segnalato.
- **Nessun server di log:** l'app non ha indirizzi a cui inviare log o report.
- **La chiave di firma Android** appartiene solo alle edizioni pubbliche di aGolden; il suo certificato non indica alcuna persona (`CN=aGolden public edition`).
- **Compilalo tu stesso:** esegui il fork del repository ed esegui il workflow *Build apps*, oppure sul tuo PC:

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

## Rimuoverlo

> ⚠️ **Ripristina l'app** e **Disinstalla** non possono essere annullate: cancellano dove ha trovato le tue app, il suo registro aggiornamenti, le sue impostazioni e le tue chiavi. Le app che ha installato rimangono finché non le disinstalli, e così anche le copie del Backup (`Backups` e i posti che hai scelto): eliminale tu se vuoi che spariscano.

**Dall'app:** Impostazioni → **Zona pericolosa** (rosso scuro, ripiegata finché non la apri). Premi un pulsante 3 volte, quindi l'app
chiede ancora una volta e mostra esattamente cosa va e cosa rimane; nulla accade a meno che tu non dica Sì.

- **Ripristina l'app** svuota la sua cartella `Settings` e la riapre.
- **Disinstalla** rimuove le sue cartelle `Settings` e `bin`, le sue scorciatoie e all'avvio con Windows (Linux: all'accesso), quindi ti
  indica dove si trova il .exe (viene eliminato solo quando si trova all'interno della sua cartella; altrimenti, eliminalo tu stesso). Le app che ha
  installato rimangono. Su Android, Disinstalla apre la schermata di disinstallazione di Android.

**Manualmente:**

**Windows:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenHub.exe` ovunque tu l'abbia messo, quindi `C:\Users\<you>\aGolden\aGoldenHub`
e la cartella *Menu Start → aGolden* se vuoi che le sue impostazioni e scorciatoie scompaiano. Le app che ha installato rimangono finché non le disinstalli
(dall'Hub, o eliminando la loro cartella in `C:\Users\<you>\aGolden`, o `%LOCALAPPDATA%\Programs\<App>` per le installazioni più vecchie).
**Aggiorna tutto** aggiorna aGoldenHub per ultimo. Impostazioni ha un registro aggiornamenti (ultime 500 righe, **Cancella il registro**).

**Linux:** Chiudilo (anche dalla barra delle applicazioni) ed elimina `aGoldenHub.AppImage`, quindi `~/aGolden/aGoldenHub`. Le app che ha installato rimangono in
`~/Applications` finché non le disinstalli. Se hai attivato *Avvia all'accesso*, disattivalo prima (o elimina il suo file in
`~/.config/autostart`). Una chiave conservata nel tuo portachiavi di sistema rimane lì finché non la rimuovi con l'app portachiavi del tuo desktop.

**Android:** Disinstallalo come qualsiasi app (premi a lungo l'icona → Disinstalla); i suoi dati vengono eliminati con esso.

## Notes

- Windows 10 / 11 (64 bit), Linux (64 bit) e Android 10 o versioni successive.
- L'ordinamento per utilizzo è disattivato finché non lo attivi; su Android richiede anche l'accesso all'*utilizzo*.
- Un progetto personale, fornito così com'è, senza garanzie.
- Hai trovato un bug? [Apri una segnalazione](../../issues/new/choose) (evita di includere dati personali). Un problema di sicurezza? Consulta [SECURITY.md](.github/SECURITY.md). Nell'app: **Impostazioni → Suggerisci un'idea o segnala un bug** (apre questa pagina; l'app non invia nulla).

## Cosa è cambiato

Consulta [CHANGELOG.md](CHANGELOG.md). Ogni rilascio elenca anche i file modificati rispetto a quello precedente, con un link al confronto riga per riga.

## Licenza

[MIT](LICENSE).

## About

Tutte le app aGolden in un unico posto, su Windows, Linux e Android: cosa è installato, quale versione, le novità e la possibilità di installarle, aprirle, aggiornarle o disinstallarle con un solo clic. Nessun account, nessun tracciamento.

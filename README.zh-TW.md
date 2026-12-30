<!-- source-sha256: 5b194855e9f6d04d140ea80881d65b3c5ddb5d01d87850e3667da242b1fc9f0b -->
> 本頁面為機器翻譯，可能有錯誤。以英文頁面為準：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenHub" width="100%"></p>

# aGoldenHub

所有 aGolden 應用程式集中在一處，適用於 Windows、Linux 和 Android：查看此裝置上已安裝的應用程式、版本資訊、最新版本，並一鍵安裝、開啟、更新或解除安裝任何應用程式。

免費且開源。下載內容由 GitHub 根據此儲存庫中的程式碼建立，您可以自行驗證（請參閱[自行驗證](#checking-it-yourself)）。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 languages: English, Français, Español, Deutsch, Português (Brasil), Italiano, Nederlands, Polski, Русский,
Українська, Türkçe, 日本語, 한국어, 简体中文 and 繁體中文. 除了英文以外，其餘語言都是使用本地 AI 模型翻譯，然後進行檢查：可能會有幾行文字仍然是英文，或讀起來略顯生硬。歡迎提供更正（開立 issue）。

應用程式會以您裝置的語言開啟（如果有的話），否則則以英文開啟。**Settings → Language** 可以隨時更改語言：這是一個可以摺疊的選單，帶有搜尋框，每種語言都以其自身名稱書寫。所有文字都包含在應用程式本身中 (`ui/lang/`)：沒有任何內容是在網路上翻譯或下載的。

## 特別感謝

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人工智慧、測試與構想
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人工智慧、測試與構想
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人工智慧、測試與構想
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人工智慧、測試與構想

## 預覽

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="您的應用程式（右側開啟了一個）"></a><br><b>您的應用程式（右側開啟了一個）</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="淺色主題"></a><br><b>淺色主題</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="設定"></a><br><b>設定</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="在 Android (AMOLED) 上"></a><br><b>在 Android (AMOLED) 上</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/hub-update-dark.png"><img src="docs/screenshots/hub-update-dark.png" width="420" alt="Check for updates"></a><br><b>檢查更新</b></td></tr>
</table>

<sub>這些螢幕截圖就是應用程式本身，由此程式碼製作，並以一份虛構的應用程式清單啟動（哪些已安裝、它們的版本、最新消息）：其中沒有任何內容來自真實的電腦，路徑顯示為 `C:\Users\You\…`。手機圖片是同一頁面在手機尺寸下的 Android 外觀。</sub>

## 初次啟動

您第一次開啟 (以及更新後的一次)，一個簡短的 **開始設定** 會每次幾個地瀏覽每個設定。除非您更改，否則不會有任何變更；**略過開始設定** 會保持一切不變，而「設定」→「開始設定」→ **重新執行開始設定** 會再次顯示它。**退出前詢問** (設定，關閉) 會先詢問關閉和退出。

## 它的作用

- **所有 aGolden 應用程式都在此列表：** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public)、[aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public)、[aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) 和 [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public)，以及 [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)、[aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public)、[aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public)、[aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public)、[aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public)、[aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public)、[aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) 和 [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public)，適用於 Windows 和 Linux，顯示您擁有的版本和最新版本。還有 [aGoldenNovelMaker](https://github.com/SirGoldenTaco/agoldennovelmaker-public) 和 [aGoldenCOF](https://github.com/SirGoldenTaco/agoldencof-public)（Windows）。
- **一鍵操作：** 安裝、開啟、更新、解除安裝，以及連結至每個應用程式的 GitHub 頁面。在 Windows 和 Linux 上，**開啟資料夾**和**檔案**會在已安裝應用程式的卡片上開啟其安裝資料夾和檔案資料夾。
- **以磁貼顯示您的應用程式：** 搜尋框（名稱和描述；**Esc** 清除）和篩選：**所有應用程式**、**更新**、**執行中**、**已安裝**、**未安裝**。綠點表示應用程式正在執行，**↑** 表示應用程式有更新。點擊磁貼會顯示該應用程式的詳細資訊和按鈕（在電腦上顯示在右側；**✕** 或 **Esc** 可關閉）；按兩下會開啟已安裝的應用程式。
- **首次啟動：** 在 aGoldenHub 向 GitHub 請求一次之前，會顯示一行文字 *請檢查更新以查看您可以安裝的內容*（Android：*向下滑動…*）。不會自行要求任何操作。
- **磁貼的順序：** 首先是 aGoldenHub，然後是目前正在執行的應用程式，然後是您其他已安裝的應用程式（最後使用的排在前面），然後是未安裝的應用程式，最後是無法在此裝置上安裝的應用程式。“最後使用”僅指此電腦已顯示的內容：每個應用程式上次儲存其視窗位置的日期（其自身的 `window.json` / `tray.json`，僅供讀取）、自 aGoldenHub 啟動以來開啟的應用程式（保存在記憶體中，未儲存），以及僅在開啟 *根據使用頻率排序我的應用程式* 時，之前從這裡開啟的應用程式和最後在前台的視窗。
- **排序（Windows 和 Linux）：** 搜尋旁邊的 **排序** 選單可將磚塊依 **預設順序**（見上）、**A–Z**、**最近使用** 或 **最常使用** 排列（只有開啟 *依使用頻率排序我的應用程式* 時才統計「最常使用」，否則與「最近使用」相同）。aGoldenHub 始終排在第一，這台裝置會記住你的選擇。
- **開啟應用程式：** 其磁貼或按鈕會閃爍金色，並顯示 **aGoldenX 正在開啟！**，直到它運行（如果應用程式已經運行，則會移至前台並顯示 **aGoldenX 已開啟**）。如果 15 秒後未運行，或在 Windows 的管理員提示中選擇“否”：它會顯示相應訊息（*未啟動*、*在 Windows 提示中取消*）。只有此電腦會詢問哪些程式可以運行；不會將任何內容發送到線上。
- **檢查更新：** 一次檢查所有應用程式（Windows：頂部的按鈕；Android：向下滑動），並顯示找到的內容，以及 **全部更新** 和 **稍後**。除非您按下 **全部更新** 或應用程式自身的 **更新**，否則不會下載任何內容，除非您開啟 *按下檢查更新時立即安裝*（設定 → 更新，關閉）。
- **更新畫面：** 在應用程式更新時，時間軸會顯示檢查的內容以及每個應用程式的下載和安裝過程，包括 **在此停止**、**重試**（針對未更新的應用程式），以及 **返回應用程式**。 *自動關閉更新畫面*（設定 → 更新，關閉）會在您設定的秒數後關閉它，僅在一切順利完成時。
- **無法關閉的應用程式**（以管理員身分運行的應用程式，或自行重新啟動的應用程式）仍然可以更新、解除安裝、停止或強制關閉：Hub 首先會透過該應用程式自身的 `Settings` 資料夾中的一個小筆記檔案 (`quit.txt`) 要求其退出，然後結束它，只有在失敗時才會要求 Windows 以管理員權限結束它（一個 Windows 提示；**否** 會使其繼續運行）。在更新之前開啟的應用程式會在更新後重新開啟。
- **每次下載都會進行檢查：** 其 SHA-256 必須與 GitHub 列出的該版本的 SHA-256 匹配，否則不會安裝。
- **應用程式安裝位置（Windows）：** **安裝** 首先會詢問位置（Windows；在 Linux 上，應用程式會安裝到 `~/Applications`，每個應用程式將其設定和檔案保存在 `~/aGolden/<app>`）：預設為您自己的 Windows 帳戶資料夾，`C:\Users\<您>\aGolden\<app>`（應用程式的 .exe 檔案位於那裡，其 `Settings` 和 `Files` 位於旁邊），或 **選擇另一個資料夾…**，以及一個未勾選的方塊 *在我的桌面上建立捷徑*（您上次的選擇會被記住）。只有您的帳戶可以開啟 `C:\Users\<您>\aGolden`（就像您的使用者資料夾的其餘部分一樣），因此共享電腦上的每個帳戶都有自己的應用程式。 **設定 → 安裝新應用程式到** 選擇預設資料夾。您選擇的資料夾會保留其自身的權限：直接在磁碟機上建立的資料夾（`C:\`、`D:\`）可以由電腦上的每個帳戶開啟，因此如果 aGoldenHub 在那裡找到一個新的空資料夾，它會將其開放給您的帳戶（使用 Windows 自身的 `icacls.exe`）。您選擇的現有資料夾如果其他帳戶可以開啟，也會讓您的應用程式及其檔案對它們開放。已安裝在其他位置的應用程式（例如 `%LOCALAPPDATA%\Programs`，來自早期版本）將保留在那裡並在那裡更新。
- **移至其自己的資料夾：** 其 .exe 檔案位於其他位置的應用程式會顯示 **移至其自己的資料夾**：只有在您按下它（並在顯示 **從** 和 **到** 的彈出視窗中點擊“是”）時，其 .exe 檔案才會移動到 `C:\Users\<您>\aGolden\<app>`，其捷徑和“開機時啟動”會跟隨，並且如果舊資料夾為空，則會刪除它。 aGoldenHub 可以對自身執行相同的操作（然後從新的資料夾重新啟動）。沒有 .exe 會在沒有您確認的情況下移動。
- **其他應用程式沒有命令視窗：** 安裝或更新另一個應用程式時，aGoldenHub 會複製新的 .exe 檔案本身（不會啟動其他任何內容）。只有更新 aGoldenHub 本身才會顯示一個小命令視窗幾秒鐘（Windows 自身的命令提示字元會在關閉後將新的 aGoldenHub.exe 放在原位，然後再次開啟它）；其彈出視窗會首先說明這一點。
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)** 在 Windows 上是一個 .exe 檔案，就像其他應用程式一樣。
- **在 Linux 上：** 應用程式會安裝到 `~/Applications`（您自己的資料夾，無需管理員權限）。 可選（關閉）：*將應用程式新增到應用程式選單*（每個應用程式在 `~/.local/share/applications` 中有一個小 `.desktop` 檔案）。
- **更新通知（可選）：** 關閉，直到您開啟 *通知我有關更新*；每天檢查幾次，在 Windows 上來自系統匣。
- **網際網路預設關閉。** 第一次開啟 Hub 時，設定 → AI/網際網路 → **網際網路** 是關閉的：它會顯示此裝置上已安裝的內容，而檢查、安裝和更新會顯示 *此應用程式中的網際網路已關閉*，直到您開啟它。再次關閉它時，會先列出它將停止的所有內容。不受它影響的：*通知我有關更新*（設定 → 一般，獨立的開關，關閉）。在 Android 上，關閉網際網路也會停止它。
- **✨ 有什麼新功能（可選）：** 由您選擇的 AI 以通俗易懂的方式說明更新的內容。內容會保留下來供您重讀：在應用程式的動態磚上，以及「設定 → 更新」中（Hub 保留最近 5 次，其他應用程式各保留最近 3 次）。*更新後自動讀取新功能*（設定 → 一般，關閉）：無需按下，每次更新後讀取一次。
- **AI 預設為關閉。** 設定 → AI/網際網路 → **由誰回答 ✨** 預設為 **關閉**：所有 ✨ 按鈕都不會顯示，並且任何內容都不會發送到 AI。選項：**Claude**（您自己的 Claude API 金鑰）、**OpenRouter**（您自己的 OpenRouter 金鑰；免費或付費模型）、**其他服務**（您輸入的任何 OpenAI 相容位址和金鑰）以及 **在此電腦上 (Ollama)**（此電腦上的模型：不會有任何內容離開它）。網際網路關閉時，只有 Ollama 可以回答。
- **備份（可選，關閉）：** 設定旁邊的儲存圖示。Hub 設定的副本（其設定檔和頁面自身的設定；您的金鑰只包含在以密碼鎖定的副本中）會存放到您選擇的位置：**資料夾**（OneDrive、Google Drive 或 Dropbox 資料夾也可以）、**USB 隨身碟**（插入時複製）或 **WebDAV / Nextcloud**（您輸入的位址；僅在網際網路開啟時）。**每次變更**、**每天一次** 或 **僅在我按下時**；每個位置保留最近 10 個副本，而每個副本也會保存在 `C:\Users\<you>\aGolden\aGoldenHub\Backups` 中。**以密碼鎖定**：副本會被加密（AES-256-GCM，金鑰由 scrypt 從您的密碼產生）；密碼無法找回。**比較** 會顯示副本將變更的內容，**還原** 會將其還原（會先為目前的狀態製作一個副本）。每個副本以虛構的標籤（例如 *PC 4F2A*）命名裝置，絕不使用您電腦的名稱。在 Android 上，它在設定中：副本保存在應用程式內、您選擇的**資料夾**（也可以是 SD 卡或隨身碟）或 **WebDAV / Nextcloud** 上。
- **觸控螢幕：** 向左或向右滑動可切換分頁。
- **根據使用頻率排序我的應用程式（可選，關閉）：** 記錄 aGoldenHub 運行時哪個應用程式在前台，以及您從這裡開啟哪些應用程式，僅限此電腦，以便首先顯示您最常用的應用程式（參見 *它觸及的內容*）。 **關閉：不會記錄任何內容**，並且之前記錄的內容會被遺忘；列表將保持字母順序，並且頂部的磁貼將如上所述工作。
- **以管理員身分運行（可選，Windows，關閉，每個應用程式）：** 僅針對那些從中受益的應用程式；其餘應用程式會顯示 **以管理員身分運行沒有好處！**。首先開啟它會開啟 aGoldenHub 自身的彈出視窗：**以管理員身分，<app> 也可以：** 顯示該應用程式的列表，然後說明其含義（完全存取電腦，Windows 會詢問每次）。只有 **開啟它** 才會開啟它（**取消**、**✕** 和 **Esc** 會使其保持關閉）。然後 aGoldenHub 會使用 Windows 的 *以管理員身分運行* 提示開啟該應用程式，每次；**否** 會使其關閉。僅當從 aGoldenHub 開啟時。解除安裝應用程式會清除它，並且新的安裝會從不啟用它開始。僅針對真正需要它的應用程式開啟它。在磁貼檢視中，設定為以管理員身分開啟的應用程式會顯示一個金色的 **管理員** 標記；已安裝但未設定為以管理員身分開啟的應用程式會顯示相同的灰色標記。

  | App | 作為系統管理員時，它還可以 |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | 快速讀取磁碟 (整個 NTFS 磁碟的檔案表格，用於空間和搜尋)；清理 Windows 臨時檔案、Windows Update 下載、傳遞優化快取、完整記憶體轉儲、NVIDIA 驅動程式安裝程式殘留物和 Windows 舊的設定記錄；讀取只有系統管理員才能開啟的資料夾 |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | 針對遊戲開啟或關閉崩潰轉儲、檢查磁碟健康狀況和修復網路卡，無需 Windows 每次都詢問 |
| 其他所有應用程式 | 無法從系統管理員權限獲得任何好處！ |

- **Android 上的 Root 權限 (可選，關閉)：** *無需提示安裝* 會在沒有 Android 提示的情況下安裝；*自動更新我的應用程式* 會在後台保持應用程式更新。除了您啟動的檢查的 *立即安裝* 之外，這是應用程式自行安裝更新的唯一方式。
- **開始選單捷徑 (可選，關閉，Windows)：** *在安裝應用程式時新增開始選單捷徑*。關閉時：使用 **開啟** 從 Hub 開啟您的應用程式。
- **乾淨卸載：** 移除應用程式的 .exe、其 `Settings` 和輔助程式 (`bin`)、其開始選單和桌面捷徑以及其「開機時啟動」項目。除非您勾選 *同時刪除我的已儲存檔案 (N 個檔案，X MB)* (預設未勾選，僅在有已儲存檔案時顯示)，否則其儲存的 **檔案** 會保留；其儲存在您選擇的資料夾中的檔案始終會保留。⚠️ 卸載無法撤銷：它會刪除應用程式在設定中保留的內容，例如 [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public) 的草稿和我的迷因、[aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public) 的計時器和鬧鐘，或 [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) 的已儲存掃描。
- **您的外觀：** 淺色、深色和 AMOLED 主題、文字大小；最小化/關閉到系統匣和 *開機時啟動* (Linux：*登入時啟動*)，全部關閉。在 Linux 上，系統匣圖示需要 AppIndicator 支援 (在 GNOME 上，需要一個擴充功能)。
- **設定 → 日誌（Windows 和 Linux）：** Hub 只在這台電腦上保存一份自身錯誤的簡短清單，幫助找出問題所在：其 `Settings` 資料夾中的 `logs\errors.txt`，最多 512 KB，另加一個舊檔案。不會傳送任何內容。**匯出我的日誌…** 會先去掉個人資訊（你的使用者名稱、這台電腦的名稱、你的主資料夾、電子郵件和網路位址、金鑰）再儲存副本，並在儲存前讓你查看。**刪除日誌** 會清空它，重置也會。
- **設定 → 應用程式所在位置（Windows 和 Linux）：** aGoldenHub 自身的 `.exe`（AppImage）所在之處。**顯示** 開啟其資料夾；**移動…** 將它複製到你選擇的資料夾，你確認後從那裡重新啟動。「隨 Windows 啟動」以及桌面、開始功能表和工作列上的捷徑都會跟著過去，新副本執行後舊檔案會被刪除。它的設定留在原處。

**一切都從關閉狀態開始。** 您第一次開啟設定中的每個開關都是關閉的（網際網路也是，AI 為關閉），並且應用程式在您開啟網際網路並按下任何按鈕之前不會上線。主題會遵循您裝置的淺色/深色設定，直到您選擇一個為止。

## 下載並執行

### Windows 10 / 11 (64 位)
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) 下載 **`aGoldenHub.exe`**。
2. 執行它。無需安裝。
3. 檔案未經過程式碼簽署（每年都需要花錢），因此 Windows 可能會顯示 *"Windows 保護了您的電腦"*：點擊 **更多資訊 → 仍然執行**。為了確認檔案確實是由此程式碼建構而成，請參閱 [自行驗證](#checking-it-yourself)。

### Linux (64 位)
1. 從 [最新版本](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) 下載 **`aGoldenHub.AppImage`**。
2. 讓它可執行：右鍵點擊 → 屬性 → 勾選 *允許將檔案作為程式執行*，或 `chmod +x aGoldenHub.AppImage`。
3. 打開它。無需安裝，不需要管理員權限。可以將它放在任何地方，例如 `~/Applications` 資料夾中，與它安裝的應用程式一起存放。如果無法打開，請從終端機啟動它以查看原因；某些系統需要 FUSE 2 才能執行 AppImages（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

### Android 10 或更新版本
1. 從您的手機上的 [最新版本](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) 下載 **`aGoldenHub.apk`**。
2. 打開它，並允許您的瀏覽器在 Android 詢問時安裝應用程式。
3. 安裝。更新僅來自此倉庫。

`.exe` 和 AppImage 可以在您放置它們的任何資料夾中執行，並且您可以隨時移動它們：應用程式保留的內容在其自己的資料夾中 (請參閱 [它儲存位置](#where-it-keeps-things))，永遠不會與其並排。

## 儲存位置

- **Windows:** 應用程式儲存的所有內容都位於您 Windows 帳戶中的一個資料夾內，`C:\Users\<you>\aGolden\aGoldenHub`：
  `Settings`（其清單、設定、更新日誌、GitHub 對每個應用程式的回覆（最新版本、下載連結）、達到 GitHub 每小時限制的時間、您設定為 *以系統管理員身分執行* 的應用程式、您的安裝資料夾和桌面捷徑選擇、如果您新增了金鑰，以及僅在啟用使用量排序時的使用量資料），`Backups`（僅在您使用備份時），以及如果應用程式需要輔助程式，`bin`（每次啟動前都會與其
  SHA-256 進行比對；不會從臨時資料夾執行任何程式）。只有您的帳戶可以開啟它，因此共享電腦上的每個帳戶都有自己的資料夾。
- **Linux:** 與 Windows 相同，位於 `~/aGolden/aGoldenHub`。
- **Android:** 設定和金鑰保留在應用程式內部。
- **.exe（或 AppImage）可以位於任何資料夾中**，您可以隨時移動它：不取決於它的位置。它永遠不會
  自行移動。
- **從舊版本升級：** 其設定會從 `%APPDATA%\aGoldenHub`（Linux `~/.config/aGoldenHub`）一次性移動到這裡；
  只有在確認複製後才會移除舊資料夾。舊版本使用的仍然包含檔案的檔案資料夾會繼續使用（不會自行移動任何檔案）。
- **金鑰和密碼（您的 AI 金鑰，以及 WebDAV 和備份密碼）會加密儲存：** 在 Windows 上使用 Windows 對您帳戶的保護（DPAPI），在 Linux 上使用
  系統金鑰環（沒有金鑰環：僅在應用程式執行期間，因此下次您需要重新輸入它），在 Android 上使用 Android 金鑰庫。
  舊版本以明文儲存的金鑰會在第一次讀取時加密。

## 它在您的電腦上觸及的部分

### Windows
| | |
|---|---|
| **讀取** | 只有在啟用 *依使用頻率排序我的應用程式* 時：程式名稱在前方，每 30 秒一次（僅計算 aGolden 應用程式的時間）。正在執行的程式列表（顯示哪些 aGolden 應用程式已開啟）。桌面、下載和文件資料夾，深度僅為一層，僅尋找 aGolden 應用程式的 `.exe` 名稱。這些 `.exe` 檔案中標記的版本號碼。每個 aGolden 應用程式自己的 `window.json` / `tray.json` 的日期（僅日期），用於排列磚塊的順序。 |
| **寫入** | 在另一個 aGolden 應用程式自己的 `Settings` 資料夾中建立一個小筆記檔案，僅在您對該應用程式採取行動時：`quit.txt`（要求其關閉，用於更新、解除安裝、停止或強制關閉）或 `raise.txt`（要求已開啟的應用程式移到前景）。該應用程式在讀取筆記時會刪除它；Hub 會刪除未處理的筆記。`C:\Users\<you>\aGolden\aGoldenHub\Settings`（其列表、設定、您設定為 *以系統管理員身分執行* 的應用程式、如果您新增了金鑰，則為您的金鑰，加密，並且，**僅在啟用使用頻率排序時**，記錄您從這裡開啟的應用程式以及每個 aGolden 應用程式每天的使用分鐘數，為期 60 天；如果關閉，則不會保留任何使用資訊，並且會刪除早期版本保留的資訊）。您安裝的應用程式會進入 `C:\Users\<you>\aGolden\<App>`（或 *在新應用程式安裝於* 中的資料夾）；如果開啟該選項，則在 *開始功能表 → aGolden* 中建立捷徑。僅在備份開啟時：其副本存放在 `C:\Users\<you>\aGolden\aGoldenHub\Backups` 以及您選擇的資料夾或 USB 隨身碟中。 自身的簡短錯誤清單（設定 → 日誌）存放在 `Settings\logs`，只在這台電腦上，從不傳送。 |
| **對 Windows 的變更** | 僅在您開啟 *隨 Windows 啟動* 時：在您使用者帳戶的啟動列表中新增一項。解除安裝應用程式會移除該應用程式自己的啟動項目和捷徑。如果您在 *在新應用程式安裝於* 中選擇一個驅動器上的全新空資料夾：其權限僅設定給您的帳戶 (`icacls.exe`)。 僅當你按下 *應用程式所在位置 → 移動…* 並確認時：aGoldenHub 的 `.exe` 被複製到你選擇的資料夾，其開機啟動項和指向它的捷徑（桌面、開始功能表、工作列）改為指向新副本，舊檔案被刪除。 |
| **開始功能表項目** | 應用程式第一次顯示通知時，Windows 會為它建立一個開始功能表項目。應用程式每次啟動時都會檢查該項目（以及釘選到工作列的副本）是否開啟您保留的 `.exe`，這樣更新後圖示和該項目仍然有效。開始功能表中的其他內容不會被更動。 |
| **啟動的程式** | 您開啟的應用程式。它自己的輔助程式 `aghelper.exe`（列出正在執行的程式、關閉應用程式，並且，僅在為該應用程式開啟 *以系統管理員身分執行* 時，透過 Windows 的 *以系統管理員身分執行* 提示開啟它）。`icacls.exe`（僅適用於驅動器上的新資料夾，如上所述）。Windows 自己的 `taskkill.exe` 透過 PowerShell 的 *以系統管理員身分執行*，僅當您要更新、解除安裝、停止或強制關閉的應用程式無法以其他方式關閉時（請參閱下文）。 |
| **系統管理員權限** | aGoldenHub 本身永遠不會以系統管理員身分執行。Windows 提示僅在兩種情況下出現：*以系統管理員身分執行*（關閉，每個應用程式）每次都會透過它開啟該應用程式；當您要更新、解除安裝、停止或強制關閉的應用程式無法透過其筆記或結束它來關閉時，Hub 會要求一次結束它（**否** 會讓它繼續執行並說明）。 |

### Linux
| | |
|---|---|
| **讀取** | 只有在開啟 *依照使用頻率排序我的應用程式* 時：程式名稱會顯示在最前方，每 30 秒更新一次。顯示目前執行的應用程式清單（以顯示哪些 aGolden 應用程式已開啟）。搜尋 `~/Applications`、桌面、下載和文件資料夾，深度僅限一層，僅尋找 aGolden 應用程式的 `.AppImage` 檔案名稱。 |
| **寫入** | `~/aGolden/aGoldenHub/Settings`（其清單、設定、如果您新增的金鑰（加密），以及僅在開啟使用頻率排序時，每個 aGolden 應用程式 60 天內的每日使用分鐘數）。安裝的應用程式會放置在 `~/Applications` 中；應用程式選單項目則放置在 `~/.local/share/applications` 中，僅限您開啟此功能時。僅在備份開啟時：其副本存放在 `~/aGolden/aGoldenHub/Backups` 以及您選擇的資料夾或 USB 隨身碟中。 自身的簡短錯誤清單（設定 → 日誌）存放在 `Settings/logs`，只在這台電腦上，從不傳送。 |
| **對您系統的變更** | 只有在開啟 *登入時自動啟動* 時：在 `~/.config/autostart` 中建立一個檔案，關閉時會移除。 僅當你按下 *應用程式所在位置 → 移動…* 並確認時：AppImage 被複製到你選擇的資料夾，其自動啟動檔案改為指向新副本，舊檔案被刪除。 |
| **管理員權限** | 從未要求。 |

### Android
| | |
|---|---|
| **讀取** | 偵測已安裝的 aGolden 應用程式。如果授予 Android 設定中的 *使用權限*，則會記錄每個應用程式的使用時間。 |
| **寫入** | 自己的私人儲存空間，以及安裝時下載的 `.apk` 檔案。僅在開啟備份時：其設定的副本保存在您選擇的資料夾中。 |
| **權限** | 網路連線；安裝和卸載應用程式（Android 每次都會詢問）；通知（僅在您開啟 *通知更新* 時才會詢問）；開機自啟動和背景工作（僅用於通知或 root *自動更新*）；使用權限（僅在您授予時）。它只能看到 4 個 aGolden 公開應用程式。 |
| **Root (選用)** | 僅限您在 root 管理器中允許：使用 `pm install` 安裝更新，因此 Android 不會每次都詢問。 |

## 它透過網路傳送的內容

**本身而言：** 什麼都不傳送。**網際網路**（設定 → AI/網際網路）預設關閉：在您開啟它之前，下列任何操作都不會發生，除了 *通知我更新*（如果您開啟了它；它有自己的開關）。網際網路開啟後，它僅在您按下 *檢查更新*（Windows 和 Linux）或向下滑動（Android），或在您開啟 *通知我更新* 時每天數次檢查。除了：在您開始檢查後立即，如果 *按下檢查更新時立即安裝* 已開啟；以及在 Android 裝置上具有 root 權限且 *自動更新應用程式* 已開啟的情況下，沒有任何東西會自行安裝。在 Android 上，*通知我有關更新* 也會等待網際網路開啟。只有開啟 *更新後自動讀取新功能* 時，才會自動讀取新功能。

- **在 Windows 上，**內建拼寫檢查器已關閉，因此應用程式開啟時不會下載任何拼寫字典。

所有其他操作僅在您使用該功能時發生：

- **更新檢查：**在 Windows 和 Linux 上，它會從 `github.com` 上的該應用程式的發佈頁面讀取每個應用程式的最新版本（「最新發佈」地址），並且僅針對版本已變更的應用程式向 `api.github.com` 請求檔案連結、大小和 SHA-256。在 Android 上，它每次都向 `api.github.com` 請求。這些應用程式是 aGolden 公開儲存庫（`agolden…-public` 儲存庫，以及 Windows 上的 `agoldendiagnose-app`）。無需帳戶或令牌。GitHub 限制未經帳戶發出的請求（每網路地址每小時 60 次）；達到限制時，Hub 會顯示訊息，並告知您再次嘗試的時間。
- **安裝 / 更新 / 更新全部：**僅在您按下按鈕時（或在您開始檢查後立即，如果 *立即安裝* 已開啟），從其 GitHub 發佈頁面下載該應用程式的 `.exe`、`.AppImage` 或 `.apk`（`github.com` 上的發佈的下載連結，或 `api.github.com` 提供的連結；GitHub 隨後從其檔案主機 `githubusercontent.com` 地址發送檔案）。在使用前會將其 SHA-256 與 GitHub 的 SHA-256 進行比對。
- **✨ 最新消息（可選，AI 預設為關閉）：**從 GitHub 獲取您的版本與最新版本之間變更的列表（提交訊息），並將其發送到您選擇的 AI：`api.anthropic.com`（Claude，您的金鑰）、`openrouter.ai`（OpenRouter，您的金鑰）、您輸入的位址（其他服務，您的金鑰）或 `127.0.0.1:11434`（此電腦上的 Ollama：不會有任何內容離開它）。開啟 *更新後自動讀取新功能*（預設關閉）時，每次更新後也會自動進行一次，無需按下；如果 AI 為關閉，則只詢問 GitHub，並原樣顯示說明。
- **設定 AI：**模型清單來自 `openrouter.ai`、您輸入的位址（其 `/models`）或此電腦上的 Ollama；**測試連線** 會向您選擇的服務發送一個簡短的問題。
- **備份到 WebDAV / Nextcloud（可選，關閉）：**每個副本都會使用您的使用者名稱和密碼發送到您輸入的位址，僅在網際網路開啟時。

- **aGoldenHub 卡片和欄位**（設定 → aGoldenHub）：卡片顯示另一個公開的 aGolden 應用程式，並提供指向
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public) 的連結；**在應用程式底部顯示 aGoldenHub 欄位**（預設關閉）會新增一個瀏覽這些應用程式的欄位。兩者都是
  純連結：直到您點擊其中一個連結，才不會載入或傳送任何內容。

這是程式碼中完整的地址列表。沒有帳戶、廣告、分析或日誌伺服器。您新增的金鑰會保留在您的裝置上（已加密），並且僅發送到它所屬的服務；該服務的收費記在您在那裡的自己的帳戶上。

## 彈出視窗和命令視窗

每個問題和訊息都是應用程式自己的彈出視窗，具有其獨特的外觀。 命令視窗僅在兩種情況下顯示，且應用程式內彈出視窗會先告知其作用：在更新安裝時（**更新至 v…**、**強制更新** 或 **按下「檢查更新」時立即安裝**：Windows 自身的命令提示字元會等待應用程式關閉，將新版本置換舊的 .exe 檔案，重新開啟應用程式並自行關閉），以及在「危險區域」中進行 **重置應用程式** / **解除安裝** 操作（在應用程式關閉後完成任務）。

**強制關閉**（當您開啟第二個副本時，而第一個副本已開啟時提供）：如果開啟的副本以系統管理員身分執行，且 Windows 拒絕關閉它，則會出現彈出視窗告知您並先詢問。 只有在按下 **是** 之後，應用程式才會一次性啟動 Windows PowerShell，且不顯示視窗，以向 Windows 請求系統管理員權限（Windows 會顯示其自身的提示），然後關閉該副本；不會執行任何其他操作。 **否** 將保持所有設定不變。

**確認退出…?** 提示（當 **退出前詢問** 已開啟時）有一個 **不再詢問** 核取方塊：勾選它並按下 **退出** 會關閉 **退出前詢問**，而「設定」則可將其重新開啟。 沒有其他彈出視窗具有此核取方塊；「危險區域」以及任何移動或刪除檔案的操作都會每次詢問。

## 親自驗證

- **程式碼：** 應用程式執行的所有內容都位於此儲存庫中 (`desktop/` 和 `ui/` 適用於 Windows 和 Linux，`android/` 適用於 Android)。
- **由 GitHub 建置：** 每個版本都是由此程式碼的 GitHub Actions 建置的 ([`.github/workflows/build.yml`](.github/workflows/build.yml))，在 GitHub 自己的機器上；沒有任何手動上傳。每個版本都會命名提交並連結到確切的建置。
- **簽署證明：** GitHub 會簽署記錄，顯示哪個建置產生了每個檔案。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 和 VirusTotal：** 每次發布都會列出每個文件的 SHA-256 並鏈接到其 VirusTotal 掃描（約 70 個防毒引擎）。
- **防毒警告：** 少數防毒引擎可能會標記 Windows `.exe`，因為它會下載並安裝其他應用程式並自行更新。其構建證明和上方的 SHA-256 表明它正是 GitHub 從此程式碼構建的文件。已回報誤報。
- **沒有日誌伺服器：** 此應用程式沒有任何地址可以發送日誌或報告。
- **Android 簽名金鑰** 僅屬於 aGolden 公開版本；其證書名稱沒有指定任何人 (`CN=aGolden public edition`)。
- **自行構建：** 分支儲存庫並執行 *Build apps* 工作流程，或在您的電腦上：

  Windows (Node.js 22)：

  ```
  cd desktop
  mkdir web & copy ..\ui\index.html web\index.html
  npm install
  npm run dist
  ```

Linux (Node.js 22)：

  ```
  cd desktop
  mkdir -p web && cp ../ui/index.html web/index.html
  npm install
  npm run dist:linux
  ```

Android (JDK 17、Android SDK、Gradle 8.9)：

  ```
  cd android
  gradle :app:assembleRelease
  ```

## 移除它

> ⚠️ **重置應用程式** 和 **解除安裝** 無法撤銷：它們會刪除應用程式找到您的應用程式的位置、更新日誌、設定和您的金鑰。它安裝的應用程式會保留，直到您解除安裝它們，備份的副本也是如此（`Backups` 以及您選擇的位置）：如果您想刪除它們，請自行刪除。

**從應用程式內：** 設定 → **危險區域**（深紅色，摺疊直到您展開它）。按下按鈕 3 次，然後應用程式會再次詢問並顯示哪些內容會被刪除以及哪些內容會保留；除非您說「是」，否則不會發生任何情況。

- **重置應用程式** 會清空其 `Settings` 資料夾並重新開啟它。
- **解除安裝** 會移除其 `Settings` 和 `bin`、快捷方式以及 Windows 開機啟動項目（Linux：登入時），然後會告訴您
  .exe 檔案的位置（只有當它位於自己的資料夾內時才會被刪除；否則請自行刪除）。它安裝的應用程式會保留。在 Android 上，解除安裝會開啟 Android 自己的解除安裝畫面。

**手動移除：**

**Windows：** 關閉它（包括從工作列通知區域），然後刪除您放置的 `aGoldenHub.exe`，接著刪除 `C:\Users\<you>\aGolden\aGoldenHub`
以及 *開始選單 → aGolden* 資料夾（如果您想移除其設定和快捷方式）。它安裝的應用程式會保留，直到您解除安裝它們（從 Hub 內，或透過刪除 `C:\Users\<you>\aGolden` 中的其資料夾，或針對較舊的安裝，刪除 `%LOCALAPPDATA%\Programs\<App>`）。
**更新全部** 會先更新 aGoldenHub 本身。設定中包含更新日誌（最近 500 行，**清除日誌**）。

**Linux：** 關閉它（包括從工作列通知區域），然後刪除 `aGoldenHub.AppImage`，接著刪除 `~/aGolden/aGoldenHub`。它安裝的應用程式會保留在
`~/Applications` 中，直到您解除安裝它們。如果您開啟了 *登入時啟動*，請先關閉它（或刪除其在 `~/.config/autostart` 中的檔案）。儲存在系統金鑰圈中的金鑰會保留在那裡，直到您使用桌面金鑰圈應用程式移除它。

**Android：** 像解除安裝任何應用程式一樣解除安裝它（長按其圖示 → 解除安裝）；其資料也會隨之刪除。

## Notes

- Windows 10 / 11 (64 位元), Linux (64 位元) 和 Android 10 或更新版本。
- 使用排序預設為關閉，直到您啟用它；在 Android 上，它還需要 *使用權限*。
- 這是一個個人專案，按原樣提供，不提供任何保固。
- 發現錯誤了嗎？[提交 Issue](../../issues/new/choose)（請勿包含個人資訊）。 發現安全問題了嗎？請參閱 [SECURITY.md](.github/SECURITY.md)。在應用程式中：**設定 → 提出建議或回報錯誤**（會開啟此頁面；應用程式本身不傳送任何內容）。

## 有哪些變更

請參閱 [CHANGELOG.md](CHANGELOG.md)。每次發布也會列出自前一次發布以來變更的文件，並提供連結至逐行比較。

## 授權條款

[MIT](LICENSE)。

## About

所有 aGolden 應用程式集中在一處，適用於 Windows、Linux 和 Android：了解已安裝的應用程式、版本資訊、最新消息，並可一鍵安裝、開啟、更新或解除安裝。無需帳戶，不追蹤任何資料。

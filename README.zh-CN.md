<!-- source-sha256: 5b194855e9f6d04d140ea80881d65b3c5ddb5d01d87850e3667da242b1fc9f0b -->
> 本页面为机器翻译，可能存在错误。以英文页面为准：[README.md](README.md)

<p align="center"><img src="docs/screenshots/banner.png" alt="aGoldenHub" width="100%"></p>

# aGoldenHub

在一个地方管理所有 aGolden 应用，支持 Windows、Linux 和 Android：查看已安装的应用、版本信息、最新版本，并一键安装、打开、更新或卸载任何应用。

免费且开源。下载内容由 GitHub 根据此仓库中的代码构建，您可以自行验证（请参阅 [自行验证](#checking-it-yourself)）。

## Languages

[English](README.md) · [Français](README.fr.md) · [Español](README.es.md) · [Deutsch](README.de.md) · [Português (Brasil)](README.pt-BR.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Русский](README.ru.md) · [Українська](README.uk.md) · [Türkçe](README.tr.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

15 种语言：英语、法语、西班牙语、德语、葡萄牙语（巴西）、意大利语、荷兰语、波兰语、俄语、
乌克兰语、土耳其语、日语、韩语、简体中文和繁體中文。除了英语之外，所有语言都是使用本地 AI 模型翻译的，然后
进行了检查：少数行可能仍然是英文，或者读起来可能有些生硬。欢迎提交更正（打开 issue）。

应用会以您设备的语言打开（如果有），否则将以英语打开。**设置 → 语言** 可以随时更改它：一个可以折叠的菜单，带有搜索框，每种语言都以其自身名称书写。所有文本都在应用本身中 (`ui/lang/`)：没有任何内容在线翻译，也没有任何内容被下载。

## 特别感谢

- **Leyley** ([@ThatGirlLeyley](https://github.com/ThatGirlLeyley)): 人工智能，测试与创意
- **ryuuko-kryoto** ([@ryuuko-kryoto](https://github.com/ryuuko-kryoto)): 人工智能，测试与创意
- **licorecoil** ([@licorecoil](https://github.com/licorecoil)): 人工智能，测试与创意
- **paranoid.K** ([@ParanoidKryoTo](https://github.com/ParanoidKryoTo)): 人工智能，测试与创意

## 预览

<table>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-apps-dark.png"><img src="docs/screenshots/hub-apps-dark.png" width="420" alt="Your apps (one opened on the right)"></a><br><b>您的应用（右侧打开了一个）</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-apps-light.png"><img src="docs/screenshots/hub-apps-light.png" width="420" alt="Light theme"></a><br><b>浅色主题</b></td></tr>
<tr><td align="center" valign="top"><a href="docs/screenshots/hub-settings-dark.png"><img src="docs/screenshots/hub-settings-dark.png" width="420" alt="Settings"></a><br><b>设置</b></td><td align="center" valign="top"><a href="docs/screenshots/hub-phone-amoled.png"><img src="docs/screenshots/hub-phone-amoled.png" width="220" alt="On Android (AMOLED)"></a><br><b>在 Android (AMOLED) 上</b></td></tr>
<tr><td align="center" valign="top" colspan="2"><a href="docs/screenshots/hub-update-dark.png"><img src="docs/screenshots/hub-update-dark.png" width="420" alt="Check for updates"></a><br><b>检查更新</b></td></tr>
</table>

<sub>截图就是应用本身，由此代码制作，并使用一份虚构的应用列表启动（哪些已安装、它们的版本、有何新功能）：其中没有任何内容来自真实的电脑，路径显示为 `C:\Users\You\…`。手机图片是同一页面在手机尺寸下的 Android 外观。</sub>

## 首次启动

首次打开 (以及更新后的一次)，一个简短的 **开始设置** 会每次几个地浏览每个设置。除非您更改它，否则没有任何更改；**跳过开始设置** 会保持所有设置不变，而 设置 → 开始设置 → **重新运行开始设置** 会再次显示它。**退出前询问** (设置，关闭) 会使关闭按钮和退出选项首先询问。

## 它能做什么

- **所有 aGolden 应用在一个列表中：** [aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public)，[aGoldenSpecs](https://github.com/SirGoldenTaco/agoldenspecs-public)，[aGoldenNoise](https://github.com/SirGoldenTaco/agoldennoise-public) 和 [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public)，以及 [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)，[aGoldenFinder](https://github.com/SirGoldenTaco/agoldenfinder-public)，[aGoldenReaction](https://github.com/SirGoldenTaco/agoldenreaction-public)，[aGoldenEditor](https://github.com/SirGoldenTaco/agoldeneditor-public)，[aGoldenConverter](https://github.com/SirGoldenTaco/agoldenconverter-public)，[aGoldenGIF](https://github.com/SirGoldenTaco/agoldengif-public)，[aGoldenCapture](https://github.com/SirGoldenTaco/agoldencapture-public) 和 [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) 在 Windows 和 Linux 上，显示您拥有的版本和最新版本。还有 [aGoldenNovelMaker](https://github.com/SirGoldenTaco/agoldennovelmaker-public) 和 [aGoldenCOF](https://github.com/SirGoldenTaco/agoldencof-public)（Windows）。
- **一键操作：** 安装、打开、更新、卸载，以及链接到每个应用的 GitHub 页面。在 Windows 和 Linux 上，**打开文件夹**和**文件**在已安装应用的卡片上打开其安装文件夹和文件文件夹。
- **以磁贴显示您的应用：** 一个搜索框（名称和描述；**Esc** 清除）和筛选：**所有应用**、**更新**、**正在运行**、**已安装**、**未安装**。绿点表示应用正在运行，**↑** 表示应用有更新。单击磁贴会显示该应用的详细信息和按钮（在电脑上显示在右侧；**✕** 或 **Esc** 关闭）；双击会打开已安装的应用。
- **首次启动：** 在 aGoldenHub 询问 GitHub 之前，会显示一行文字 *请检查更新以查看您可以安装的内容*（Android：*向下滑动…*）。不会自行询问任何内容。
- **磁贴的顺序：** 首先是 aGoldenHub，然后是当前正在运行的应用，然后是您其他已安装的应用（最后使用的排在前面），然后是未安装的应用，最后是无法在此设备上安装的应用。“最后使用”仅指此计算机已经显示的内容：每个应用上次保存其窗口位置的日期（其自身的 `window.json` / `tray.json`，仅读取），自 aGoldenHub 启动以来打开的应用（保存在内存中，未保存），以及，仅在开启 *按使用频率对应用排序* 时，之前从这里打开的应用和最后一个在前台显示的应用程序。
- **排序（Windows 和 Linux）：** 搜索旁边的 **排序** 菜单可将磁贴按 **默认顺序**（见上）、**A–Z**、**最近使用** 或 **最常使用** 排列（只有开启 *按使用频率排序我的应用* 时才统计“最常使用”，否则与“最近使用”相同）。aGoldenHub 始终排在第一，这台设备会记住你的选择。
- **打开应用：** 它的磁贴或按钮会闪烁金色并显示 **正在打开 aGoldenX！**，直到它运行（如果应用已经运行，则将其带到前台并显示 **aGoldenX 已打开**）。如果 15 秒后未运行，或在 Windows 管理员提示中选择“否”：它会显示相应信息（*启动失败*，*在 Windows 提示中取消*）。只有此电脑会被询问哪些程序可以运行；没有任何内容会在线发送。
- **检查更新：** 一次检查所有应用（Windows：顶部按钮；Android：向下滑动），并显示找到的内容，包括 **更新全部** 和 **稍后**。除非您按下 **更新全部** 或应用的 **更新** 按钮，否则不会下载任何内容，除非您开启 *当我按下检查更新时立即安装*（设置 → 更新，关闭）。
- **更新屏幕：** 在应用更新时，时间轴会显示检查的内容以及每个应用下载和安装的过程，包括 **停止到此应用**、**重试**（针对未更新的应用），以及 **返回应用列表**。*自动关闭更新屏幕*（设置 → 更新，关闭）会在您设置的秒数后关闭它，仅当一切顺利完成时。
- **无法关闭的应用**（以管理员身份运行，或自行重启）仍然可以更新、卸载、停止或强制关闭：Hub 首先会通过该应用自己的 `Settings` 文件夹中的一个小注释文件 (`quit.txt`) 询问它是否退出，然后结束它，只有在失败时才会询问 Windows 以管理员权限结束它（一个 Windows 提示；**否** 会让它继续运行）。在更新之前打开的应用会在更新之后再次打开。
- **每次下载都会进行检查：** 它的 SHA-256 必须与 GitHub 列出的该版本的 SHA-256 匹配，否则将不会安装。
- **应用安装位置（Windows）：** **安装** 首先会询问位置（Windows；在 Linux 上，应用会安装到 `~/Applications`，每个应用将其设置和文件保存在 `~/aGolden/<app>`）：默认情况下是您自己的 Windows 帐户文件夹，`C:\Users\<you>\aGolden\<app>`（应用的 .exe 文件位于那里，其 `Settings` 和 `Files` 位于其旁边），或 **选择其他文件夹…**，并带有未选中的复选框 *在我的桌面上放置快捷方式*（您上次的选择会被记住）。只有您的帐户可以打开 `C:\Users\<you>\aGolden`（就像您用户文件夹的其余部分一样），因此共享电脑上的每个帐户都有自己的应用。**设置 → 将新应用安装到** 选择默认文件夹。您选择的文件夹保留其自身的权限：直接在驱动器上创建的文件夹（`C:\`、`D:\`）可以被电脑上的每个帐户打开，因此如果 aGoldenHub 在那里找到新的空文件夹，它会将其打开到您的帐户中（使用 Windows 自身的 `icacls.exe`）。您选择的现有文件夹如果其他帐户可以打开，也会让您的应用及其文件对它们开放。已经安装在其他位置的应用（例如 `%LOCALAPPDATA%\Programs`，来自早期版本）将保留在那里并进行更新。
- **移动到自己的文件夹：** 它的 .exe 位于其他位置的应用会显示 **移动到自己的文件夹**：只有在您按下它（并在弹出的窗口中确认 **从** 和 **到**）后，它的 .exe 才会移动到 `C:\Users\<you>\aGolden\<app>`，其快捷方式和“开机启动”也会跟随，并且如果旧文件夹为空，则会被删除。aGoldenHub 可以对自身执行相同的操作（然后从新文件夹重新启动）。没有 .exe 会在未经确认的情况下移动。
- **其他应用没有命令窗口：** 安装或更新另一个应用时，aGoldenHub 会复制新的 .exe 文件本身（不会启动其他任何内容）。只有更新 aGoldenHub 本身才会显示一个小的命令窗口几秒钟（Windows 自身的命令提示符在关闭后将新的 aGoldenHub.exe 放在原位，然后再次打开它）；它的弹出窗口会首先说明这一点。
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app)** 在 Windows 上是一个 .exe 文件，与其他应用一样。
- **在 Linux 上：** 应用会安装到 `~/Applications`（您自己的文件夹，无需管理员权限）。可选（关闭）：*将应用添加到应用菜单*（每个应用在 `~/.local/share/applications` 中有一个小的 `.desktop` 文件）。
- **更新通知（可选）：** 默认关闭，直到您开启 *通知我有关更新*；每天检查几次，在 Windows 上来自托盘。
- **互联网默认关闭。** 首次打开 Hub 时，设置 → AI/互联网 → **互联网** 是关闭的：它会显示此设备上已安装的内容，而检查、安装和更新会提示 *此应用中的互联网已关闭*，直到您开启它。再次关闭它时，会先列出它将停止的所有内容。不受它影响的：*通知我有关更新*（设置 → 常规，单独的开关，关闭）。在 Android 上，关闭互联网也会停止它。
- **✨ 有何新功能（可选）：** 由您选择的 AI 以通俗易懂的方式说明更新的内容。内容会保留下来供您重读：在应用的磁贴上，以及“设置 → 更新”中（Hub 保留最近 5 次，其他应用各保留最近 3 次）。*更新后自动读取新功能*（设置 → 常规，关闭）：无需按下，每次更新后读取一次。
- **AI 默认为关闭。** 设置 → AI/互联网 → **由谁回答 ✨** 默认为 **关闭**：所有 ✨ 按钮都不显示，并且没有任何内容会发送到 AI。可选项：**Claude**（您自己的 Claude API 密钥）、**OpenRouter**（您自己的 OpenRouter 密钥；免费或付费模型）、**其他服务**（您输入的任何 OpenAI 兼容地址和密钥）以及 **在此电脑上 (Ollama)**（此电脑上的模型：不会有任何内容离开它）。互联网关闭时，只有 Ollama 可以回答。
- **备份（可选，关闭）：** 设置旁边的保存图标。Hub 设置的副本（其设置文件和页面自身的设置；您的密钥仅包含在用密码锁定的副本中）会保存到您选择的位置：**文件夹**（OneDrive、Google Drive 或 Dropbox 文件夹也可以）、**U 盘**（插入时复制）或 **WebDAV / Nextcloud**（您输入的地址；仅在互联网开启时）。**每次更改**、**每天一次** 或 **仅在我按下时**；每个位置保留最近 10 个副本，并且每个副本也会保存在 `C:\Users\<you>\aGolden\aGoldenHub\Backups` 中。**用密码锁定**：副本会被加密（AES-256-GCM，密钥由 scrypt 从您的密码生成）；密码无法找回。**比较** 会显示副本将更改的内容，**恢复** 会将其还原（会先为当前状态制作一个副本）。每个副本使用虚构的标签（例如 *PC 4F2A*）来命名设备，从不使用您电脑的名称。在 Android 上，它在设置中：副本保存在应用内、您选择的**文件夹**（也可以是 SD 卡或 U 盘）或 **WebDAV / Nextcloud** 上。
- **触摸屏：** 向左或向右滑动可切换标签页。
- **按使用频率对应用排序（可选，关闭）：** 记录 aGoldenHub 运行时哪个应用在前台，以及您从这里打开哪些应用，仅在此电脑上，以便将您最常用的应用放在最前面（请参阅 *它会触及什么*）。**关闭：不会记录任何内容**，并且之前记录的内容会被忘记；列表将保持字母顺序，并且顶部的磁贴将按上述方式工作。
- **以管理员身份运行（可选，Windows，关闭，每个应用）：** 仅针对那些从中受益的应用；其他应用会显示 **以管理员身份运行没有好处！**。首次开启会打开 aGoldenHub 自己的弹出窗口：**以管理员身份，<app> 还可以：** 以及该应用的列表，然后说明其含义（对电脑的完全访问权限，Windows 会询问每次）。只有 **开启它** 才会开启它（**取消**、**✕** 和 **Esc** 会让它保持关闭）。然后 aGoldenHub 会使用 Windows 的 *以管理员身份运行* 提示打开该应用，每次；**否** 会让它关闭。仅当从 aGoldenHub 打开时。卸载应用会清除它，并且新的安装将从不带它的状态开始。仅针对真正需要它的应用开启它。在磁贴视图中，设置为以管理员身份打开的应用会显示一个金色的 **Admin** 标记；已安装但未设置为以管理员身份打开的应用会显示相同的灰色标记。

  | App | 作为管理员时，它还可以 |
|---|---|
| [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) | 快速读取驱动器（整个 NTFS 驱动器的文件表，用于空间和查找）；清理 Windows 临时文件、Windows 更新下载、传递优化缓存、完整内存转储、NVIDIA 驱动程序安装残留以及 Windows 旧设置日志；读取只有管理员才能打开的文件夹 |
| [aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) | 开启或关闭游戏的崩溃转储，检查驱动器健康状况和修复网卡，无需 Windows 每次询问 |
| 其他所有应用 | 从管理员权限无法获得任何优势！ |

- **Android 上的 Root 权限（可选，关闭）：** *无需提示安装* 在没有 Android 提示的情况下安装；*自动更新我的应用* 在后台保持应用最新。除了您启动的检查的 *立即安装* 之外，这是更新自行安装的唯一方式。
- **开始菜单快捷方式（可选，关闭，Windows）：** *在安装应用时添加开始菜单快捷方式*。关闭：使用 **打开** 从 Hub 打开您的应用。
- **干净卸载：** 移除应用的 .exe、其 `Settings` 和辅助程序 (`bin`)、其开始菜单和桌面快捷方式以及其“随 Windows 启动”条目。 除非您勾选 *同时删除我的已保存文件（N 个文件，X MB）*（默认未勾选，仅在存在已保存文件时显示），否则其已保存的 **文件** 将保留；它保存在您选择的文件夹中的文件始终保留。 ⚠️ 卸载无法撤销：它会删除应用在设置中保存的内容，例如 [aGoldenMeme](https://github.com/SirGoldenTaco/agoldenmeme-public) 的草稿和我的表情包，[aGoldenTimer](https://github.com/SirGoldenTaco/agoldentimer-public) 的计时器和闹钟，或 [aGoldenStorage](https://github.com/SirGoldenTaco/agoldenstorage-public) 的已保存扫描。
- **您的外观：** 浅色、深色和 AMOLED 主题、文本大小；最小化/关闭到系统托盘和 *随 Windows 启动*（Linux：*当我登录时启动*），全部关闭。 在 Linux 上，托盘图标需要 AppIndicator 支持（在 GNOME 上，一个扩展）。
- **设置 → 日志（Windows 和 Linux）：** Hub 只在这台电脑上保存一份自身错误的简短列表，帮助找出问题所在：其 `Settings` 文件夹中的 `logs\errors.txt`，最多 512 KB，另加一个旧文件。不会发送任何内容。**导出我的日志…** 会先去掉个人信息（你的用户名、这台电脑的名称、你的主文件夹、电子邮件和网络地址、密钥）再保存副本，并在保存前让你查看。**删除日志** 会清空它，重置也会。
- **设置 → 应用所在位置（Windows 和 Linux）：** aGoldenHub 自身的 `.exe`（AppImage）所在之处。**显示** 打开其文件夹；**移动…** 将它复制到你选择的文件夹，你确认后从那里重新启动。“随 Windows 启动”以及桌面、开始菜单和任务栏上的快捷方式都会跟着过去，新副本运行后旧文件会被删除。它的设置留在原处。

**一切都从关闭状态开始。** 您第一次打开设置中的每个开关都是关闭的（互联网也是，AI 为关闭），并且该应用在您开启互联网并按下任何内容之前不会在线。 主题会遵循您设备的浅色/深色设置，直到您选择一个。

## 下载并运行

### Windows 10 / 11 (64 位)
1. 从 [最新发布](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) 下载 **`aGoldenHub.exe`**。
2. 运行它。无需安装。
3. 该文件未进行代码签名（每年都需要为此付费），因此 Windows 可能会显示 *"Windows 保护了您的电脑"*：点击 **更多信息 → 仍然运行**。为了确保该文件确实是由此代码构建的，请参阅 [自行检查](#checking-it-yourself)。

### Linux (64 位)
1. 从 [最新发布](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) 下载 **`aGoldenHub.AppImage`**。
2. 使其可执行：右键单击 → 属性 → 允许将文件作为程序执行，或 `chmod +x aGoldenHub.AppImage`。
3. 打开它。无需安装，不需要管理员权限。可以将其保存在任何位置，例如 `~/Applications` 文件夹中，与它安装的应用程序一起。如果无法打开，请从终端启动它以查看原因；某些系统需要 FUSE 2 来运行 AppImages（Ubuntu 24.04 或更新版本：`sudo apt install libfuse2t64`）。

### Android 10 或更高版本
1. 从您的手机上的 [最新版本](https://github.com/SirGoldenTaco/agoldenhub-public/releases/latest) 下载 **`aGoldenHub.apk`**。
2. 打开它，并在 Android 询问时允许您的浏览器安装应用。
3. 安装。更新仅从此仓库获取。

`.exe` 和 AppImage 可以在您放置它们的任何文件夹中运行，并且您可以随时移动它们：应用保存的内容在其自己的文件夹中 (请参阅 [它保存的位置](#where-it-keeps-things))，绝不在其旁边。

## 它将内容存储于何处

- **Windows:** 应用保存的所有内容都在您 Windows 帐户的一个文件夹中，`C:\Users\<you>\aGolden\aGoldenHub`：
  `Settings`（其列表、设置、更新日志、GitHub 为每个应用上次回复的内容（最新版本、下载链接）、达到 GitHub 每小时限制的时间（如果达到）、您设置为 *以管理员身份运行* 的应用、您的安装文件夹和桌面快捷方式选择、您添加的密钥，以及仅在使用排序时才有的使用数据），`Backups`（仅在您使用备份时），以及，如果应用需要辅助程序，`bin`（在每次启动前都会对其
  SHA-256 进行检查；没有任何程序从临时文件夹运行）。只有您的帐户可以打开它，因此共享电脑上的每个帐户都有自己的文件夹。
- **Linux:** 相同，位于 `~/aGolden/aGoldenHub`。
- **Android:** 设置和密钥保留在应用内部。
- **.exe（或 AppImage）可以位于任何文件夹中**，您可以随时移动它：没有任何内容依赖于它的位置。它永远不会
  自行移动。
- **从早期版本迁移而来:** 其设置将从 `%APPDATA%\aGoldenHub` (Linux `~/.config/aGoldenHub`) 迁移到此处一次；
  只有在复制检查通过后才会删除旧文件夹。早期版本使用的仍然包含
  文件的文件文件夹将继续使用（没有任何内容自行移动）。
- **密钥和密码（您的 AI 密钥，以及 WebDAV 和备份密码）以加密方式保存:** 在 Windows 上使用 Windows 帐户的保护（DPAPI），在 Linux 上使用
  系统密钥环（如果没有密钥环：仅在应用运行时，因此您下次需要重新输入），在 Android 上使用 Android 密钥库。
  早期版本中以纯文本保存的密钥将在首次读取时进行加密。

## 它在您的电脑上涉及的内容

### Windows
| | |
|---|---|
| **读取** | 仅当 *按使用频率排序我的应用* 开启时：程序名称显示在前面，每 30 秒（仅计算 aGolden 应用内的时间）。正在运行的程序列表（用于显示哪些 aGolden 应用已打开）。桌面、下载和文档，深度为一层，仅查找 aGolden 应用的 `.exe` 名称。这些 `.exe` 文件中标记的版本号。每个 aGolden 应用自己的 `window.json` / `tray.json` 中的日期（仅日期），用于确定磁贴的顺序。 |
| **写入** | 在另一个 aGolden 应用自己的 `Settings` 文件夹中写入一个小提示文件，仅在你对该应用采取行动时：`quit.txt`（要求其退出，用于更新、卸载、停止或强制关闭）或 `raise.txt`（要求已打开的应用移到前面）。该应用在读取提示文件时删除它；Hub 删除未被处理的提示文件。`C:\Users\<you>\aGolden\aGoldenHub\Settings`（其列表、设置、你设置为 *以管理员身份运行* 的应用、如果你添加了密钥，则为加密的密钥，以及，**仅在使用频率排序开启时**，你从这里打开的应用以及每个 aGolden 应用每天的使用分钟数，持续 60 天；如果关闭，则不保存任何使用情况信息，并删除早期版本保存的信息）。你安装的应用会进入 `C:\Users\<you>\aGolden\<App>`（或 *安装新应用到* 文件夹中）；快捷方式在 *开始菜单 → aGolden* 中，仅当你开启该选项时。仅在备份开启时：其副本保存在 `C:\Users\<you>\aGolden\aGoldenHub\Backups` 以及你选择的文件夹或 U 盘中。 自身的简短错误列表（设置 → 日志）存放在 `Settings\logs`，只在这台电脑上，从不发送。 |
| **对 Windows 的更改** | 仅当你开启 *开机启动* 时：在你的用户启动列表中添加一个条目。卸载应用会删除该应用自己的启动条目和快捷方式。仅当你选择一个驱动器上的全新空文件夹作为 *安装新应用到* 文件夹时：其权限设置为仅你的帐户 (`icacls.exe`)。 仅当你按下 *应用所在位置 → 移动…* 并确认时：aGoldenHub 的 `.exe` 被复制到你选择的文件夹，其开机启动项和指向它的快捷方式（桌面、开始菜单、任务栏）改为指向新副本，旧文件被删除。 |
| **开始菜单项** | 应用第一次显示通知时，Windows 会为它建立一个开始菜单项。应用每次启动时都会检查该项（以及固定到任务栏的副本）是否打开您保留的 `.exe`，这样更新后图标和该项仍然有效。开始菜单中的其他内容不会被改动。 |
| **启动的程序** | 你打开的应用。它自己的辅助程序 `aghelper.exe`（列出正在运行的程序，关闭一个应用，并且，仅当该应用的 *以管理员身份运行* 开启时，通过 Windows 的 *以管理员身份运行* 提示打开它）。`icacls.exe`（仅针对驱动器上的新文件夹，如上所述）。Windows 自己的 `taskkill.exe` 通过 PowerShell 的 *以管理员身份运行*，仅当你要更新、卸载、停止或强制关闭的应用无法通过其他方式关闭时（请参阅下文）。 |
| **管理员权限** | aGoldenHub 本身从不以管理员身份运行。Windows 提示仅在两种情况下出现：*以管理员身份运行*（关闭，每个应用）每次会通过它打开该应用；以及当你要更新、卸载、停止或强制关闭的应用无法通过其提示文件或结束进程来关闭时，Hub 会请求一次结束它（**否** 会让它继续运行并说明）。 |

### Linux
| | |
|---|---|
| **读取** | 仅当开启 *按使用频率排序我的应用* 时：每 30 秒读取一次程序名称，显示在前面。读取正在运行的程序列表（以显示哪些 aGolden 应用已打开）。搜索 `~/Applications`、桌面、下载和文档，深度为一层，仅查找 aGolden 应用的 `.AppImage` 文件名。 |
| **写入** | `~/aGolden/aGoldenHub/Settings`（其列表、设置、如果您添加了密钥则为加密的密钥，以及仅在使用频率排序开启时，每个 aGolden 应用 60 天内的每日使用分钟数）。安装的应用会放在 `~/Applications` 中；应用菜单条目在 `~/.local/share/applications` 中，仅当您开启此功能时。仅在备份开启时：其副本保存在 `~/aGolden/aGoldenHub/Backups` 以及您选择的文件夹或 U 盘中。 自身的简短错误列表（设置 → 日志）存放在 `Settings/logs`，只在这台电脑上，从不发送。 |
| **对您系统的更改** | 仅当您开启 *开机启动* 时：在 `~/.config/autostart` 中创建一个文件，关闭时将其删除。 仅当你按下 *应用所在位置 → 移动…* 并确认时：AppImage 被复制到你选择的文件夹，其自动启动文件改为指向新副本，旧文件被删除。 |
| **管理员权限** | 从不要求。 |

### Android
| | |
|---|---|
| **读取** | 检测已安装的 aGolden 应用。如果授予 Android 设置中的 *使用权限*，则记录每个应用的使用时长。 |
| **写入** | 自己的私有存储空间，以及安装期间下载的 `.apk` 文件。仅在开启备份时：其设置的副本保存在您选择的文件夹中。 |
| **权限** | 网络访问；安装和卸载应用（Android 每次都会询问）；通知（仅在您开启 *通知更新* 时询问）；开机自启动和后台作业（仅用于通知或 root 模式下的 *自动更新*）；使用权限（仅在您授予时）。它只能查看 4 个 aGolden 公开应用。 |
| **Root (可选)** | 仅当您在 root 管理器中允许时：使用 `pm install` 安装更新，这样 Android 不会每次都询问。 |

## 它通过互联网发送什么

**本身:** 什么都不发送。**互联网**（设置 → AI/互联网）默认关闭：在你开启它之前，下面的任何操作都不会发生，除了 *通知我有关更新*（如果你开启了它；它有自己的开关）。互联网开启后，它仅在你按下 *检查更新* (Windows 和 Linux) 或下拉 (Android) 时，或者如果你开启 *通知我有关更新*，则每天检查几次。除了：在你启动检查后立即，如果 *我按下检查更新时立即安装* 开启；以及在 Android 上拥有 root 权限且 *自动更新我的应用* 开启的情况下，没有任何东西会自动安装。在 Android 上，*通知我有关更新* 也会等待互联网开启。只有开启 *更新后自动读取新功能* 时，才会自动读取新功能。

- **在 Windows 上，** 内置拼写检查器已关闭，因此应用打开时不会下载任何拼写词典。

其他所有操作仅在你使用该功能时发生：

- **更新检查：** 在 Windows 和 Linux 上，它从 `github.com` 上该应用的发布页面读取每个应用的最新版本（“最新发布”地址），并仅针对版本发生更改的应用向 `api.github.com` 请求文件的链接、大小和 SHA-256。在 Android 上，它每次都向 `api.github.com` 请求。这些应用是 aGolden 公共仓库（`agolden…-public` 仓库，以及 Windows 上的 `agoldendiagnose-app`）。无需帐户，无需令牌。GitHub 限制没有帐户发出的请求（每网络地址每小时 60 次）；达到限制时，Hub 会显示，并告知再次尝试的时间。
- **安装 / 更新 / 更新全部：** 从其 GitHub 发布版下载该应用的 `.exe`、`.AppImage` 或 `.apk`（发布版在 `github.com` 上的下载链接，或 `api.github.com` 提供的链接；然后 GitHub 从其文件主机 `githubusercontent.com` 地址发送文件），仅在你按下时（或在你启动检查后立即，如果 *立即安装* 开启）。在使用之前，会检查其 SHA-256 是否与 GitHub 的 SHA-256 匹配。
- **✨ 有什么新功能 (可选，AI 默认为关闭)：** 从 GitHub 获取你的版本与最新版本之间的更改列表（提交消息），并将其发送到你选择的 AI：`api.anthropic.com`（Claude，你的密钥）、`openrouter.ai`（OpenRouter，你的密钥）、你输入的地址（其他服务，你的密钥）或 `127.0.0.1:11434`（此电脑上的 Ollama：不会有任何内容离开它）。开启 *更新后自动读取新功能*（默认关闭）时，每次更新后也会自动进行一次，无需按下；如果 AI 为关闭，则只询问 GitHub，并原样显示说明。
- **设置 AI：** 模型列表来自 `openrouter.ai`、你输入的地址（其 `/models`）或此电脑上的 Ollama；**测试连接** 会向你选择的服务发送一个简短的问题。
- **备份到 WebDAV / Nextcloud（可选，关闭）：** 每个副本都会使用你的用户名和密码发送到你输入的地址，仅在互联网开启时。

- **aGoldenHub 卡片和栏** (设置 → aGoldenHub)：卡片显示其他 aGolden 公共应用之一，并链接到
  [aGoldenHub](https://github.com/SirGoldenTaco/agoldenhub-public)；**在应用底部显示 aGoldenHub 栏** (默认关闭) 会添加一个遍历这些应用的栏。两者都是
  纯链接：直到你点击其中一个链接，没有任何东西会被加载或发送。

这是代码中完整的地址列表。没有帐户，没有广告，没有分析，也没有日志服务器。你添加的密钥会保留在你的设备上（已加密），并且仅发送到它所属的服务；该服务的收费记在你在那里的自己的帐户上。

## 弹出窗口和命令窗口

每一个问题和消息都是应用自己的弹出窗口，具有其独特的外观。 命令窗口仅在两种情况下显示，并且应用内的弹出窗口会先说明其作用：在更新安装时（**更新至 v…**、**强制更新**或**当我按下检查更新时立即安装**：Windows 自己的命令提示符等待应用关闭，将新版本放置在旧 .exe 文件所在的位置，再次打开应用并关闭自身），以及在危险区域中进行 **重置应用** / **卸载** 操作时（在应用关闭后完成任务）。

**强制关闭**（当您打开第二个副本而一个副本已打开时提供）：如果打开的副本以管理员身份运行，并且 Windows 拒绝关闭它，则会显示一个弹出窗口并首先询问。 只有在按下 **是** 之后，应用才会启动 Windows PowerShell 一次，不显示窗口，以向 Windows 请求管理员权限（Windows 会显示其自身的问题）并关闭该副本；不会运行其他任何程序。 **否** 会保持所有内容不变。

**退出 …？** 提示（当 **退出前询问** 开启时显示）有一个 **不再询问** 复选框：选中它并按下 **退出** 会关闭 **退出前询问**，而设置可以将其重新开启。 没有其他弹出窗口具有此复选框；危险区域以及任何移动或删除文件的操作都会每次询问。

## 自己验证

- **代码：** 应用运行的所有代码都位于此仓库中（Windows 和 Linux 的 `desktop/` 和 `ui/`，Android 的 `android/`）。
- **由 GitHub 构建：** 每个版本都是由 GitHub Actions 从此代码构建的 ([`.github/workflows/build.yml`](.github/workflows/build.yml))，在 GitHub 自己的机器上；没有任何文件是手动上传的。每个版本都会命名提交并链接到确切的构建。
- **签名证明：** GitHub 签署了记录，说明哪个构建生成了每个文件。使用 [GitHub CLI](https://cli.github.com)：

  ```
  gh attestation verify aGoldenHub.exe -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.apk -R SirGoldenTaco/agoldenhub-public
  gh attestation verify aGoldenHub.AppImage -R SirGoldenTaco/agoldenhub-public
  ```

- **SHA-256 和 VirusTotal：** 每个版本都列出了每个文件的 SHA-256，并链接到其 VirusTotal 扫描结果（约 70 个杀毒引擎）。
- **杀毒警告：** 少数杀毒引擎可能会标记 Windows `.exe` 文件，因为它会下载并安装其他应用程序并自动更新。 上面的构建证明和 SHA-256 表明它正是 GitHub 从此代码构建的文件。 误报已提交报告。
- **没有日志服务器：** 该应用程序没有发送日志或报告的地址。
- **Android 签名密钥** 仅属于 aGolden 公开版本；其证书名称不包含任何个人信息 (`CN=aGolden public edition`)。
- **自行构建：** 分叉仓库并运行 *Build apps* 工作流，或在您的电脑上：

  Windows (Node.js 22):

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

Android（JDK 17、Android SDK、Gradle 8.9）：

  ```
  cd android
  gradle :app:assembleRelease
  ```

## 移除它

> ⚠️ **重置应用** 和 **卸载** 无法撤销：它们会删除它找到您应用的位置、更新日志、设置和您的密钥。它安装的应用会保留，直到您卸载它们，备份的副本也是如此（`Backups` 以及您选择的位置）：如果您想删除它们，请自行删除。

**从应用内：** 设置 → **危险区域**（深红色，折叠状态，直到您打开它）。按按钮 3 次，然后应用会
再次询问并显示哪些会被删除，哪些会被保留；除非您说“是”，否则不会发生任何事情。

- **重置应用** 会清空其 `Settings` 文件夹并重新打开它。
- **卸载** 会删除其 `Settings` 和 `bin` 文件夹、快捷方式以及 Windows 启动项（Linux：在登录时），然后会告诉您
  `.exe` 文件位于哪里（只有当它位于自己的文件夹内时才会被删除；否则您需要手动删除）。它安装的应用会保留。在 Android 上，卸载会打开 Android 自身的卸载屏幕。

**手动操作：**

**Windows：** 关闭它（包括从托盘），然后删除您放置 `aGoldenHub.exe` 的位置，然后删除 `C:\Users\<you>\aGolden\aGoldenHub`
以及 *开始菜单 → aGolden* 文件夹（如果您想删除其设置和快捷方式）。它安装的应用会保留，直到您卸载
它们（从 Hub，或通过删除 `C:\Users\<you>\aGolden` 中的文件夹，或对于较旧的安装，删除 `%LOCALAPPDATA%\Programs\<App>`）。
**更新全部** 会最后更新 aGoldenHub 本身。设置中有一个更新日志（最后 500 行，**清除日志**）。

**Linux：** 关闭它（包括从托盘），然后删除 `aGoldenHub.AppImage`，然后删除 `~/aGolden/aGoldenHub`。它安装的应用会保留在
`~/Applications` 中，直到您卸载它们。如果您启用了 *在登录时启动*，请先将其关闭（或删除其在
`~/.config/autostart` 中的文件）。存储在您的系统密钥环中的密钥会保留在那里，直到您使用桌面密钥环应用将其删除。

**Android：** 像卸载任何应用一样卸载它（长按其图标 → 卸载）；其数据会随之删除。

## Notes

- Windows 10 / 11 (64 位), Linux (64 位) 和 Android 10 或更高版本。
- 除非您启用它，否则使用排序功能默认关闭；在 Android 上，还需要 *使用权限*。
- 这是一个业余项目，按原样提供，不提供任何担保。
- 发现错误？[提交问题](../../issues/new/choose)（请勿包含个人详细信息）。 安全问题？请参阅 [SECURITY.md](.github/SECURITY.md)。在应用中：**设置 → 提出建议或报告错误**（会打开此页面；应用本身不发送任何内容）。

## 变更内容

查看 [CHANGELOG.md](CHANGELOG.md)。 每次发布还会列出自上次发布以来更改的文件，并提供指向逐行比较的链接。

## 许可证

[MIT](LICENSE)。

## 关于

所有 aGolden 应用集中在一处，适用于 Windows、Linux 和 Android：了解已安装的应用、版本信息、最新动态，并可一键安装、打开、更新或卸载。无需账户，无追踪。

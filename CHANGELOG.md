<!-- The public changelog entries as published, newest first, kept here so the next release carries them. Entries before 1.12 are on the public repo only. -->

## 2.9.0

**Version 2.9.0: a window of its own, aGoldenCOF joins the list, and two buttons to send an idea or a bug.**

- **New in the list: aGoldenCOF (Windows).** Hosts Cry of Fear co-op and starts single-player, with cheats and the original files one click away. Install, open and update it from here like the others.
- **New window (Windows and Linux).** The app draws its own window now: the name, the menu and the window buttons hang from the frame, in place of the plain title bar. Moving it, resizing it and dragging it to an edge of the screen work as before. The one difference on Windows 11: resting the mouse on the maximize button no longer shows its layout choices; **Win + Z** still does.
- **New: Motion** (**Settings → Display → Motion**): Full, Calm or Off. Buttons light up as the mouse comes near, pages slide the way you go, and pop-ups open from the button you pressed. It starts **Off**, and stays off while your system's own animations are off.
- **New: Settings → Suggest or report a bug.** Two buttons open this app's page on GitHub in your browser, with the app's version and your system filled in. You write and send it yourself; the app sends nothing.
- **Version numbers always have three parts** (2.9.0): the last one goes up for small fixes, the middle one for something new and sizeable, the first one when an app is remade. **What's new** still finds the versions from before.
- **Windows' firewall keeps its answer after an update** (from this version on): every version unpacks to the same folder, so it's asked at most once more.
- **An app's name is whole beside its buttons.** With an update waiting, it was cut to "aGolden…".
- **Clean-up:** doubled lines in Settings and code nothing used any more are gone.

No new internet connections, and every new setting starts off.

## 2.8

**Version 2.8: no more black page on some phones, and the taskbar icons stay.**

- **Fixed on Android: a black page on phones whose Android System WebView is old** (version 114 or before), and sometimes after Android restarted the screen. If yours is black now, the app can't update itself: install this version by hand once.
- **Fixed (Windows): the taskbar icon no longer goes blank after an update.** Windows took the icon from a Start menu entry that pointed at the old version's temporary folder. The entry now follows the .exe you keep, and starts the app again when you click it. Each app fixes its own icon with its next version.
- **Backup on your own server (WebDAV / Nextcloud): your computer and your phone list each other's copies.** Any of them can be compared or brought back. It also keeps only the number of copies you chose there.

No new internet connections, and every new setting starts off.

## 2.7

**Version 2.7: aGoldenNovelMaker joins the list, Backup comes to Android, and a new version opens as the new version.**

- **New in the list: aGoldenNovelMaker (Windows).** Makes visual novels for Ren'Py: a story tree, blocks or code, with the scene beside it. Install, open and update it from here like the others.
- **New on Android: Backup, off.** Copies of the Hub's settings in the app itself, in a folder you pick, or on your own server (WebDAV / Nextcloud). **Compare** shows what's different; **Bring back** puts a copy back.
- **Backup:** one button per copy; Bring back shows first what would change.
- **Fixed (Windows): a new version opens as the new version,** also when an older one is still open. Before, it started the old one again; now it asks to close the older one first and says which version is open.
- **Stop closes more apps the normal way (Windows and Linux).** Stop also really quits an app whose X only hides it next to the clock, so it saves first. You're asked before anything is ended by force.
- **Android in your language:** pop-ups, notifications and error messages that were still in English now show in the language you picked (14 languages).
- **Fixed: the version by the name** could show a number from a sentence about another version.
- **Easier to read:** in the Light theme, the Danger zone and the gold buttons have darker text.
- **Settings say things once:** doubled lines are gone, and AI/Internet says which AI still answers while Internet is off.
- **Android:** the ✕ to clear a search box only shows when there is something to clear.

No new internet connections that start by themselves: Backup goes to your own server only when you set one up. Every new setting starts off.

## 2.6

**Version 2.6: a new look on Android, What's new is kept to read again, and Internet off stops more on Android.**

- **New: What's new is kept.** What ✨ What's new told you about an update stays: on the app's tile, and under **Settings → Updates** (the last 5 for aGoldenHub, the last 3 for each other app).
- **New: Settings → General → Read What's new by itself after an update (off).** On: after each update the Hub asks GitHub what changed, once, and keeps it; with an AI picked, that AI puts it in plain words (with your own key, that can cost a little). With *Tell me about updates* on too, one notification says so. Only while Internet is on.
- **New look on Android.** The page's name on top, flat panels, and Apps and Settings as a bar at the bottom of a phone or down the left side of a tablet. Buttons and filters are bigger to tap, and an app's panel stays readable with very big text. Windows and Linux keep their layout.
- **Android: Internet off now stops everything.** The update check in the background and *Update my apps automatically* (root) went on with Settings → AI/Internet → **Internet** off. Now they wait until it's on again.
- **Fixed: what Internet off stops.** The Hub said that *Check for updates* keeps working with Internet off. It doesn't, also not for the Hub itself, and it now says so.
- **Fixed: an app opened from the Hub while the Hub's Internet was off** kept its own helper programs offline, even with that app's own Internet on (Windows and Linux). Each app now follows only its own switch.
- **Android:** the start setup's buttons are no longer under the tab bar, and lines that are only about a PC are gone.
- **Translations:** lines that were still in English (most of them on Android, like *Pull down to check for updates* and *Install without asking*) now show in the language you picked.
- **Small windows and big text:** the top bar stays on one line (Check for updates and Settings show as icons when there's no room), long pop-ups keep their buttons in view, and the groups in Settings no longer cover the page.

No new internet addresses. Every setting starts off.

## 2.5

**Version 2.5: sort your apps, a local error list, and every line in your language.**

- **New: Sort (Windows and Linux).** A **Sort** menu next to the search: **Usual order**, **A–Z**, **Last used** or **Most used** (Most used counts only with *Sort my apps by how much I use them* on). aGoldenHub stays first, and this device remembers your pick.
- **New: Settings → Logs (Windows and Linux).** The Hub keeps a short list of its own errors on this computer only (`Settings\logs`, up to 512 KB), to help find what went wrong. Nothing is sent. **Export my logs…** saves a copy with personal details taken out first and shows it before you save; **Delete the logs** empties it.
- **New: Settings → Where the app is (Windows and Linux).** **Show** opens the folder of the Hub's own .exe (AppImage). **Move…** copies it to a folder you pick and, after you say yes, restarts from there; *Start with Windows* and your shortcuts follow it, and the old file is deleted once the new copy runs.
- **Internet off holds everywhere:** with Settings → AI/Internet → **Internet** off, every request from the Hub, from its window and its pages alike, is checked in one place and refused, and programs it starts are told to stay offline. This PC and your home network still work.
- **Settings search** finds near matches: other word forms, related words (*theme* finds Dark and Look) and small typos.
- **Safer:** a download cut off midway is deleted and refused instead of leaving a broken app behind. Backup's **Bring back** writes only plain settings files, each whole or not at all, and says when one couldn't be brought back.
- **Big text:** Settings → Text size now zooms the window itself, so at 150% and 200% the layouts for narrow windows apply; the top bar and the start setup fit a narrow window.
- **Languages:** about 70 lines that were still in English in every language (Sort, Logs, the ✨ AI chooser, Move…, the install folder, the start setup's step count) are now in all 15 languages.

No new internet addresses. Every setting starts off.

## 2.4

**Version 2.4: Move to its own folder works again, and a better fit on small screens.**

- **Fixed: Move to its own folder (Windows).** In 2.3 the button stopped with an error: part of it was missing from this edition. It works again, for any app and for aGoldenHub itself: only when you press it and say yes, the app's .exe goes to `C:\Users\<you>\aGolden\<app>\`, and its Start-menu, desktop and taskbar shortcuts and its "start with Windows" entry follow it. If you pressed it in 2.3 and got the error: that app was closed and its .exe may have been copied to the new folder, next to the old one. Nothing else was changed; delete the copy you don't want.
- **Small phones and big text:** the name bar at the top fits a narrow screen (a tighter row that wraps; a long name gets smaller instead of running off the screen).
- **Settings → AI/Internet on a narrow window:** the list and "Where it goes" sit one above the other instead of two squeezed columns.
- **Languages:** "Try again" is now in all 15 languages.

No new internet addresses. Every setting starts off.

## 2.3

**Version 2.3: a clearer Uninstall, and a clean-up.**

- **Uninstall (Settings → Danger zone):** the list of what stays on your computer now also shows the Backups folder, when it holds copies, so you know to delete it yourself if you want it gone. Nothing new is deleted.
- **Languages:** the Reset and Uninstall pop-ups are now in all 15 languages (some of their lines were in English).
- **Removed:** three lines of text in the English and French language files that described apps not in this edition. The Hub never showed them.

No new internet addresses. Every setting starts off.

## 2.2

**Version 2.2: Internet and AI choices, Backup, and a new Apps tab.**

- **New: Settings → AI/Internet.** **Internet** starts off: while it's off, nothing goes online (the Hub shows what's installed on this device); turning it off lists what it stops first. Not stopped by it: *Tell me about updates*, which has its own switch (off). **Who answers ✨** starts at **Off** and replaces *Show AI features*: **Claude**, **OpenRouter**, **Other service** (any OpenAI-compatible address) or **On this PC (Ollama)**. New addresses, each only when you pick it: `openrouter.ai`, the address you type, and `127.0.0.1:11434` (Ollama, on this computer).
- **New: Backup (off at first, Windows and Linux).** The save icon next to Settings: copies of the Hub's settings in a folder, on a USB key or on WebDAV / Nextcloud (only while Internet is on), locked with a password if you like (your keys go only into a locked copy); **Compare** and **Bring back**. Every copy is also kept in `aGoldenHub\Backups`. A copy names the device with a made-up label, never your PC's name.
- **New Apps tab:** your apps as tiles with a search and filters, a green dot on the ones running and **↑** on the ones with an update; a click shows an app's details and buttons beside the tiles, a double-click opens it. The Cards, Grid and List views (and their choice in Settings → Display) are gone.
- **Tile order:** aGoldenHub, then the apps running now, then your other installed apps (the one you used last first), then the ones not installed, then the ones that can't be installed on this device.
- **Settings on a wide window:** every group is a card, in 2 or 3 columns, with one search on top, and Updates and the Danger zone across the bottom.
- **Check for updates:** what's happening now stays at the top; a long list scrolls in its own box, with a search and filters.
- **Start setup:** fewer, fuller pages (small groups share a page, groups with nothing to set are left out); Back and Next always in view.
- **Touch screens:** swipe left or right to change tabs (on a phone, also along the tab bar at the bottom).
- **Languages:** the AI/Internet group, Backup and the new Apps tab and update window lines are in all 15 languages (they were in English outside English and French).
- **Nothing highlights** when you double-click or drag in the app; only typed-in fields and the logs can be selected.
- **Fixed:** the name bar said Windows on a Linux computer; the General group in Settings could be hidden on a first start.

New internet addresses only for the AI service or WebDAV address you pick, and only with Internet on. Every setting starts off.

## 2.1

- **Check for updates is now a window over the app** (the app stays visible, dimmed, behind it), with the app's name, icon and version at the top and an **Esc** button (or press Esc). It always fits the screen, also with bigger text: only a long list of steps scrolls inside it, newest step on top. The mouse wheel no longer scrolls the app behind it.
- **Update in the background:** while updates download and install, this button (or Esc) closes the window and the updates go on; a small box in the bottom-right corner shows how far they are, and the window comes back by itself if something goes wrong.
- **New: What went wrong.** When an update fails, the window lists each app that failed with an error code (for example AG-UPD-NET, AG-UPD-DISK) and what happened. **Copy the details** and **Save as a file…** let you send them to whoever helps you; your user name (also a folder name with spaces), the PC's name, e-mail, keys and IP addresses are blanked first (shown as <you>, <pc>, <email>, <key>, <ip>), Save writes only where you choose, and nothing is sent by the app itself.
- **Last check moved:** the time of the last check for updates is now in the left menu, under the list filters, so the app list gets the full width.
- **Languages:** the app now shows itself in 15 languages. It opens in your device's language when it has it, in English otherwise; Settings → Language changes it. Translated with a local AI model and checked; nothing is translated online.
- **Force close asks first:** if you open a second copy and choose Force close while the open copy runs as administrator, a pop-up now says Windows PowerShell would be started once, without a window, to ask Windows for administrator rights, and does it only after **Yes**. Since version 2.0 this step ran without that pop-up (Windows' own administrator prompt still asked first), and the page didn't mention it; the page now does.
- **Top row:** a thin line now sits after the platform name (Windows, Linux…), so the platform isn't taken for a tab. It stays halfway between the name and the first tab, also with bigger text.
- **Fixed: Settings could flicker.** Settings kept redrawing itself: the app rewrote its name and version in the top-left corner after every change on the page, and the rolling aGoldenHub line woke the Settings sections every few seconds. Both now happen only when something really changes, so Settings stays still.

No new internet connections, and every setting stays off.

## 2.0

**Version 2.0: a new look for the whole Hub, and apps that were open are reopened after an update.**

- **New look.** The name, the tabs and Check for updates are in one row at the top. The Apps tab lists your apps as one table, with filters on the left; Settings lists its groups on the left with every setting in one column; nothing folds away except the Danger zone and the language list. On a phone or tablet the tabs are a bar at the bottom with icons, and the apps are an icon grid: tap one for its card.
- **New update screen.** Check for updates now shows a timeline: what was checked, each app as it is downloaded and installed, **Stop after this one**, **Try again** on an app that didn't update, and **Back to the apps**. New switch, **Settings → Updates → Close the update screen by itself** (off at first): when it is on, the screen closes after the seconds you set if everything went through; when it is off, a line under Back says the switch exists.
- **New start setup look.** One group at a time, with a quick review at the end; a group with nothing to set on your device is skipped.
- **Updating, uninstalling, Stop and Force close work on apps that won't close easily** (one running as administrator, or one that restarts itself): the Hub first asks the app to quit by itself through a small note file in that app's own folder, then ends it, and only if that fails, with administrator rights (one Windows prompt you can refuse). No more "restart the PC".
- **An app that was open before its update is opened again afterwards** (as administrator if its card says so).
- **Opening a second copy of an app: Force close** now uses the same steps (ask, end, then administrator rights with one prompt).
- **New: Settings → Show AI features (off at first).** Until you turn it on, nothing about AI shows in the Hub (no ✨ What's new), its AI settings are off, and nothing is sent to an AI.
- **Fixed:** which apps are running only refreshed while the Hub was the window in use; it now refreshes every 5 seconds whenever the Hub is on screen.
- **Android:** an app shows as installed right after you install it from the Hub (before, a few apps only showed after the Hub was reopened).
- **Removed:** unused code (the error-log calls that did nothing in this copy).

## 1.12

- **Fixed: "The download failed (403)" and "GitHub couldn't find this app's releases" after a few checks in an hour.** GitHub counts requests made without an account (60 an hour per network address) and the Hub used 12 per check. On Windows and Linux it now reads each app's newest version from the release page's own address on `github.com`, which is not counted, and asks `api.github.com` only for an app whose version changed. Downloads go through the release's plain download link. If the limit is reached all the same, the Hub says so, with the time to try again, instead of "couldn't find".
- **Android:** the same clear message, and a download that the counted link refuses is tried through the plain release link. The uncounted check comes to Android in a later version.
- **One new address: `github.com`** (the apps' release pages and their download links), next to `api.github.com`. Both are GitHub, used without an account or token. Two things are added to the settings file: each app's plain download link, and the time GitHub's limit ends when it was reached.
- **Removed: unused code about an update key.** Earlier versions could read a key from a file that this public copy never had (`desktop/update-config.json` on Windows and Linux, a build setting on Android) and held two messages about it. That code and those messages are gone; the app asks GitHub without an account, as it always did.

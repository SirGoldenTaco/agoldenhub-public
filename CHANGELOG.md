<!-- The public changelog entries as published, newest first, kept here so the next release carries them. Entries before 1.12 are on the public repo only. -->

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
- **Removed:** unused code: the error-log calls, and code that handled the names of the developer's own copies of the apps. None of it did anything in this public copy.

## 1.12

- **Fixed: "The download failed (403)" and "GitHub couldn't find this app's releases" after a few checks in an hour.** GitHub counts requests made without an account (60 an hour per network address) and the Hub used 12 per check. On Windows and Linux it now reads each app's newest version from the release page's own address on `github.com`, which is not counted, and asks `api.github.com` only for an app whose version changed. Downloads go through the release's plain download link. If the limit is reached all the same, the Hub says so, with the time to try again, instead of "couldn't find".
- **Android:** the same clear message, and a download that the counted link refuses is tried through the plain release link. The uncounted check comes to Android in a later version.
- **One new address: `github.com`** (the apps' release pages and their download links), next to `api.github.com`. Both are GitHub, used without an account or token. Two things are added to the settings file: each app's plain download link, and the time GitHub's limit ends when it was reached.
- **Removed: unused code about an update key.** Earlier versions could read a key from a file that this public copy never had (`desktop/update-config.json` on Windows and Linux, a build setting on Android) and held two messages about it. That code and those messages are gone; the app asks GitHub without an account, as it always did.

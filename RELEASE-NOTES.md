## What changed (1.3–1.4)

- **Fixed:** on Windows, 1.3 closed with an error as it opened (it was taken down within minutes). Everything below came with 1.3.
- **New: Linux (64-bit).** Download `aGoldenHub.AppImage` from the release, make it runnable and open it; nothing to install, no administrator rights. Built by GitHub on its own Linux machine, with its SHA-256, a build attestation and a VirusTotal scan on the release page, like the Windows and Android files. On Linux it installs the apps into `~/Applications`; *Add apps to the app menu* and *Start when I sign in* are optional (off).
- **Every download is checked:** before an app is installed or updated, its SHA-256 must match the one GitHub lists for that release; if it doesn't, nothing is installed.
- **[aGoldenDiagnose](https://github.com/SirGoldenTaco/agoldendiagnose-app) on Windows now installs from its zip** (`aGoldenDiagnose-windows.zip`, the app and its helper side by side) into `%LOCALAPPDATA%\Programs\aGoldenDiagnose`; its settings and reports aren't touched. On Linux it installs its `.AppImage`.
- **New, off: Install right away when I press Check for updates** (Settings → Updates). On: a new version found by a check you start installs at once. Off (the default): the app only says what it found and waits for you to press Update. Update all / Later stays the default.

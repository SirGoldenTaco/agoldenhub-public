## What changed

- **Fixed: "The download failed (403)" and "GitHub couldn't find this app's releases" after a few checks in an hour.** GitHub counts requests made without an account (60 an hour per network address) and the Hub used 12 per check. On Windows and Linux it now reads each app's newest version from the release page's own address on `github.com`, which is not counted, and asks `api.github.com` only for an app whose version changed. Downloads go through the release's plain download link. If the limit is reached all the same, the Hub says so, with the time to try again, instead of "couldn't find".
- **Android:** the same clear message, and a download that the counted link refuses is tried through the plain release link. The uncounted check comes to Android in a later version.
- **One new address: `github.com`** (the apps' release pages and their download links), next to `api.github.com`. Both are GitHub, used without an account or token. Two things are added to the settings file: each app's plain download link, and the time GitHub's limit ends when it was reached.
- **Removed: unused code about an update key.** Earlier versions could read a key from a file that this public copy never had (`desktop/update-config.json` on Windows and Linux, a build setting on Android) and held two messages about it. That code and those messages are gone; the app asks GitHub without an account, as it always did.

No new setting, and every setting stays off.

# Removable code

What the post-monorepo audit found has been removed: dead exports and branches, the page's own version compare (hosts
now send `updatable`), Android's copy of the app list (Hub.java reads `catalog.json` from its assets), the favicon,
the desktop-only files in the APK, and the comments that pointed at the old paths.

## Left on purpose

- **`isRecord`, `errorMessage`, `sleep` in both `apps/ui/src/lib` and `apps/desktop/src/base`.** Sharing them would
  need a `packages/shared` that the desktop app loads at run time, so electron-builder would have to pack a workspace
  dependency into the asar. That is more risk than eight duplicated lines.
- **Three version compares → two:** desktop `core/versions.ts` and Android `Hub.cmp` each compare for their own host.
  The page no longer does.

## Check on the first CI build (no Android SDK where this was changed)

- `Hub.java` / `MainActivity.java`: the app list now comes from `catalog.json` (`"android": { package, apk }`).
- `apps/android/app/build.gradle`: `androidResources.ignoreAssetsPattern` keeps `admin-can.json`, `icon.png` and
  `*.ico` out of the APK.

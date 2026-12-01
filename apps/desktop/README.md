# apps/desktop

The Windows and Linux app: an Electron shell around the SvelteKit page from `apps/ui` (shared with the Android app).
ES modules, no runtime dependencies beyond Electron.

`npm run build` (turbo builds `@agoldenhub/ui` first) compiles `src/` to `out/` and copies the page into `page/`;
`npm run dist` / `dist:linux` packages them with electron-builder (config: `package.json` "build") into `dist/`.

```
src/main.ts    entry: removes this app's portable/AppImage variables from the environment, then start()
src/index.ts   what the folder offers from outside (start, status, install, uninstall, calls…)
src/base/      one file: state, paths and small helpers; imports nothing from this app
src/platform/  one file per operating-system concern: self (own file), single (one copy), lnx, aghelper
src/core/      the logic with no windows: settings (hub.json), versions, where apps are, running programs,
               GitHub, status(), use tracking, the catalog loader (data in apps/ui/static/), events
src/actions/   what the page asks for: download, install, uninstall, closing apps, menu entries, `calls`
src/shell/     Electron things: window, tray icon + menu, tray settings (tray.js), danger zone, start (with the ready, update-notification and quit handlers)
helper/        AgHelper.cs and build.cjs: the Windows helper program, built by CI (not packaged in the asar)
preload.cjs    the page's bridge (window.HUBW, window.trayOpt); CommonJS because sandboxed preloads can't be ESM
```

The folders sit in layers, bottom to top: base, platform, core, actions, shell. A folder only imports from the ones below
it, and always through that folder's `index.js` (its barrel). Inside a folder, files import each other directly.
When a lower layer has to tell a higher one something (the tray menu redrawing after a status check) it emits on
`core/events.js` instead of importing it.

Rules

- Every file stays under 400 lines.
- Importing a file never does anything: every listener, timer and window starts from `start()`.
- State that more than one file changes lives on `state` in `base/index.js`; an ES module can't assign to a name it imported.
- The app list is data: `apps/ui/static/catalog.json` and `apps/ui/static/admin-can.json`. Vite copies them next to
  the page, and `page/` is where the desktop reads them from (keep `Hub.java`'s own copy of the list in step).

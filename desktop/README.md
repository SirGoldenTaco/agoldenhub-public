# desktop/

The Windows and Linux app: an Electron shell around the SvelteKit page in `src/` (built to `ui-build/`, shared with
the Android app). ES modules, no runtime dependencies beyond Electron.

```
main.js        entry: cleans the environment, then start()
index.js       the barrel: what the folder offers from outside (start, status, install, uninstall, calls…)
boot/          clean-env.js, imported first so nothing reads this app's portable/AppImage variables
core/          the logic with no windows: settings (hub.json), versions, where apps are, running programs,
               GitHub, status(), use tracking, the catalog loader (data in static/), shared `state`
actions/       what the page asks for: download, install, uninstall, closing apps, menu entries, `calls`
shell/         Electron things: window, tray icon + menu, tray settings (tray.js), danger zone, startup/quit
platform/      one file per operating-system concern: self (own file), single (one copy), lnx, aghelper
helper/        AgHelper.cs and build.cjs: the Windows helper program, built by CI (not packaged in the asar)
preload.cjs    the page's bridge (window.HUBW, window.trayOpt); CommonJS because sandboxed preloads can't be ESM
```

Rules

- Every file stays under 400 lines.
- Files inside the folder import each other directly; only code outside it uses `index.js` (importing the barrel from
  in here would make an import cycle).
- Importing a file never does anything: every listener, timer and window starts from `start()`.
- State that more than one file changes lives on `core/state.js`; an ES module can't assign to a name it imported.
- The app list is data: `static/catalog.json` and `static/admin-can.json`. Vite copies them into `ui-build/`, which
  is where the desktop reads them from (keep `Hub.java`'s own copy of the list in step).

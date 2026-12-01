# desktop/

The Windows and Linux app: an Electron shell around the SvelteKit page in `src/` (built to `ui-build/`, shared with
the Android app). ES modules, no runtime dependencies beyond Electron.

```
main.js        entry: removes this app's portable/AppImage variables from the environment, then start()
index.js       what the folder offers from outside (start, status, install, uninstall, calls…)
base/          one file: state, paths and small helpers; imports nothing from this app
platform/      one file per operating-system concern: self (own file), single (one copy), lnx, aghelper
core/          the logic with no windows: settings (hub.json), versions, where apps are, running programs,
               GitHub, status(), use tracking, the catalog loader (data in static/), events
actions/       what the page asks for: download, install, uninstall, closing apps, menu entries, `calls`
shell/         Electron things: window, tray icon + menu, tray settings (tray.js), danger zone, start (with the ready, update-notification and quit handlers)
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
- The app list is data: `static/catalog.json` and `static/admin-can.json`. Vite copies them into `ui-build/`, which
  is where the desktop reads them from (keep `Hub.java`'s own copy of the list in step).

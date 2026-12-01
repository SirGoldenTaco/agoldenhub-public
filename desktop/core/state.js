// What several modules share and change while the app runs. An ES module can't assign to a name it imported, so
// anything that more than one file writes lives on this object. Everything else stays private to its own file.
export const state = {
	/** the main BrowserWindow, null before it opens */
	win: null,
	/** the tray icon, null while it isn't made (or can't be) */
	tray: null,
	/** true once the app is on its way out: the X and the tray then stop asking */
	quitting: false,
	/** GitHub token from update-config.json (CI writes it), '' without one */
	token: '',
	/** whether the default install folder can be written: null = not looked at yet */
	rootOk: null,
	/** the last list of apps `status()` made, for the tray menu */
	lastApps: [],
	/** the timer that watches which program is in front (use tracking), null while off */
	fgProc: null,
	/** exe name (without .exe) -> app key, null: made again on the next use */
	exeMap: null
};

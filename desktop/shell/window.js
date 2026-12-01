// The window: made once, brought forward on demand, and told when to hide instead of quit.
import { refreshPage } from '../core/page.js';
import { BrowserWindow, shell } from 'electron';
import { state } from '../core/state.js';
import { ICON, PRELOAD, UI_INDEX } from '../core/paths.js';
import { attach as trayAttach, close as trayWantsClose, okToQuit } from './tray.js';
function agShow(w) {
	const max = w.isMaximized();
	if (!w.isVisible()) w.show();
	if (w.isMinimized()) w.restore();
	if (max && !w.isMaximized()) w.maximize();
	w.focus();
}
function showWindow() {
	if (!state.win || state.win.isDestroyed()) createWindow();
	else agShow(state.win);
}
function createWindow() {
	state.win = new BrowserWindow({
		width: 620,
		height: 900,
		minWidth: 400,
		minHeight: 420,
		title: 'aGoldenHub',
		autoHideMenuBar: true,
		backgroundColor: '#121417',
		show: !startHidden || !!state.win,
		icon: ICON,
		webPreferences: {
			preload: PRELOAD,
			contextIsolation: true,
			nodeIntegration: false,
			sandbox: true
		}
	});
	state.win.webContents.setWindowOpenHandler(({ url }) => {
		if (/^https?:\/\//.test(url)) shell.openExternal(url);
		return { action: 'deny' };
	});
	state.win.webContents.on('will-navigate', (e, url) => {
		if (String(url).split('#')[0] === String(state.win.webContents.getURL()).split('#')[0]) return; // the page reloading itself (a new language): allowed
		if (!url.startsWith('file://')) e.preventDefault();
	});
	state.win.loadFile(UI_INDEX);
	trayAttach(state.win, {
		name: 'aGoldenHub',
		tray: () => state.tray
	}); // the window's placement, and what the tray switches in Settings do
	// the X: only "Close to the system tray" decides (off: it quits, whatever else is on)
	state.win.on('close', (e) => {
		if (!state.quitting && trayWantsClose()) {
			e.preventDefault();
			state.win.hide();
		} else if (!state.quitting && !okToQuit()) e.preventDefault();
	});
	// coming back to the window looks at what's installed again, but not more than once a minute (it asks for versions and searches folders)
	let focusAt = 0;
	state.win.on('focus', () => {
		if (Date.now() - focusAt < 60000) return;
		focusAt = Date.now();
		refreshPage();
	});
}

/** started with --hidden (Windows startup): the window stays closed until the tray icon is used */
export const startHidden = process.argv.includes('--hidden');

export { createWindow, showWindow };

// The window: made once, brought forward on demand, and told when to hide instead of quit.
import { refreshPage, saveNow, ulog } from '../core/index.js';
import {
	errorMessage,
	ICON,
	isInternalNavigation,
	isWebUrl,
	PRELOAD,
	START_HIDDEN,
	state,
	UI_INDEX,
	UI_URL
} from '../base/index.js';
import { BrowserWindow, shell } from 'electron';
import { attach as trayAttach, close as trayWantsClose, okToQuit } from './tray.js';
function agShow(w: BrowserWindow) {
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
	const win = new BrowserWindow({
		width: 620,
		height: 900,
		minWidth: 400,
		minHeight: 420,
		title: 'aGoldenHub',
		autoHideMenuBar: true,
		backgroundColor: '#121417',
		show: !START_HIDDEN || !!state.win,
		icon: ICON,
		webPreferences: {
			preload: PRELOAD,
			contextIsolation: true,
			nodeIntegration: false,
			sandbox: true
		}
	});
	state.win = win;
	win.webContents.setWindowOpenHandler(({ url }) => {
		if (isWebUrl(url))
			shell.openExternal(url).catch((e: unknown) => {
				ulog(`open ${url}: ${errorMessage(e)}`);
			});
		return { action: 'deny' };
	});
	win.webContents.on('will-navigate', (e, url) => {
		if (!isInternalNavigation(url, UI_URL)) e.preventDefault();
	});
	win.loadFile(UI_INDEX).catch((e: unknown) => {
		ulog(`the page didn't load: ${errorMessage(e)}`);
	});
	trayAttach(win, {
		name: 'aGoldenHub',
		tray: () => state.tray
	}); // the window's placement, and what the tray switches in Settings do
	// the X: only "Close to the system tray" decides (off: it quits, whatever else is on)
	win.on('close', (e) => {
		if (!state.quitting && trayWantsClose()) {
			e.preventDefault();
			win.hide();
		} else if (!state.quitting && !okToQuit()) e.preventDefault();
	});
	// Windows is shutting down or signing out: 'before-quit' never comes, so what is only in memory (use tracking since
	// its last save) is written now
	win.on('session-end', saveNow);
	// coming back to the window looks at what's installed again, but not more than once a minute (it asks for versions and searches folders)
	let focusAt = 0;
	win.on('focus', () => {
		if (Date.now() - focusAt < 60000) return;
		focusAt = Date.now();
		void refreshPage();
	});
}

export { createWindow, showWindow };

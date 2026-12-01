import { applyMenu, applyStartup } from '../actions/index.js';
import { backgroundCheck } from './notify.js';
import {
	CHECK_EVERY,
	D,
	forgetUsage,
	helperStart,
	loadData,
	trackUse,
	ulog
} from '../core/index.js';
import { LNX } from '../base/index.js';
import { createWindow, startHidden } from './window.js';
import { createTray } from './tray-menu.js';
import { app } from 'electron';

/** Once Electron is ready: the first window, the tray icon and the regular checks. */
export async function onReady() {
	ulog(`aGoldenHub ` + app.getVersion() + ` starts` + (startHidden ? ` (hidden)` : ``));
	helperStart(); // warm by the time the window asks what's running
	// only when "Sort my apps by how much I use them" is on; off: what an earlier version noted is forgotten
	setTimeout(() => {
		if (D.useTrack) trackUse();
		else forgetUsage();
	}, 5000);
	loadData();
	if (LNX) {
		applyMenu();
		if (D.startup) applyStartup();
	} // entries follow the AppImage if it was moved
	createWindow();
	createTray();
	setTimeout(backgroundCheck, 8000);
	setInterval(backgroundCheck, CHECK_EVERY);
}

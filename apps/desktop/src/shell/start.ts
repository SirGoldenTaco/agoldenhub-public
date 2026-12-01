// Starting the app: everything with a side effect (listeners, the single-instance claim, the first window) is here,
// and runs when main.ts calls start(). Importing any other file does nothing by itself.
import { app, Notification } from 'electron';
import {
	ICON,
	isRecord,
	LNX,
	readJson,
	START_HIDDEN,
	state,
	UPDATE_CONFIG
} from '../base/index.js';
import { claim, stop as stopHelper } from '../platform/index.js';
import { registerCalls, applyMenu, applyStartup } from '../actions/index.js';
import {
	CHECK_EVERY,
	D,
	fetchLatest,
	forgetUsage,
	helperStart,
	loadData,
	refreshPage,
	save,
	saveUsage,
	status,
	stopTracking,
	trackUse,
	ulog
} from '../core/index.js';
import { createWindow, showWindow } from './window.js';
import { createTray } from './tray-menu.js';
import { tidyVersion } from '@agoldenhub/shared';

// no spelling dictionary downloaded from Google when the app opens
function noSpellcheck() {
	app.on('session-created', (s) => {
		try {
			s.setSpellCheckerEnabled(false);
			s.setSpellCheckerLanguages([]);
		} catch {}
	});
}

// Ctrl + / Ctrl - / Ctrl 0 change the text size (each aGolden page handles it), instead of Electron's own zoom
function textSizeKeys() {
	app.on('web-contents-created', (_e, wc) => {
		wc.on('before-input-event', (e, i) => {
			if (
				i.type === 'keyDown' &&
				(i.control || i.meta) &&
				!i.alt &&
				['+', '=', '-', '_', '0'].includes(i.key)
			) {
				e.preventDefault();
				wc.executeJavaScript(`window.agTextSize && agTextSize.key(${JSON.stringify(i.key)})`).catch(
					() => {}
				);
			}
		});
	});
}

function loadToken() {
	try {
		const j = readJson(UPDATE_CONFIG);
		state.token = isRecord(j) && typeof j.token === 'string' ? j.token : '';
	} catch {}
}

/** The regular check (when 'Tell me about updates' is on): a notification for each app with a newer version. */
async function backgroundCheck() {
	if (!D.notify) return;
	await fetchLatest();
	const s = await status(false);
	const fresh = s.apps.filter((x) => x.updatable && D.notified[x.key] !== x.latest);
	if (!fresh.length) return;
	for (const x of fresh) D.notified[x.key] = x.latest;
	save();
	const n = new Notification({
		title:
			fresh.length === 1
				? `${fresh[0]?.name ?? ''} has an update`
				: `${fresh.length} apps have updates`,
		body: `${fresh.map((x) => `${x.name} ${tidyVersion(x.latest)}`).join(', ')}. Click to open aGoldenHub.`,
		icon: ICON
	});
	n.on('click', showWindow);
	n.show();
	void refreshPage();
}

/** Once Electron is ready: the first window, the tray icon and the regular checks. */
function onReady(): void {
	ulog(`aGoldenHub ${app.getVersion()} starts${START_HIDDEN ? ' (hidden)' : ''}`);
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
	const check = (): void => {
		void backgroundCheck();
	};
	setTimeout(check, 8000);
	setInterval(check, CHECK_EVERY);
}

/** app 'before-quit': stop the watchers and keep what use tracking noted since the last save. */
function quit() {
	ulog('aGoldenHub quits');
	state.quitting = true;
	try {
		stopTracking();
		stopHelper();
	} catch {}
	saveUsage();
}

/** @returns {boolean} false: another copy is open (it was asked what to do) and this one ends */
export function start() {
	noSpellcheck();
	textSizeKeys();
	loadToken();
	// one copy at a time: a second one offers to show or force-close the open one
	if (!claim(app, 'aGoldenHub')) return false;
	app.setAppUserModelId('ca.sirgoldentaco.agoldenhub.public');
	registerCalls();
	app.on('second-instance', showWindow);
	void app.whenReady().then(onReady);
	app.on('window-all-closed', () => {
		app.quit();
	});
	app.on('before-quit', quit);
	return true;
}

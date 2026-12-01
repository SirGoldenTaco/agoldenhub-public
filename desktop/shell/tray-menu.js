// The tray icon's right-click menu: check for updates, update (one app or all), and the apps installed here.
import { THIS_MACHINE } from '../core/util.js';
import { pageRun, refreshPage } from '../core/page.js';
import { trayIcon } from './tray-icon.js';
import { Menu, Notification, Tray, app, nativeImage, shell } from 'electron';
import * as lnx from '../platform/lnx.js';
import { APPS } from '../core/catalog.js';
import { iconPng } from '../actions/system.js';
import { showWindow } from './window.js';
import { state } from '../core/state.js';
import { lastUsed, noteOpened } from '../core/usage.js';
import { cmp, tidy } from '../core/versions.js';
import { LNX } from '../core/util.js';
import { ulog } from '../core/log.js';
import { status } from '../core/status.js';
import { ICON } from '../core/paths.js';
import { okToQuit } from './tray.js';
let trayIcons = null;
function iconsFor() {
	if (trayIcons) return trayIcons;
	trayIcons = {};
	// the same src/lib/assets/apps/<key>.png the page shows (the page has them inlined, so there is nothing to scrape there)
	for (const x of APPS) {
		const png = iconPng(x.key);
		if (png)
			trayIcons[x.key] = nativeImage
				.createFromBuffer(png)
				.resize({ width: 16, height: 16, quality: 'best' });
	}
	return trayIcons;
}
const pageDo = (js) => {
	showWindow();
	pageRun(js);
};
function trayMenu() {
	if (!state.tray) return;
	const ic = iconsFor(),
		apps = state.lastApps;
	const used = {};
	for (const x of apps) if (x.here && x.installed && x.key !== 'hub') used[x.key] = lastUsed(x); // once each, not on every comparison
	const ups = apps.filter(needsUpdate),
		mine = apps
			.filter((x) => x.key in used)
			.sort((a, b) => used[b.key] - used[a.key])
			.slice(0, 4); // the 4 most recently used
	const T = [{ label: 'Open aGoldenHub', click: showWindow }, { type: 'separator' }];
	T.push({
		label: checkingTray ? 'Checking for updates…' : 'Check for updates',
		enabled: !checkingTray,
		click: trayCheck
	});
	if (ups.length) {
		T.push({
			label: 'Update all (' + ups.length + ')',
			click: () => pageDo('updateAll()')
		});
		for (const x of ups)
			T.push({
				label: '    Update ' + x.name + '  ' + x.version + ' → ' + tidy(x.latest),
				icon: ic[x.key],
				click: () => pageDo('install(' + JSON.stringify(x.key) + ')')
			});
	} else if (apps.length) T.push({ label: 'Everything is up to date', enabled: false });
	if (mine.length) {
		T.push({ type: 'separator' }, { label: 'Recent apps', enabled: false });
		for (const x of mine)
			T.push({
				label: x.name,
				icon: ic[x.key],
				click: () =>
					noteOpened(x.key) ||
					(LNX
						? lnx.launch(x.path)
						: shell.openPath(x.path).then((err) => {
								if (err) ulog('open ' + x.key + ': ' + err);
							}))
			});
	}
	T.push(
		{ type: 'separator' },
		{
			label: 'Quit',
			click: () => {
				if (!okToQuit()) return;
				state.quitting = true;
				app.quit();
			}
		}
	);
	try {
		state.tray.setContextMenu(Menu.buildFromTemplate(T));
	} catch {}
}
let checkingTray = false;
async function trayCheck() {
	checkingTray = true;
	trayMenu();
	try {
		const s = await status(true);
		const n = s.apps.filter(needsUpdate);
		new Notification({
			title: n.length
				? n.length === 1
					? n[0].name + ' has an update'
					: n.length + ' apps have updates'
				: 'Everything is up to date',
			body: n.length
				? n.map((x) => x.name + ' ' + tidy(x.latest)).join(', ') +
					'. Right-click the aGoldenHub icon to update.'
				: 'All your aGolden apps on this ' + THIS_MACHINE + ' are on the newest version.',
			icon: ICON
		}).show();
		refreshPage();
	} catch (e) {}
	checkingTray = false;
	trayMenu();
}
const needsUpdate = (x) =>
	x.here && x.installed && !x.selfUpdates && x.latest && x.version && cmp(x.latest, x.version) > 0;

/** The tray icon, with its menu (right-click) and the quiet re-check when the mouse comes over it. */
export function createTray() {
	try {
		state.tray = new Tray(trayIcon());
		state.tray.setToolTip('aGoldenHub');
		trayMenu();
		state.tray.on('click', showWindow);
		// Windows opens the menu on right-click by itself (it's set with setContextMenu, so there's no right-click event to
		// catch): the mouse coming over the icon re-checks quietly instead, at most once a minute, so the menu is current
		let trayAt = 0;
		state.tray.on('mouse-move', () => {
			if (Date.now() - trayAt < 60000) return;
			trayAt = Date.now();
			status(false)
				.then(trayMenu)
				.catch(() => {});
		});
	} catch {}
}

export { needsUpdate, trayMenu };

// The tray icon's right-click menu: check for updates, update (one app or all), and the apps installed here.
import {
	APPS,
	events,
	lastUsed,
	noteOpened,
	pageRun,
	refreshPage,
	status,
	ulog
} from '../core/index.js';
import { ICON, LNX, state, THIS_MACHINE } from '../base/index.js';
import { trayIcon } from './tray-icon.js';
import { app, Menu, nativeImage, Notification, shell, Tray } from 'electron';
import type { MenuItemConstructorOptions, NativeImage } from 'electron';
import { lnx } from '../platform/index.js';
import { iconPng } from '../actions/index.js';
import { showWindow } from './window.js';
import { okToQuit } from './tray.js';
import { tidyVersion } from '@agoldenhub/shared';
let trayIcons: Record<string, NativeImage> | null = null;
function iconsFor(): Record<string, NativeImage> {
	if (trayIcons) return trayIcons;
	const icons: Record<string, NativeImage> = {};
	trayIcons = icons;
	// the same apps/ui/src/lib/assets/apps/<key>.png the page shows (copied to page/apps) (the page has them inlined, so there is nothing to scrape there)
	for (const x of APPS) {
		const png = iconPng(x.key);
		if (png)
			icons[x.key] = nativeImage
				.createFromBuffer(png)
				.resize({ width: 16, height: 16, quality: 'best' });
	}
	return icons;
}
const pageDo = (js: string) => {
	showWindow();
	void pageRun(js);
};
function trayMenu() {
	if (!state.tray) return;
	const ic = iconsFor(),
		apps = state.lastApps;
	const used: Record<string, number> = {};
	for (const x of apps) if (x.here && x.installed && x.key !== 'hub') used[x.key] = lastUsed(x); // once each, not on every comparison
	const ups = apps.filter((x) => x.updatable),
		mine = apps
			.filter((x) => x.key in used)
			.sort((a, b) => (used[b.key] ?? 0) - (used[a.key] ?? 0))
			.slice(0, 4); // the 4 most recently used
	const T: MenuItemConstructorOptions[] = [
		{ label: 'Open aGoldenHub', click: showWindow },
		{ type: 'separator' }
	];
	T.push({
		label: checkingTray ? 'Checking for updates…' : 'Check for updates',
		enabled: !checkingTray,
		click: () => {
			void trayCheck();
		}
	});
	if (ups.length) {
		T.push({
			label: `Update all (${ups.length})`,
			click: () => {
				pageDo('updateAll()');
			}
		});
		for (const x of ups)
			T.push({
				label: `    Update ${x.name}  ${x.version} → ${tidyVersion(x.latest)}`,
				...(ic[x.key] && { icon: ic[x.key] }),
				click: () => {
					pageDo(`install(${JSON.stringify(x.key)})`);
				}
			});
	} else if (apps.length) T.push({ label: 'Everything is up to date', enabled: false });
	if (mine.length) {
		T.push({ type: 'separator' }, { label: 'Recent apps', enabled: false });
		for (const x of mine)
			T.push({
				label: x.name,
				...(ic[x.key] && { icon: ic[x.key] }),
				click: () => {
					noteOpened(x.key);
					if (LNX) lnx.launch(x.path);
					else
						void shell.openPath(x.path).then((err) => {
							if (err) ulog(`open ${x.key}: ${err}`);
						});
				}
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
		const n = s.apps.filter((x) => x.updatable);
		new Notification({
			title: n.length
				? n.length === 1
					? `${n[0]?.name ?? ''} has an update`
					: `${n.length} apps have updates`
				: 'Everything is up to date',
			body: n.length
				? `${n
						.map((x) => `${x.name} ${tidyVersion(x.latest)}`)
						.join(', ')}. Right-click the aGoldenHub icon to update.`
				: `All your aGolden apps on this ${THIS_MACHINE} are on the newest version.`,
			icon: ICON
		}).show();
		void refreshPage();
	} catch {}
	checkingTray = false;
	trayMenu();
}

/** The tray icon, with its menu (right-click) and the quiet re-check when the mouse comes over it. */
export function createTray() {
	try {
		state.tray = new Tray(trayIcon());
		state.tray.setToolTip('aGoldenHub');
		trayMenu();
		events.on('apps', trayMenu);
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

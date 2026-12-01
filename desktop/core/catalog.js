// The public aGolden apps (static/catalog.json) and what each can do only as administrator (static/admin-can.json).
// Both are Vite assets: the build copies static/ into ui-build/, the folder both shells load the page from, so they can
// be read from there (the Android app still has its own copy of the list in Hub.java: keep them in step).
//   win: the release file for Windows, and the folder it lives in under C:\Users\<you>\aGolden
//        (zip: the release gives the app's whole folder zipped; it's unpacked into that folder, settings untouched)
//   linux: the release file for Linux (kept in ~/Applications) and its settings folder (~/.config; aGoldenTimer: ~/.local/share)
// admin-can.json: shown above "Turn it on" in the Run as administrator pop-up. An app that isn't listed gains nothing
// from it: its card has no switch, only "Nothing gained from admin!".
import fs from 'node:fs';
import path from 'node:path';
import { LNX, UI_BUILD } from '../base/index.js';

const readJson = (name) => JSON.parse(fs.readFileSync(path.join(UI_BUILD, name), 'utf8'));

export const APPS = readJson('catalog.json');
const ADMIN_CAN = readJson('admin-can.json');

/* On Linux the same window and the same steps, with each app's AppImage in place of its exe (platform/lnx.js does the
   Linux side). Each app keeps the systems it has (for the "Windows and Android only" label); a.win then means "the file
   for this computer", so the rest of the code works unchanged for both. Apps without a Linux version show as not available. */
for (const a of APPS) {
	a.on = [a.win && 'Windows', a.linux && 'Linux', a.android && 'Android'].filter(Boolean);
	if (LNX)
		a.win =
			a.linux && a.source !== 'self'
				? { exe: a.linux.file, folder: a.linux.data, data: a.linux.data, home: a.linux.home }
				: null;
}

/** what an app can do only as administrator (lines for the pop-up), [] for none */
export const adminCan = (key) => (Array.isArray(ADMIN_CAN[key]) ? ADMIN_CAN[key] : []);

/** the apps this computer can have (the ones with a file for it) */
export const installable = () => APPS.filter((a) => a.win);

/** the app's folder name, lower case: how installed copies are told apart from copies sitting elsewhere */
export const folderKey = (a) => a.win.folder.toLowerCase();

/** the app with this key, or undefined */
export const findApp = (key) => APPS.find((a) => a.key === key);

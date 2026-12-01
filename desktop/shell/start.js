// Starting the app: everything with a side effect (listeners, the single-instance claim, the first window) is here,
// and runs when main.js calls start(). Importing any other file does nothing by itself.
import { state } from '../core/state.js';
import { UPDATE_CONFIG } from '../core/paths.js';
import { claim } from '../platform/single.js';
import { registerCalls } from '../actions/calls.js';
import { showWindow } from './window.js';
import { onReady } from './ready.js';
import { quit } from './quit.js';
import fs from 'node:fs';
import { app } from 'electron';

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
		state.token = JSON.parse(fs.readFileSync(UPDATE_CONFIG, 'utf8')).token || '';
	} catch {}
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
	app.whenReady().then(onReady);
	app.on('window-all-closed', () => app.quit());
	app.on('before-quit', quit);
	return true;
}

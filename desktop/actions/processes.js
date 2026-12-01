import { run, sleep } from '../core/util.js';
import * as lnx from '../platform/lnx.js';
import { LNX } from '../core/util.js';
import { exeBase, procNames } from '../core/procs.js';
import { APPS } from '../core/catalog.js';
/** Force-closes every copy of an app (and what it started). Resolves to true when one was running. */
async function closeApp(exeName) {
	if (LNX) {
		const hit = lnx.end(exeName, true);
		await sleep(400);
		return hit;
	}
	// taskkill's exit code: 0 when it closed something (its text is translated on non-English Windows)
	return (await run('taskkill.exe', ['/F', '/T', '/IM', exeName])).ok;
}
/** Asks an app to close the normal way (like clicking its X): taskkill without /F on Windows, SIGTERM on Linux. */
async function askClose(exeName) {
	if (LNX) {
		lnx.end(exeName, false);
		return false;
	}
	return (await run('taskkill.exe', ['/T', '/IM', exeName])).ok;
}
/** Asks it to close the normal way (so it saves), then ends it if it's still there. */
async function closeGently(exeName) {
	const wasRunning = LNX && (await isRunning(exeName));
	const asked = await askClose(exeName);
	for (let i = 0; i < 12 && (await isRunning(exeName)); i++) await sleep(500);
	if (await isRunning(exeName)) await closeApp(exeName);
	return LNX ? wasRunning : asked;
}
async function isRunning(exeName) {
	return (await procNames(true)).has(exeBase(exeName));
}
async function runningKeys() {
	const names = await procNames();
	return APPS.filter((a) => a.win && a.key !== 'hub' && names.has(exeBase(a.win.exe))).map(
		(a) => a.key
	);
}

export { askClose, closeApp, closeGently, isRunning, runningKeys };

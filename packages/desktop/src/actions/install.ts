import {
	D,
	defaultPath,
	exeOf,
	fileSig,
	findApp,
	findExe,
	folderKey,
	installRoot,
	isHere,
	isRunning,
	save,
	selfExe,
	ulog,
	ulogFile
} from '../core/index.js';
import {
	errorCode,
	errorMessage,
	exists,
	LNX,
	OSN,
	run,
	sleep,
	state,
	sys32
} from '../base/index.js';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs/promises';
import { createReadStream } from 'node:fs';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { app } from 'electron';
import { lnx } from '../platform/index.js';
import { askClose, closeApp } from './processes.js';
import { download, progress } from './download.js';
import { startMenuShortcut } from './system.js';
import { tidyVersion } from '@agoldenhub/svelte-components/utils';
/** aGoldenHub updated itself: it closes in a moment so the new copy can take over */
function quitSoon() {
	state.quitting = true;
	setTimeout(() => {
		app.quit();
	}, 400);
}
/** what the page shows after an install: a sentence */
interface InstallResult {
	note: string;
}
async function install(key: string, all: boolean): Promise<InstallResult> {
	const t0 = Date.now(),
		L = D.latest[key] || {};
	ulog(`${key}: ${all ? 'update all' : 'update'} to ${L.version || '?'} starts`);
	try {
		const r = await installCore(key);
		ulog(`${key}: done in ${Math.round((Date.now() - t0) / 1000)} s · ${r.note}`);
		return r;
	} catch (e) {
		ulog(`${key}: FAILED after ${Math.round((Date.now() - t0) / 1000)} s · ${errorMessage(e)}`);
		throw e;
	}
}
async function installCore(key: string): Promise<InstallResult> {
	const a = findApp(key);
	if (!isHere(a)) throw new Error(`There's no ${OSN} version of that app.`);
	// aGoldenTimer saves its timers with their end times, so it's closed and reopened like the others: they carry on.
	// It's first asked to close the normal way, so it saves the very last change, then ended if it's still there.
	let gentlyClosed = false;
	if (key === 'flipfuse' && (await findExe(a)) && (await isRunning(await exeOf(a)))) {
		gentlyClosed = true;
		await askClose(await exeOf(a));
		await sleep(1500);
	}
	const L = D.latest[key] || {};
	if (!L.url)
		throw new Error(
			`Couldn't find the ${OSN} file in the newest release. Click Check for updates and try again.`
		);
	const zipped = !LNX && !!a.win.zip;
	if (!LNX) await installRoot(true); // C:\Users\<you>\aGolden made now, if it's the place and isn't there yet
	if (zipped && !L.sha)
		throw new Error(
			"GitHub didn't give this file's SHA-256, so it isn't installed. Click Check for updates and try again."
		);
	// a zipped app's file is downloaded beside where it goes (the install folder), not into Temp. Anything else goes into
	// a new folder only this user can write to: a fixed name in a shared /tmp could be made first by someone else.
	const tmpDir = zipped ? '' : await fs.mkdtemp(path.join(os.tmpdir(), 'aGoldenHub-'));
	const tmp = zipped
		? path.join(path.dirname(path.dirname(await defaultPath(a))), `.${a.win.folder}-update.zip`)
		: path.join(tmpDir, a.win.exe);
	/** the downloaded file is gone (and its own folder, when it has one) */
	const dropTmp = (): Promise<void> =>
		(tmpDir ? fs.rm(tmpDir, { recursive: true, force: true }) : fs.unlink(tmp)).catch(() => {});
	try {
		await fs.mkdir(path.dirname(tmp), { recursive: true });
		await download(key, L.url, tmp);
		try {
			ulog(`${key}: downloaded ${path.basename(tmp)} (${(await fs.stat(tmp)).size} bytes)`);
		} catch {}
		// it must be exactly the file GitHub lists for that release (its SHA-256), or it isn't used
		if (L.sha) {
			const got = await new Promise<string>((r) => {
				const h = createHash('sha256');
				createReadStream(tmp)
					.on('data', (d: string | Buffer) => h.update(d))
					.on('end', () => {
						r(h.digest('hex'));
					})
					.on('error', () => {
						r('');
					});
			});
			if (got !== L.sha)
				throw new Error(
					"The download didn't match the SHA-256 GitHub lists for it, so it wasn't used. Try again."
				);
		}
	} catch (e) {
		await dropTmp();
		throw e;
	}
	if (key === 'hub') {
		if (!selfExe)
			throw new Error(
				`aGoldenHub can only update itself when it runs as its own ${
					LNX ? 'AppImage' : 'exe'
				} (not from the source).`
			);
		if (LNX) {
			try {
				await lnx.place(tmp, selfExe);
			} finally {
				await dropTmp();
			}
			await lnx.restartInto(selfExe);
			quitSoon();
			return {
				note: 'aGoldenHub restarts with the new version in a few seconds.'
			};
		}
		const script = path.join(os.tmpdir(), 'aGoldenHub-update.cmd'),
			lg = ulogFile();
		ulog(`hub: restarting into ${L.version || '?'} (${selfExe})`);
		await fs.writeFile(
			script,
			[
				'@echo off',
				'set tries=0',
				':wait',
				'timeout /t 1 /nobreak >nul',
				`copy /y "${tmp}" "${selfExe}" >nul 2>&1 && goto run`,
				'set /a tries+=1',
				'if %tries% lss 60 goto wait',
				`>>"${lg}" echo %date% %time%  hub: COULDN'T REPLACE the exe after 60 tries (still open?)`,
				'exit /b 1',
				':run',
				`>>"${lg}" echo %date% %time%  hub: replaced after %tries% tries, starting it`,
				`start "" "${selfExe}"`,
				`rmdir /s /q "${tmpDir}"`,
				'del "%~f0"'
			].join('\r\n')
		);
		spawn(process.env['ComSpec'] || sys32('cmd.exe'), ['/c', script], {
			detached: true,
			stdio: 'ignore',
			windowsHide: true
		}).unref();
		quitSoon();
		return {
			note: 'aGoldenHub restarts with the new version in a few seconds.'
		};
	}
	const found = await findExe(a);
	// a zipped app replaces a whole folder: only one that already holds that app's folder (its resources beside the exe),
	// never the folder a single-file copy was sitting in (Downloads, the desktop): that one goes to %LOCALAPPDATA%\Programs
	const existing =
		zipped &&
		found &&
		!(await exists(path.join(path.dirname(found), 'resources'))) &&
		path.basename(path.dirname(found)).toLowerCase() !== folderKey(a)
			? ''
			: found;
	const target = existing || (await defaultPath(a));
	// close the app if it's open (force, so it can't hold the file), and reopen it afterwards
	const running = found ? path.basename(found) : a.win.exe;
	const wasRunning = (found ? await closeApp(running) : false) || gentlyClosed;
	if (wasRunning) progress(key, 100, `Closed ${a.name}, replacing it…`);
	ulog(
		`${key}: ${wasRunning ? 'was open (closed) · ' : ''}replacing ${
			target
		}${found && found !== target ? ` (found at ${found})` : ''}`
	);
	try {
		await fs.mkdir(path.dirname(target), { recursive: true });
		let lastErr: unknown = null;
		// zipped: unpacked by Windows' own tar.exe next to the app's folder, then copied over it (its settings folder, in
		// %APPDATA%, isn't touched)
		let unz = '';
		if (zipped) {
			unz = path.join(path.dirname(path.dirname(target)), `.${a.win.folder}-new`);
			await fs.rm(unz, { recursive: true, force: true });
			await fs.mkdir(unz, { recursive: true });
			const tar = sys32('tar.exe');
			const { ok } = await run(tar, ['-xf', tmp, '-C', unz], { timeout: 300000 });
			const top = path.join(unz, a.win.folder);
			if (!ok || !(await exists(path.join(top, a.win.exe)))) {
				await fs.rm(unz, { recursive: true, force: true });
				throw new Error(
					`Couldn't unpack ${a.win.zip} (Windows' tar.exe, part of Windows 10 and 11).`
				);
			}
			unz = top;
		}
		for (let i = 0; i < 20; i++) {
			// Windows can take a moment to let go of a closed exe
			try {
				if (LNX) await lnx.place(tmp, target);
				else if (zipped)
					await fs.cp(unz, path.dirname(target), {
						recursive: true,
						force: true
					});
				else await fs.copyFile(tmp, target);
				lastErr = null;
				break;
			} catch (e) {
				lastErr = e;
				if (!['EBUSY', 'EPERM', 'EACCES'].includes(errorCode(e))) throw e;
				if (i === 4) await closeApp(a.win.exe);
				await sleep(500);
			}
		}
		if (lastErr)
			throw new Error(
				LNX
					? `Couldn't replace ${a.name} (${errorCode(lastErr) || errorMessage(lastErr)}). Close it and click Update again.`
					: `Couldn't replace ${a.name}: Windows still has it open. Restart the PC and click Update again.`
			);
	} finally {
		await Promise.all([
			dropTmp(),
			zipped &&
				fs
					.rm(path.join(path.dirname(path.dirname(target)), `.${a.win.folder}-new`), {
						recursive: true,
						force: true
					})
					.catch(() => {})
		]);
	}
	D.paths[key] = target;
	D.installedVer[key] = {
		version: L.version ?? '',
		path: target,
		sig: LNX ? await fileSig(target) : undefined
	};
	delete D.notified[key];
	state.exeMap = null;
	await save();
	try {
		const st = await fs.stat(target);
		ulog(
			`${key}: ${target} is now ${st.size} bytes, changed ${new Date(st.mtimeMs).toISOString()}`
		);
	} catch (e) {
		ulog(`${key}: can't read the new file: ${errorMessage(e)}`);
	}
	if (wasRunning) {
		try {
			if (LNX) await lnx.launch(target);
			else
				spawn(target, [], {
					cwd: path.dirname(target),
					detached: true,
					stdio: 'ignore'
				}).unref();
		} catch {}
	}
	if ((!existing && D.shortcut) || LNX) await startMenuShortcut(a, target); // Windows: only when "Add a Start-menu shortcut when installing an app" is on (Linux: only when "Add apps to the app menu" is on, checked inside)
	return {
		note: existing
			? `${a.name} is updated to ${tidyVersion(L.version)}.${
					wasRunning ? ' It was open, so it was closed and reopened.' : ''
				}`
			: LNX
				? `${a.name} is installed in ${target}${
						D.menu
							? ' and added to your app menu.'
							: '. Open it from here, or turn on "Add apps to the app menu" in Settings.'
					}`
				: `${a.name} is installed.${
						D.shortcut ? " It's in your Start menu." : ' Open it from here with Open.'
					}`
	};
}

export { install };

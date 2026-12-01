import { run, sleep } from '../core/util.js';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { spawn } from 'node:child_process';
import { app } from 'electron';
import * as lnx from '../platform/lnx.js';
import { D } from '../core/settings.js';
import { ulog, ulogFile } from '../core/log.js';
import { APPS } from '../core/catalog.js';
import { OSN } from '../core/util.js';
import { defaultPath, exeOf, fileSig, findExe, installRoot, selfExe } from '../core/locations.js';
import { askClose, closeApp, isRunning } from './processes.js';
import { LNX } from '../core/util.js';
import { download, progress } from './download.js';
import { state } from '../core/state.js';
import { save } from '../core/settings.js';
import { startMenuShortcut } from './system.js';
import { tidy } from '../core/versions.js';
async function install(key, all) {
	const t0 = Date.now(),
		L = D.latest[key] || {};
	ulog(key + ': ' + (all ? 'update all' : 'update') + ' to ' + (L.version || '?') + ' starts');
	try {
		const r = await installCore(key, all);
		ulog(
			key + ': done in ' + Math.round((Date.now() - t0) / 1000) + ' s · ' + ((r && r.note) || '')
		);
		return r;
	} catch (e) {
		ulog(
			key +
				': FAILED after ' +
				Math.round((Date.now() - t0) / 1000) +
				' s · ' +
				((e && e.message) || e)
		);
		throw e;
	}
}
async function installCore(key, all) {
	const a = APPS.find((x) => x.key === key);
	if (!a || !a.win) throw new Error("There's no " + OSN + ' version of that app.');
	// aGoldenTimer saves its timers with their end times, so it's closed and reopened like the others: they carry on.
	// It's first asked to close the normal way, so it saves the very last change, then ended if it's still there.
	let gentlyClosed = false;
	if (key === 'flipfuse' && findExe(a) && (await isRunning(exeOf(a)))) {
		gentlyClosed = true;
		await askClose(exeOf(a));
		await sleep(1500);
	}
	const L = D.latest[key] || {};
	if (!L.url)
		throw new Error(
			"Couldn't find the " +
				OSN +
				' file in the newest release. Click Check for updates and try again.'
		);
	const zipped = !LNX && !!a.win.zip;
	if (!LNX) installRoot(true); // C:\Users\<you>\aGolden made now, if it's the place and isn't there yet
	// a zipped app's file is downloaded beside where it goes (the install folder), not into Temp
	const tmp = zipped
		? path.join(path.dirname(path.dirname(defaultPath(a))), '.' + a.win.folder + '-update.zip')
		: path.join(os.tmpdir(), 'aGoldenHub-' + a.win.exe);
	if (zipped && !L.sha)
		throw new Error(
			"GitHub didn't give this file's SHA-256, so it isn't installed. Click Check for updates and try again."
		);
	fs.mkdirSync(path.dirname(tmp), { recursive: true });
	await download(key, L.url, tmp);
	try {
		ulog(key + ': downloaded ' + path.basename(tmp) + ' (' + fs.statSync(tmp).size + ' bytes)');
	} catch {}
	// it must be exactly the file GitHub lists for that release (its SHA-256), or it isn't used
	if (L.sha) {
		const got = await new Promise((r) => {
			const h = createHash('sha256');
			fs.createReadStream(tmp)
				.on('data', (d) => h.update(d))
				.on('end', () => r(h.digest('hex')))
				.on('error', () => r(''));
		});
		if (got !== L.sha) {
			try {
				fs.unlinkSync(tmp);
			} catch {}
			throw new Error(
				"The download didn't match the SHA-256 GitHub lists for it, so it wasn't used. Try again."
			);
		}
	}
	if (key === 'hub') {
		if (!selfExe)
			throw new Error(
				'aGoldenHub can only update itself when it runs as its own ' +
					(LNX ? 'AppImage' : 'exe') +
					' (not from the source).'
			);
		if (LNX) {
			try {
				lnx.place(tmp, selfExe);
			} finally {
				try {
					fs.unlinkSync(tmp);
				} catch {}
			}
			lnx.restartInto(selfExe);
			state.quitting = true;
			setTimeout(() => app.quit(), 400);
			return {
				note: 'aGoldenHub restarts with the new version in a few seconds.'
			};
		}
		const script = path.join(os.tmpdir(), 'aGoldenHub-update.cmd'),
			lg = ulogFile();
		ulog('hub: restarting into ' + (L.version || '?') + ' (' + selfExe + ')');
		fs.writeFileSync(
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
				`del "${tmp}"`,
				'del "%~f0"'
			].join('\r\n')
		);
		spawn('cmd.exe', ['/c', script], {
			detached: true,
			stdio: 'ignore',
			windowsHide: true
		}).unref();
		state.quitting = true;
		setTimeout(() => app.quit(), 400);
		return {
			note: 'aGoldenHub restarts with the new version in a few seconds.'
		};
	}
	const found = findExe(a);
	// a zipped app replaces a whole folder: only one that already holds that app's folder (its resources beside the exe),
	// never the folder a single-file copy was sitting in (Downloads, the desktop): that one goes to %LOCALAPPDATA%\Programs
	const existing =
		zipped &&
		found &&
		!fs.existsSync(path.join(path.dirname(found), 'resources')) &&
		path.basename(path.dirname(found)).toLowerCase() !== a.win.folder.toLowerCase()
			? ''
			: found;
	const target = existing || defaultPath(a);
	// close the app if it's open (force, so it can't hold the file), and reopen it afterwards
	const running = found ? path.basename(found) : a.win.exe;
	const wasRunning = (found ? await closeApp(running) : false) || gentlyClosed;
	if (wasRunning) progress(key, 100, 'Closed ' + a.name + ', replacing it…');
	ulog(
		key +
			': ' +
			(wasRunning ? 'was open (closed) · ' : '') +
			'replacing ' +
			target +
			(found && found !== target ? ' (found at ' + found + ')' : '')
	);
	try {
		fs.mkdirSync(path.dirname(target), { recursive: true });
		let lastErr = null;
		// zipped: unpacked by Windows' own tar.exe next to the app's folder, then copied over it (its settings folder, in
		// %APPDATA%, isn't touched)
		let unz = '';
		if (zipped) {
			unz = path.join(path.dirname(path.dirname(target)), '.' + a.win.folder + '-new');
			fs.rmSync(unz, { recursive: true, force: true });
			fs.mkdirSync(unz, { recursive: true });
			const tar = path.join(
				process.env.SystemRoot || process.env.WINDIR || 'C:\\Windows',
				'System32',
				'tar.exe'
			);
			const { ok } = await run(tar, ['-xf', tmp, '-C', unz], { timeout: 300000 });
			const top = path.join(unz, a.win.folder);
			if (!ok || !fs.existsSync(path.join(top, a.win.exe))) {
				fs.rmSync(unz, { recursive: true, force: true });
				throw new Error(
					"Couldn't unpack " + a.win.zip + " (Windows' tar.exe, part of Windows 10 and 11)."
				);
			}
			unz = top;
		}
		for (let i = 0; i < 20; i++) {
			// Windows can take a moment to let go of a closed exe
			try {
				if (LNX) lnx.place(tmp, target);
				else if (zipped)
					fs.cpSync(unz, path.dirname(target), {
						recursive: true,
						force: true
					});
				else fs.copyFileSync(tmp, target);
				lastErr = null;
				break;
			} catch (e) {
				lastErr = e;
				if (!['EBUSY', 'EPERM', 'EACCES'].includes(e.code)) throw e;
				if (i === 4) await closeApp(a.win.exe);
				await sleep(500);
			}
		}
		if (lastErr)
			throw new Error(
				LNX
					? `Couldn't replace ${a.name} (${lastErr.code || lastErr.message}). Close it and click Update again.`
					: `Couldn't replace ${a.name}: Windows still has it open. Restart the PC and click Update again.`
			);
	} finally {
		try {
			fs.unlinkSync(tmp);
		} catch {}
		if (zipped) {
			try {
				fs.rmSync(path.join(path.dirname(path.dirname(target)), '.' + a.win.folder + '-new'), {
					recursive: true,
					force: true
				});
			} catch {}
		}
	}
	D.paths[key] = target;
	D.installedVer[key] = {
		version: L.version,
		path: target,
		sig: LNX ? fileSig(target) : undefined
	};
	delete D.notified[key];
	save();
	state.exeMap = null;
	try {
		const st = fs.statSync(target);
		ulog(
			key +
				': ' +
				target +
				' is now ' +
				st.size +
				' bytes, changed ' +
				new Date(st.mtimeMs).toISOString()
		);
	} catch (e) {
		ulog(key + ": can't read the new file: " + e.message);
	}
	if (wasRunning) {
		try {
			if (LNX) lnx.launch(target);
			else
				spawn(target, [], {
					cwd: path.dirname(target),
					detached: true,
					stdio: 'ignore'
				}).unref();
		} catch {}
	}
	if ((!existing && D.shortcut) || LNX) startMenuShortcut(a, target); // Windows: only when "Add a Start-menu shortcut when installing an app" is on (Linux: only when "Add apps to the app menu" is on, checked inside)
	return {
		note: existing
			? `${a.name} is updated to ${tidy(L.version)}.` +
				(wasRunning ? ' It was open, so it was closed and reopened.' : '')
			: LNX
				? `${a.name} is installed in ${target}` +
					(D.menu
						? ' and added to your app menu.'
						: '. Open it from here, or turn on "Add apps to the app menu" in Settings.')
				: `${a.name} is installed.` +
					(D.shortcut ? " It's in your Start menu." : ' Open it from here with Open.')
	};
}

export { install };

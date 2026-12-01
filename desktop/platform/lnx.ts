// aGoldenHub on Linux: what Windows does with tasklist / taskkill / Start-menu shortcuts / the Run key, done the Linux way.
// Only used when process.platform is "linux". Everything stays in your own home folder (no admin, no sudo):
//   the apps:              ~/Applications/<name>.AppImage (the usual place for AppImages)
//   app-menu entries:      ~/.local/share/applications/<file name>.desktop + an icon in ~/.local/share/icons (only when
//                          "Add apps to the app menu" is on)
//   start when signing in: ~/.config/autostart/<file name>.desktop (only when "Start when I sign in" is on)
// Each entry is named after the app's own file name, so different editions of the
// same app on one computer never touch each other's entries.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import type { App } from '../base/index.js';

const HOME = os.homedir();
const XDG_DATA = process.env.XDG_DATA_HOME || path.join(HOME, '.local', 'share');
const XDG_CONFIG = process.env.XDG_CONFIG_HOME || path.join(HOME, '.config');
export const APPS_DIR = path.join(HOME, 'Applications');
export const DATA_HOME = XDG_DATA;
const MENU_DIR = path.join(XDG_DATA, 'applications'),
	ICON_DIR = path.join(XDG_DATA, 'icons'),
	AUTO_DIR = path.join(XDG_CONFIG, 'autostart');

/** one running program: its process id, its file, and (read from its environment) the AppImage it came from */
interface Proc {
	pid: number;
	exe: string;
	img: string;
}

const base = (p: string | null | undefined): string =>
	path
		.basename(String(p || '').replace(/ \(deleted\)$/, ''))
		.toLowerCase()
		.replace(/\.(appimage|exe)$/i, '');
/* Your own running programs. An AppImage shows up twice: the small program that opens it (its file is the AppImage
   itself) and the app inside (told where it came from by APPIMAGE=...). Both count as that app. */
function procs(withEnv: boolean): Proc[] {
	const out: Proc[] = [],
		me = process.getuid ? process.getuid() : -1;
	let list: string[] = [];
	try {
		list = fs.readdirSync('/proc');
	} catch {
		return out;
	}
	for (const d of list) {
		if (!/^\d+$/.test(d)) continue;
		const pid = +d;
		if (pid === process.pid) continue;
		try {
			if (me >= 0 && fs.statSync(`/proc/${d}`).uid !== me) continue;
		} catch {
			continue;
		}
		let exe = '';
		try {
			exe = fs.readlinkSync(`/proc/${d}/exe`);
		} catch {}
		let img = '';
		if (withEnv) {
			try {
				const m = /(?:^|\0)APPIMAGE=([^\0]*)/.exec(fs.readFileSync(`/proc/${d}/environ`, 'latin1'));
				if (m?.[1] !== undefined) img = m[1];
			} catch {}
		}
		out.push({ pid, exe, img });
	}
	return out;
}
/** Names (lower case, without ".AppImage") of every program running under your account. */
export const names = (): Set<string> => {
	const s = new Set<string>();
	for (const p of procs(true)) {
		if (p.exe) s.add(base(p.exe));
		if (p.img) s.add(base(p.img));
	}
	return s;
};
const pidsOf = (file: string): number[] => {
	const n = base(file);
	return procs(true)
		.filter((p) => base(p.exe) === n || base(p.img) === n)
		.map((p) => p.pid);
};
/** Closes an app: the normal way (SIGTERM, like clicking its X), or right away (force: SIGKILL). True when one was running. */
export const end = (file: string, force?: boolean): boolean => {
	const pids = pidsOf(file);
	let hit = false;
	for (const pid of pids) {
		try {
			process.kill(pid, force ? 'SIGKILL' : 'SIGTERM');
			hit = true;
		} catch {}
	}
	return hit;
};
/* AppImages open themselves through FUSE. Many newer systems (Ubuntu 24.04 and later, for one) don't come with the
   libfuse2 the Electron apps' AppImages need: then the app is unpacked to a temporary folder and run from there instead
   (APPIMAGE_EXTRACT_AND_RUN, a standard AppImage switch: a few seconds slower to open, otherwise the same). */
let fuseOk: boolean | null = null;
export const fuse = (): boolean => {
	if (fuseOk !== null) return fuseOk;
	const lib = [
		'/usr/lib/x86_64-linux-gnu/libfuse.so.2',
		'/lib/x86_64-linux-gnu/libfuse.so.2',
		'/usr/lib64/libfuse.so.2',
		'/lib64/libfuse.so.2',
		'/usr/lib/libfuse.so.2'
	].some((f) => fs.existsSync(f));
	return (fuseOk = lib && fs.existsSync('/dev/fuse'));
};
/** Starts an AppImage by itself (not through xdg-open, which may open the file in a text editor instead). */
/** the environment for an AppImage this app starts: without aGoldenHub's own AppImage variables, and run unpacked where there is no FUSE */
const childEnv = (): NodeJS.ProcessEnv => {
	const env: NodeJS.ProcessEnv = { ...process.env };
	for (const k of ['APPIMAGE', 'APPDIR', 'ARGV0', 'OWD']) delete env[k];
	if (!fuse()) env['APPIMAGE_EXTRACT_AND_RUN'] = '1';
	return env;
};

export const launch = (file: string, args?: string[]): void => {
	try {
		fs.chmodSync(file, 0o755);
	} catch {}
	const env = childEnv();
	const p = spawn(file, args ?? [], {
		cwd: path.dirname(file),
		env,
		detached: true,
		stdio: 'ignore'
	});
	p.on('error', () => {});
	p.unref();
};
/** Puts a new AppImage in place: written beside it first, then swapped in (a running AppImage can't be written over). */
export const place = (tmp: string, target: string): void => {
	fs.mkdirSync(path.dirname(target), { recursive: true });
	const t = `${target}.new`;
	fs.copyFileSync(tmp, t);
	fs.chmodSync(t, 0o755);
	fs.renameSync(t, target);
};
/** aGoldenHub updating itself: the new file is swapped in, and started again 2 seconds after this copy has quit. */
export const restartInto = (self: string): void => {
	const env = childEnv();
	const p = spawn('sh', ['-c', 'sleep 2; nohup "$0" >/dev/null 2>&1 &', self], {
		env,
		detached: true,
		stdio: 'ignore'
	});
	p.on('error', () => {});
	p.unref();
};

/* ---- app-menu entries (only while "Add apps to the app menu" is on) */
const esc = (s: unknown): string => String(s).replace(/[\r\n]/g, ' ');
const q = (p: unknown): string => `"${String(p).replace(/(["`$\\])/g, '\\$1')}"`;
const idOf = (file: string): string =>
	path
		.basename(String(file))
		.replace(/\.appimage$/i, '')
		.replace(/[^\w.-]/g, '');
const menuFile = (id: string): string => path.join(MENU_DIR, `${id}.desktop`);
const iconFile = (id: string): string => path.join(ICON_DIR, `${id}.png`);
/** a: the app (name, desc); file: its AppImage; png: its icon. The entry's name is the file's name without .AppImage. */
export const menuAdd = (a: App, file: string, png: Buffer | null): boolean => {
	const id = idOf(file);
	try {
		fs.mkdirSync(MENU_DIR, { recursive: true });
		let icon = 'application-x-executable';
		if (png) {
			try {
				fs.mkdirSync(ICON_DIR, { recursive: true });
				fs.writeFileSync(iconFile(id), png);
				icon = iconFile(id);
			} catch {}
		}
		fs.writeFileSync(
			menuFile(id),
			[
				'[Desktop Entry]',
				'Type=Application',
				`Name=${esc(a.name)}`,
				`Comment=${esc(a.desc || '')}`,
				`Exec=${q(file)}`,
				`Icon=${icon}`,
				'Terminal=false',
				'Categories=Utility;',
				`X-aGoldenHub=${a.key}`,
				''
			].join('\n')
		);
		return true;
	} catch {
		return false;
	}
};
/** Removes the entry made for this file (only if aGoldenHub made it: it carries the X-aGoldenHub line). */
export const menuRemove = (file: string): void => {
	const id = idOf(file),
		f = menuFile(id);
	try {
		if (!/^X-aGoldenHub=/m.test(fs.readFileSync(f, 'utf8'))) return;
	} catch {
		return;
	}
	for (const x of [f, iconFile(id)]) {
		try {
			fs.unlinkSync(x);
		} catch {}
	}
};

/* ---- starting when you sign in (~/.config/autostart) */
export const autostart = (name: string, file: string, on: boolean, args: string[]): void => {
	if (!file) return;
	const f = path.join(AUTO_DIR, `${idOf(file)}.desktop`);
	try {
		if (!on) {
			fs.unlinkSync(f);
			return;
		}
		fs.mkdirSync(AUTO_DIR, { recursive: true });
		fs.writeFileSync(
			f,
			[
				'[Desktop Entry]',
				'Type=Application',
				`Name=${esc(name)}`,
				`Exec=${[q(file)].concat(args || []).join(' ')}`,
				'Terminal=false',
				'X-GNOME-Autostart-enabled=true',
				''
			].join('\n')
		);
	} catch {}
};
/** Removes every "start when I sign in" entry that starts this file (an app may have made its own). */
export const autostartRemoveFor = (file: string): number => {
	let n = 0;
	try {
		for (const f of fs.readdirSync(AUTO_DIR)) {
			if (!f.endsWith('.desktop')) continue;
			const p = path.join(AUTO_DIR, f);
			try {
				const t = fs.readFileSync(p, 'utf8');
				if (
					/^Exec=/m.test(t) &&
					t.split('\n').some((l) => l.startsWith('Exec=') && l.includes(file))
				) {
					fs.unlinkSync(p);
					n++;
				}
			} catch {}
		}
	} catch {}
	return n;
};

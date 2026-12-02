import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { afterAll, describe, expect, test, vi } from 'vitest';
import type { App } from '../../src/base/index.js';

const { root } = await vi.hoisted(async () => {
	const { tempDir } = await import('../support/fixtures.js');
	const root = tempDir();
	// where the app menu and autostart entries go: read when lnx.ts loads
	process.env.XDG_DATA_HOME = `${root}/share`;
	process.env.XDG_CONFIG_HOME = `${root}/config`;
	return { root };
});
const lnx = await import('../../src/platform/lnx.js');

afterAll(() => {
	fs.rmSync(root, { recursive: true, force: true });
});
const app: App = { key: 'timer', name: 'Timer\nX', icon: '', desc: 'Counts', repo: 'r', on: [] };
const menuFile = path.join(root, 'share', 'applications', 'MyTimer.desktop');
const iconFile = path.join(root, 'share', 'icons', 'MyTimer.png');

describe('app menu entries', () => {
	const file = '/home/me/Apps/My "Timer".AppImage';
	test('menuAdd writes an entry named after the file (only safe characters), with its icon and a quoted Exec line', async () => {
		expect(await lnx.menuAdd(app, file, Buffer.from('png'))).toBe(true);
		const text = fs.readFileSync(menuFile, 'utf8');
		expect(text).toContain('Name=Timer X'); // no line break can sneak in a line of its own
		expect(text).toContain('Exec="/home/me/Apps/My \\"Timer\\".AppImage"');
		expect(text).toContain(`Icon=${iconFile}`);
		expect(text).toMatch(/^X-aGoldenHub=timer$/m);
		expect(fs.readFileSync(iconFile, 'utf8')).toBe('png');
	});
	test('menuRemove deletes the entry and its icon', async () => {
		await lnx.menuRemove(file);
		expect(fs.existsSync(menuFile)).toBe(false);
		expect(fs.existsSync(iconFile)).toBe(false);
	});
	test('menuRemove leaves alone an entry aGoldenHub did not make', async () => {
		fs.mkdirSync(path.dirname(menuFile), { recursive: true });
		fs.writeFileSync(menuFile, '[Desktop Entry]\nName=Mine\n');
		await lnx.menuRemove(file);
		expect(fs.existsSync(menuFile)).toBe(true);
	});
	test('without an icon the generic one is used', async () => {
		await lnx.menuAdd(app, '/x/Plain.AppImage', null);
		const text = fs.readFileSync(path.join(root, 'share', 'applications', 'Plain.desktop'), 'utf8');
		expect(text).toContain('Icon=application-x-executable');
	});
});

describe('autostart', () => {
	const auto = path.join(root, 'config', 'autostart');
	test('on writes the entry with its arguments, off removes it, no file does nothing', async () => {
		await lnx.autostart('Hub', '/a/aGoldenHub.AppImage', true, ['--hidden']);
		const f = path.join(auto, 'aGoldenHub.desktop');
		expect(fs.readFileSync(f, 'utf8')).toContain('Exec="/a/aGoldenHub.AppImage" --hidden');
		await lnx.autostart('Hub', '/a/aGoldenHub.AppImage', false, []);
		expect(fs.existsSync(f)).toBe(false);
		await lnx.autostart('Hub', '', true, []);
		expect(fs.readdirSync(auto)).toEqual([]);
	});
	test('autostartRemoveFor removes every entry that starts that file, and only those', async () => {
		fs.mkdirSync(auto, { recursive: true });
		fs.writeFileSync(path.join(auto, 'a.desktop'), 'Exec=/x/Timer.AppImage --tray\n');
		fs.writeFileSync(path.join(auto, 'b.desktop'), 'Name=x\nExec="/x/Timer.AppImage"\n');
		fs.writeFileSync(path.join(auto, 'c.desktop'), 'Exec=/x/Other.AppImage\n');
		fs.writeFileSync(path.join(auto, 'd.txt'), 'Exec=/x/Timer.AppImage\n');
		fs.writeFileSync(path.join(auto, 'e.desktop'), 'Comment=/x/Timer.AppImage\n');
		expect(await lnx.autostartRemoveFor('/x/Timer.AppImage')).toBe(2);
		expect(fs.readdirSync(auto).sort()).toEqual(['c.desktop', 'd.txt', 'e.desktop']);
	});
	test('autostartRemoveFor without the folder is 0', async () => {
		fs.rmSync(auto, { recursive: true });
		expect(await lnx.autostartRemoveFor('/x/Timer.AppImage')).toBe(0);
	});
});

describe('place', () => {
	test('puts the new file in place (making the folder), runnable, with nothing left beside it', async () => {
		const tmp = path.join(root, 'download.tmp');
		fs.writeFileSync(tmp, 'new version');
		const target = path.join(root, 'Applications', 'Timer.AppImage');
		await lnx.place(tmp, target);
		expect(fs.readFileSync(target, 'utf8')).toBe('new version');
		expect(fs.readdirSync(path.dirname(target))).toEqual(['Timer.AppImage']);
		if (process.platform !== 'win32') expect(fs.statSync(target).mode & 0o777).toBe(0o755);
		expect(fs.existsSync(tmp)).toBe(true); // the download itself is the caller's to delete
	});
});

describe.runIf(process.platform === 'linux')('running programs (/proc)', () => {
	test('an AppImage counts by the file it came from, and end() closes it', async () => {
		// a program run from an AppImage carries APPIMAGE=<its file> in its environment
		const child = spawn(process.execPath, ['-e', 'setTimeout(() => {}, 20000)'], {
			env: { ...process.env, APPIMAGE: '/apps/FakeTest.AppImage' },
			stdio: 'ignore'
		});
		const exited = new Promise((r) => child.once('exit', r));
		try {
			await new Promise((r) => child.once('spawn', r));
			expect((await lnx.names()).has('faketest')).toBe(true);
			expect(await lnx.end('/elsewhere/FakeTest.AppImage', true)).toBe(true);
			await exited;
			expect((await lnx.names()).has('faketest')).toBe(false);
			expect(await lnx.end('FakeTest.AppImage')).toBe(false);
		} finally {
			child.kill();
		}
	});
});

import fs from 'node:fs';
import { afterAll, beforeEach, describe, expect, test, vi } from 'vitest';

const { root } = await vi.hoisted(async () => {
	const { tempDir } = await import('../support/fixtures.js');
	return { root: tempDir() };
});
const M = vi.hoisted(() => ({ findApp: vi.fn(), download: vi.fn() }));
vi.mock('electron', async () => (await import('../support/fixtures.js')).electronStub(root));
vi.mock('../../src/base/index.js', async (load) => ({
	...(await load<typeof import('../../src/base/index.js')>()),
	LNX: true
}));
vi.mock('../../src/core/index.js', async (load) => ({
	...(await load<typeof import('../../src/core/index.js')>()),
	findApp: M.findApp,
	findExe: () => Promise.resolve(''),
	ulog: () => {}
}));
vi.mock('../../src/actions/download.js', () => ({ download: M.download, progress: () => {} }));

const { install } = await import('../../src/actions/install.js');
const { D } = await import('../../src/core/settings.js');

const app = (key: string) => ({
	key,
	name: key,
	on: [],
	win: { exe: `${key}.AppImage`, folder: key, data: key }
});
beforeEach(() => {
	M.findApp.mockReset();
	M.download.mockReset();
	D.latest = {};
});
afterAll(() => {
	fs.rmSync(root, { recursive: true, force: true });
});

describe('install', () => {
	test('two asks for the same app at once share one install', async () => {
		let release: () => void = () => {};
		M.findApp.mockImplementation((k: string) => app(k));
		D.latest['timer'] = { url: 'https://x/timer', version: '1.0.0', sha: 'f' };
		M.download.mockImplementation(
			() =>
				new Promise<void>(
					(r) =>
						(release = () => {
							r();
						})
				)
		);
		const a = install('timer', false);
		const b = install('timer', true);
		expect(b).toBe(a);
		await vi.waitFor(() => {
			expect(M.download).toHaveBeenCalledTimes(1);
		});
		release();
		await expect(a).rejects.toThrow(/SHA-256/); // the stub wrote nothing, so the check fails
		// once it has ended, the next ask starts a new one
		M.download.mockRejectedValueOnce(new Error('again'));
		await expect(install('timer', false)).rejects.toThrow('again');
	});
	test("aGoldenHub's own update is refused without a SHA-256 (it would run unchecked)", async () => {
		M.findApp.mockImplementation((k: string) => app(k));
		D.latest['hub'] = { url: 'https://x/hub', version: '2.0.0' };
		await expect(install('hub', false)).rejects.toThrow(/SHA-256/);
		expect(M.download).not.toHaveBeenCalled();
	});
	test('another app without a SHA-256 is still installed (logged as unchecked)', async () => {
		M.findApp.mockImplementation((k: string) => app(k));
		D.latest['timer'] = { url: 'https://x/timer', version: '1.0.0' };
		M.download.mockRejectedValueOnce(new Error('reached the download'));
		await expect(install('timer', false)).rejects.toThrow('reached the download');
	});
});

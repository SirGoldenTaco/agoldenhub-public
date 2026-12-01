import fs from 'node:fs';
import path from 'node:path';
import { afterAll, beforeEach, describe, expect, test, vi } from 'vitest';

const { root } = await vi.hoisted(async () => {
	const { tempDir } = await import('../support/fixtures.js');
	return { root: tempDir() };
});
vi.mock('electron', async () => (await import('../support/fixtures.js')).electronStub(root));

const { D, bucket, loadData, save, saved } = await import('../../src/core/settings.js');

const hubJson = path.join(root, 'userData', 'hub.json');
const onDisk = (): unknown => JSON.parse(fs.readFileSync(hubJson, 'utf8'));
const DEFAULTS = structuredClone(D);

beforeEach(async () => {
	await saved();
	for (const k of Object.keys(D)) Reflect.deleteProperty(D, k);
	Object.assign(D, structuredClone(DEFAULTS));
	fs.rmSync(path.join(root, 'userData'), { recursive: true, force: true });
});
afterAll(() => {
	fs.rmSync(root, { recursive: true, force: true });
});

describe('loadData', () => {
	test('without hub.json the defaults stay', async () => {
		await loadData();
		expect(D).toEqual(DEFAULTS);
	});
	test('what was saved is laid over the defaults', async () => {
		fs.mkdirSync(path.dirname(hubJson), { recursive: true });
		fs.writeFileSync(hubJson, JSON.stringify({ notify: true, paths: { timer: '/x' } }));
		await loadData();
		expect(D.notify).toBe(true);
		expect(D.paths).toEqual({ timer: '/x' });
		expect(D.latest).toEqual({}); // untouched default
	});
	test('a broken or non-object file is ignored', async () => {
		fs.mkdirSync(path.dirname(hubJson), { recursive: true });
		for (const text of ['{broken', '[1,2]', 'null', '7']) {
			fs.writeFileSync(hubJson, text);
			await loadData();
			expect(D).toEqual(DEFAULTS);
		}
	});
});

describe('save', () => {
	test('writes the settings, making the folder, with no temporary file left', async () => {
		D.notify = true;
		await save();
		expect(onDisk()).toMatchObject({ notify: true });
		expect(fs.readdirSync(path.dirname(hubJson))).toEqual(['hub.json']);
	});
	test('saves asked for at once end with the newest settings on disk', async () => {
		const all: Promise<void>[] = [];
		for (let i = 1; i <= 25; i++) {
			D.checkedAt = i;
			all.push(save());
			if (i % 5 === 0) await new Promise((r) => setTimeout(r, 1));
		}
		await Promise.all(all);
		expect(onDisk()).toMatchObject({ checkedAt: 25 });
	});
	test('saves asked for while one is being written become one more write', async () => {
		D.checkedAt = 1;
		const first = save();
		await Promise.resolve();
		await Promise.resolve();
		D.checkedAt = 2;
		const second = save();
		D.checkedAt = 3;
		const third = save();
		expect(third).toBe(second);
		await Promise.all([first, second, third]);
		expect(onDisk()).toMatchObject({ checkedAt: 3 });
	});
	test('saved() waits for the write in flight', async () => {
		D.checkedAt = 42;
		void save();
		await saved();
		expect(onDisk()).toMatchObject({ checkedAt: 42 });
	});
	test('a failed write is dropped, and the next save still works', async () => {
		// a folder where hub.json's folder should be: the write fails
		fs.mkdirSync(root, { recursive: true });
		fs.writeFileSync(path.join(root, 'userData'), 'a file, not a folder');
		await expect(save()).resolves.toBeUndefined();
		fs.rmSync(path.join(root, 'userData'));
		D.checkedAt = 9;
		await save();
		expect(onDisk()).toMatchObject({ checkedAt: 9 });
	});
});

describe('bucket', () => {
	test('makes the optional part once and gives the same object after', () => {
		expect(D.admin).toBeUndefined();
		const a = bucket('admin');
		a['timer'] = true;
		expect(bucket('admin')).toBe(a);
		expect(D.admin).toEqual({ timer: true });
	});
});

import { assert, test } from 'vitest';
import * as s from '../desktop/base/security.js';

test('isWebUrl only lets http(s) through', () => {
	assert.isTrue(s.isWebUrl('https://github.com/x'));
	for (const u of [
		'file:///etc/passwd',
		'javascript:alert(1)',
		'ms-msdt:/x',
		'smb://h/s',
		'',
		null,
		'not a url'
	])
		assert.strictEqual(s.isWebUrl(u), false, String(u));
});

test('router: own entries only, plain args, errors contained', async () => {
	const route = s.createRouter({
		ok: (a) => a,
		boom: () => {
			throw new Error('bad');
		}
	});
	assert.deepStrictEqual(await route('ok', { a: 1 }), { a: 1 });
	assert.deepStrictEqual(await route('ok', [1]), {});
	assert.deepStrictEqual(await route('ok', null), {});
	assert.deepStrictEqual(await route('boom', {}), { error: 'bad' });
	for (const n of ['constructor', '__proto__', 'toString', 'hasOwnProperty', 1, null])
		assert.deepStrictEqual(await route(n, {}), { error: 'Not found' }, String(n));
});

test('trusted sender must be the built page', () => {
	const page = 'file:///app/ui-build/index.html';
	assert.isTrue(s.isTrustedSender({ senderFrame: { url: `${page}#x` } }, page));
	assert.strictEqual(
		s.isTrustedSender({ senderFrame: { url: 'https://evil.example/' } }, page),
		false
	);
	assert.strictEqual(s.isTrustedSender({}, page), false);
});

test('navigation stays inside the app', () => {
	assert.isTrue(s.isInternalNavigation('file:///a/index.html#x', 'file:///a/index.html'));
	assert.strictEqual(s.isInternalNavigation('https://evil.example', 'file:///a/index.html'), false);
});

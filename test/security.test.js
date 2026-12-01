import test from 'node:test';
import assert from 'node:assert/strict';
import * as s from '../desktop/base/security.js';

test('isWebUrl only lets http(s) through', () => {
	assert.ok(s.isWebUrl('https://github.com/x'));
	for (const u of [
		'file:///etc/passwd',
		'javascript:alert(1)',
		'ms-msdt:/x',
		'smb://h/s',
		'',
		null,
		'not a url'
	])
		assert.equal(s.isWebUrl(u), false, String(u));
});

test('router: own entries only, plain args, errors contained', async () => {
	const route = s.createRouter({
		ok: (a) => a,
		boom: () => {
			throw new Error('bad');
		}
	});
	assert.deepEqual(await route('ok', { a: 1 }), { a: 1 });
	assert.deepEqual(await route('ok', [1]), {});
	assert.deepEqual(await route('ok', null), {});
	assert.deepEqual(await route('boom', {}), { error: 'bad' });
	for (const n of ['constructor', '__proto__', 'toString', 'hasOwnProperty', 1, null])
		assert.deepEqual(await route(n, {}), { error: 'Not found' }, String(n));
});

test('trusted sender must be the built page', () => {
	const page = 'file:///app/ui-build/index.html';
	assert.ok(s.isTrustedSender({ senderFrame: { url: page + '#x' } }, page));
	assert.equal(s.isTrustedSender({ senderFrame: { url: 'https://evil.example/' } }, page), false);
	assert.equal(s.isTrustedSender({}, page), false);
});

test('navigation stays inside the app', () => {
	assert.ok(s.isInternalNavigation('file:///a/index.html#x', 'file:///a/index.html'));
	assert.equal(s.isInternalNavigation('https://evil.example', 'file:///a/index.html'), false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { parseRegQuery } from '../desktop/platform/registry.js';

test('reg query rows keep their key, names with spaces, and data', () => {
	const out =
		'HKEY_CURRENT_USER\\A\\1\r\n    ExecutablePath    REG_SZ    C:\\a\\b.exe\r\n    IsPromoted    REG_DWORD    0x0\r\n\r\n' +
		'HKEY_CURRENT_USER\\B\r\n    My Value    REG_SZ    foo bar\r\n';
	assert.deepEqual(parseRegQuery(out), [
		{ key: 'HKEY_CURRENT_USER\\A\\1', name: 'ExecutablePath', data: 'C:\\a\\b.exe' },
		{ key: 'HKEY_CURRENT_USER\\A\\1', name: 'IsPromoted', data: '0x0' },
		{ key: 'HKEY_CURRENT_USER\\B', name: 'My Value', data: 'foo bar' }
	]);
	assert.deepEqual(parseRegQuery(''), []);
});

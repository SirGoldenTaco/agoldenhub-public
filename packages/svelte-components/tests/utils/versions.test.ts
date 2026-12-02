import { describe, expect, test } from 'vitest';
import { compareVersions, needsUpdate, tidyVersion } from '../../src/utils/versions.js';

describe('compareVersions', () => {
	test.each([
		['1.10.0', '1.9.0', 1],
		['v1.2', '1.2.0', 0],
		['1.2', '1.2.1', -1],
		['2', '1.99.99', 1],
		['v2.0.0', 'v2', 0],
		['1.0.10', '1.0.9', 1],
		['', '', 0],
		['', '0.0.1', -1],
		// parts that aren't numbers count as 0; a number prefix is read
		['1.x', '1.0', 0],
		['1.2-beta', '1.2', 0],
		['1.3rc1', '1.2', 1]
	])('%j vs %j is %d', (a, b, expected) => {
		expect(compareVersions(a, b)).toBe(expected);
		expect(compareVersions(b, a)).toBe(-expected || 0);
	});

	test('only one leading v is dropped', () => {
		expect(compareVersions('vv1', '0')).toBe(0);
	});
});

describe('tidyVersion', () => {
	test.each([
		['v1.2.0', '1.2'],
		['1.0.0.0', '1.0'],
		['1.0', '1.0'],
		['1', '1'],
		['1.2.3', '1.2.3'],
		['1.2.0.3', '1.2.0.3'],
		['  v3.1.0  ', '3.1'],
		['', ''],
		[null, ''],
		[undefined, '']
	])('%j -> %j', (version, expected) => {
		expect(tidyVersion(version)).toBe(expected);
	});
});

describe('needsUpdate', () => {
	const app = { here: true, installed: true, selfUpdates: false, latest: '1.3', version: '1.2' };

	test('installed here, not self-updating, newer release', () => {
		expect(needsUpdate(app)).toBe(true);
		expect(needsUpdate({ ...app, latest: 'v1.10', version: '1.9.0' })).toBe(true);
	});

	test.each([
		['self-updating', { selfUpdates: true }],
		['no release known', { latest: '' }],
		['installed version unknown', { version: '' }],
		['not installed', { installed: false }],
		['not on this device', { here: false }],
		['same version', { latest: 'v1.2.0' }],
		['installed is newer', { latest: '1.1' }]
	])('false when %s', (_, change) => {
		expect(needsUpdate({ ...app, ...change })).toBe(false);
	});
});

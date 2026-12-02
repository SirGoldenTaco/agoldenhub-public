import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { PressToConfirm } from '../src/press-to-confirm.svelte.js';

beforeEach(() => {
	vi.useFakeTimers();
});
afterEach(() => {
	vi.useRealTimers();
});

test('acts only on the Nth press, then starts over', () => {
	const presses = new PressToConfirm(3, 1000);
	expect(presses.left).toBe(3);
	expect(presses.isArmed).toBe(false);
	expect(presses.press()).toBe(false);
	expect(presses.isArmed).toBe(true);
	expect(presses.left).toBe(2);
	expect(presses.press()).toBe(false);
	expect(presses.press()).toBe(true);
	expect(presses.left).toBe(3);
	expect(presses.isArmed).toBe(false);
	expect(vi.getTimerCount()).toBe(0);
});

test('one press needed: every press acts', () => {
	const presses = new PressToConfirm(1, 1000);
	expect(presses.press()).toBe(true);
	expect(presses.press()).toBe(true);
	expect(presses.isArmed).toBe(false);
});

test('waiting longer than the window between presses disarms', () => {
	const presses = new PressToConfirm(3, 1000);
	presses.press();
	vi.advanceTimersByTime(999);
	expect(presses.isArmed).toBe(true);
	presses.press();
	vi.advanceTimersByTime(999);
	expect(presses.left).toBe(1);
	vi.advanceTimersByTime(1);
	expect(presses.left).toBe(3);
	expect(presses.press()).toBe(false);
});

test('disarm starts over at once and cancels the timer', () => {
	const presses = new PressToConfirm(2, 1000);
	presses.press();
	presses.disarm();
	expect(presses.isArmed).toBe(false);
	expect(vi.getTimerCount()).toBe(0);
});

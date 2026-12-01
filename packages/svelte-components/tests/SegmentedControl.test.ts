import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import SegmentedControl from '../src/SegmentedControl.svelte';

const OPTIONS = [
	{ value: 'dark', label: 'Dark' },
	{ value: 'light', label: 'Light' },
	{ value: 'amoled', label: 'AMOLED' }
] as const;
type Theme = (typeof OPTIONS)[number]['value'];

const show = (over: { value?: Theme; variant?: 'view' | 'theme'; dataAttribute?: string } = {}) => {
	const onselect = vi.fn<(value: Theme) => void>();
	const result = render(SegmentedControl<Theme>, {
		props: { options: OPTIONS, value: 'light', onselect, label: 'Theme', id: 'agth', ...over }
	});
	return { onselect, ...result };
};

describe('SegmentedControl', () => {
	test('a labelled group with one button per option, in order', () => {
		show();
		const group = screen.getByRole('group', { name: 'Theme' });
		expect(group).toHaveAttribute('id', 'agth');
		expect(screen.getAllByRole('button').map((button) => button.textContent.trim())).toEqual([
			'Dark',
			'Light',
			'AMOLED'
		]);
	});

	test('only the chosen one is pressed', () => {
		show();
		expect(screen.getByRole('button', { name: 'Light', pressed: true })).toHaveClass('on');
		for (const name of ['Dark', 'AMOLED']) {
			const button = screen.getByRole('button', { name, pressed: false });
			expect(button).not.toHaveClass('on');
		}
	});

	test('a click asks for that value; the control does not change by itself', async () => {
		const { onselect } = show();
		await userEvent.click(screen.getByRole('button', { name: 'AMOLED' }));
		expect(onselect).toHaveBeenCalledExactlyOnceWith('amoled');
		expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'true');
	});

	test('follows a new value from the caller', async () => {
		const { rerender } = show();
		await rerender({ value: 'dark' });
		expect(screen.getByRole('button', { name: 'Dark' })).toHaveAttribute('aria-pressed', 'true');
		expect(screen.getByRole('button', { name: 'Light' })).toHaveAttribute('aria-pressed', 'false');
	});

	test('each button carries its value in data-value, or the attribute asked for', () => {
		const { unmount } = show();
		expect(screen.getByRole('button', { name: 'Dark' })).toHaveAttribute('data-value', 'dark');
		unmount();
		show({ dataAttribute: 'data-view' });
		const button = screen.getByRole('button', { name: 'Dark' });
		expect(button).toHaveAttribute('data-view', 'dark');
		expect(button).not.toHaveAttribute('data-value');
	});

	test('the variant picks the look', () => {
		const { unmount } = show();
		expect(screen.getByRole('group')).toHaveClass('vsw');
		unmount();
		show({ variant: 'theme' });
		expect(screen.getByRole('group')).toHaveClass('agth');
	});

	test('keyboard: Tab reaches the buttons and Space chooses', async () => {
		const { onselect } = show();
		await userEvent.tab();
		await userEvent.tab();
		expect(screen.getByRole('button', { name: 'Light' })).toHaveFocus();
		await userEvent.keyboard(' ');
		expect(onselect).toHaveBeenCalledWith('light');
	});

	test('no options: an empty group', () => {
		render(SegmentedControl<string>, {
			props: { options: [], value: '', onselect: () => {}, label: 'Apps list' }
		});
		const group = screen.getByRole('group', { name: 'Apps list' });
		expect(group.querySelectorAll('button')).toHaveLength(0);
		expect(group.textContent).toBe('');
	});
});

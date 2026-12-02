import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import Tabs from '../src/Tabs.svelte';

const tabs = [
	{ value: 'a', label: 'Alpha' },
	{ value: 'b', label: 'Beta' }
] as const;

describe('Tabs', () => {
	test('one button per tab, the chosen one marked', () => {
		render(Tabs, { props: { tabs, value: 'a', onselect: vi.fn(), label: 'Screens' } });
		expect(screen.getByRole('group', { name: 'Screens' })).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Alpha' })).toHaveClass('on');
		expect(screen.getByRole('button', { name: 'Alpha' })).toHaveAttribute('aria-pressed', 'true');
		expect(screen.getByRole('button', { name: 'Beta' })).not.toHaveClass('on');
	});

	test('a click calls onselect; the mark follows value', async () => {
		const onselect = vi.fn();
		const { rerender } = render(Tabs, { props: { tabs, value: 'a', onselect } });
		await userEvent.click(screen.getByRole('button', { name: 'Beta' }));
		expect(onselect).toHaveBeenCalledWith('b');
		await rerender({ value: 'b' });
		expect(screen.getByRole('button', { name: 'Beta' })).toHaveClass('on');
		expect(screen.getByRole('button', { name: 'Alpha' })).not.toHaveClass('on');
	});
});

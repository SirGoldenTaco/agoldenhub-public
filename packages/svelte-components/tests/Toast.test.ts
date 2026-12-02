import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import Toast from '../src/Toast.svelte';

describe('Toast', () => {
	test('shows the message only while shown', async () => {
		const { rerender } = render(Toast, { props: { message: 'Saved', shown: false } });
		const box = screen.getByRole('status');
		expect(box).toHaveTextContent('Saved');
		expect(box).not.toHaveClass('show');
		await rerender({ shown: true });
		expect(box).toHaveClass('show');
	});

	test('no ✕ without onclose', () => {
		render(Toast, { props: { message: 'Saved', shown: true } });
		expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
		expect(screen.getByRole('status')).not.toHaveClass('closable');
	});

	test('with onclose: closable, and the ✕ calls it', async () => {
		const onclose = vi.fn();
		render(Toast, { props: { message: 'Open', shown: true, onclose } });
		expect(screen.getByRole('status')).toHaveClass('closable');
		await userEvent.click(screen.getByRole('button', { name: 'Close' }));
		expect(onclose).toHaveBeenCalledOnce();
	});

	test('other attributes reach the box', () => {
		render(Toast, { props: { message: 'x', shown: true, id: 'toast' } });
		expect(screen.getByRole('status')).toHaveAttribute('id', 'toast');
	});
});

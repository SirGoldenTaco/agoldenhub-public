import { fireEvent, render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, test, vi } from 'vitest';
import Modal from '../src/Modal.svelte';
import { html, text } from './snippets.js';

const open = (extra: Partial<{ actions: ReturnType<typeof text>; wide: boolean }> = {}) => {
	const onclose = vi.fn();
	const result = render(Modal, {
		props: { title: 'Delete it?', onclose, children: text('It goes for good.'), ...extra }
	});
	return { onclose, ...result };
};

afterEach(() => {
	document.body.innerHTML = '';
});

describe('Modal', () => {
	test('is a modal dialog named by its title', () => {
		open();
		const dialog = screen.getByRole('dialog', { name: 'Delete it?' });
		expect(dialog).toHaveAttribute('aria-modal', 'true');
		expect(dialog).not.toHaveAttribute('id');
		expect(screen.getByRole('heading', { name: 'Delete it?' })).toBeInTheDocument();
		expect(dialog).toContainElement(screen.getByText('It goes for good.'));
	});

	test('two modals get different title ids', () => {
		open();
		open();
		const ids = screen
			.getAllByRole('dialog')
			.map((dialog) => dialog.getAttribute('aria-labelledby'));
		expect(new Set(ids).size).toBe(2);
	});

	test('actions show only when given', () => {
		const { container, unmount } = open();
		expect(container.querySelector('.actions')).toBeNull();
		unmount();
		open({ actions: html('<button type="button">Yes</button>') });
		expect(screen.getByRole('button', { name: 'Yes' }).parentElement).toHaveClass('actions');
	});

	test('wide widens the box', () => {
		const { container } = open({ wide: true });
		expect(container.querySelector('.box')).toHaveClass('wide');
	});

	test('the ✕ button closes it', async () => {
		const { onclose } = open();
		await userEvent.click(screen.getByRole('button', { name: 'Close' }));
		expect(onclose).toHaveBeenCalledOnce();
	});

	test('Escape closes it, and nothing else on the page sees that key', async () => {
		const { onclose } = open();
		const elsewhere = vi.fn();
		document.body.addEventListener('keydown', elsewhere);
		await userEvent.keyboard('{Escape}');
		expect(onclose).toHaveBeenCalledOnce();
		expect(elsewhere).not.toHaveBeenCalled();
		document.body.removeEventListener('keydown', elsewhere);
	});

	test('Escape is caught even from a field inside the box, and is not typed', () => {
		const { onclose } = open({ actions: html('<input aria-label="Name" />') });
		const field = screen.getByRole('textbox', { name: 'Name' });
		const fieldSaw = vi.fn();
		field.addEventListener('keydown', fieldSaw);
		const event = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true });
		field.dispatchEvent(event);
		expect(onclose).toHaveBeenCalledOnce();
		expect(fieldSaw).not.toHaveBeenCalled();
		expect(event.defaultPrevented).toBe(true);
	});

	test('other keys do not close it', async () => {
		const { onclose } = open();
		await userEvent.keyboard('{Enter}a{Tab}');
		expect(onclose).not.toHaveBeenCalled();
	});

	test('a click on the backdrop closes it, a click inside the box does not', async () => {
		const { onclose } = open();
		await userEvent.click(screen.getByText('It goes for good.'));
		await userEvent.click(screen.getByRole('heading'));
		expect(onclose).not.toHaveBeenCalled();
		await fireEvent.click(screen.getByRole('dialog'));
		expect(onclose).toHaveBeenCalledOnce();
	});

	test('the focus goes back to what had it before, once closed', () => {
		const before = document.createElement('button');
		before.textContent = 'Open';
		document.body.append(before);
		before.focus();
		const { unmount } = open();
		screen.getByRole('button', { name: 'Close' }).focus();
		expect(before).not.toHaveFocus();
		unmount();
		expect(before).toHaveFocus();
	});

	test('the Escape listener goes away with the modal', async () => {
		const { onclose, unmount } = open();
		unmount();
		await userEvent.keyboard('{Escape}');
		expect(onclose).not.toHaveBeenCalled();
	});
});

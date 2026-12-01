import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import Switch from '../src/Switch.svelte';

describe('Switch', () => {
	test('is a checkbox that toggles', async () => {
		render(Switch, { props: { checked: false } });
		const box = screen.getByRole('checkbox');
		expect(box).not.toBeChecked();
		await userEvent.click(box);
		expect(box).toBeChecked();
		await userEvent.click(box);
		expect(box).not.toBeChecked();
	});

	test('off by default', () => {
		render(Switch);
		expect(screen.getByRole('checkbox')).not.toBeChecked();
	});

	test('label names it; id and other attributes reach the input', () => {
		render(Switch, { props: { label: 'Notify', id: 'notify', name: 'notify', checked: true } });
		const box = screen.getByRole('checkbox', { name: 'Notify' });
		expect(box).toBeChecked();
		expect(box).toHaveAttribute('id', 'notify');
		expect(box).toHaveAttribute('name', 'notify');
	});

	test('small switches the size', () => {
		const { container, unmount } = render(Switch);
		expect(container.querySelector('label')).not.toHaveClass('sm');
		unmount();
		const small = render(Switch, { props: { small: true } });
		expect(small.container.querySelector('label')).toHaveClass('tg', 'sm');
	});

	test('checked is bindable: a click writes it back', async () => {
		let checked = false;
		render(Switch, {
			props: {
				get checked() {
					return checked;
				},
				set checked(value: boolean) {
					checked = value;
				}
			}
		});
		await userEvent.click(screen.getByRole('checkbox'));
		expect(checked).toBe(true);
	});

	test('follows a new checked from the caller', async () => {
		const { rerender } = render(Switch, { props: { checked: false } });
		await rerender({ checked: true });
		expect(screen.getByRole('checkbox')).toBeChecked();
	});

	test('onchange hears the new state', async () => {
		const onchange = vi.fn((event: Event) => (event.currentTarget as HTMLInputElement).checked);
		render(Switch, { props: { onchange } });
		await userEvent.click(screen.getByRole('checkbox'));
		expect(onchange).toHaveReturnedWith(true);
	});

	test('a disabled switch does not toggle', async () => {
		const onchange = vi.fn();
		render(Switch, { props: { disabled: true, onchange } });
		const box = screen.getByRole('checkbox');
		expect(box).toBeDisabled();
		await userEvent.click(box);
		expect(box).not.toBeChecked();
		expect(onchange).not.toHaveBeenCalled();
	});

	test('Space toggles it from the keyboard', async () => {
		render(Switch, { props: { label: 'Notify' } });
		await userEvent.tab();
		expect(screen.getByRole('checkbox')).toHaveFocus();
		await userEvent.keyboard(' ');
		expect(screen.getByRole('checkbox')).toBeChecked();
	});
});

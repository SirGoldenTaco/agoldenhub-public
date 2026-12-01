import { render, screen } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import Switch from '../src/Switch.svelte';

test('Switch is a checkbox that toggles', async () => {
	render(Switch, { props: { checked: false } });
	const box = screen.getByRole('checkbox');
	expect(box).not.toBeChecked();
	await userEvent.click(box);
	expect(box).toBeChecked();
});

import { render, screen } from '@testing-library/svelte';
import { describe, expect, test } from 'vitest';
import SettingRow from '../src/SettingRow.svelte';
import { html } from './snippets.js';

describe('SettingRow', () => {
	test('title, hint under it, then the control', () => {
		const { container } = render(SettingRow, {
			props: {
				title: 'Text size',
				hint: 'Ctrl + wheel too',
				id: 'textRow',
				children: html('<button type="button">A+</button>')
			}
		});
		const row = container.querySelector('#textRow');
		expect(row).toHaveClass('ag-row');
		expect(row?.querySelector('.ag-t')).toHaveTextContent('Text sizeCtrl + wheel too');
		expect(row?.querySelector('small')).toHaveTextContent('Ctrl + wheel too');
		expect(row?.lastElementChild).toBe(screen.getByRole('button', { name: 'A+' }));
	});

	test('no hint: no <small>', () => {
		const { container } = render(SettingRow, { props: { title: 'Theme' } });
		expect(container.querySelector('small')).toBeNull();
		expect(container.querySelector('.ag-t')).toHaveTextContent('Theme');
	});

	test('line: the bold Settings row look', () => {
		const { container } = render(SettingRow, {
			props: { title: 'Start with Windows', hint: 'Opens at sign-in', line: true, id: 'startup' }
		});
		const row = container.querySelector('#startup');
		expect(row).toHaveClass('sw');
		expect(row).not.toHaveClass('ag-row');
		expect(row?.querySelector('b')).toHaveTextContent('Start with Windows');
		expect(row?.querySelector('small')).toHaveTextContent('Opens at sign-in');
	});

	test('line rows keep an (empty) hint line so all rows line up', () => {
		const { container } = render(SettingRow, { props: { title: 'Menu', line: true } });
		expect(container.querySelector('small')?.textContent).toBe('');
	});
});

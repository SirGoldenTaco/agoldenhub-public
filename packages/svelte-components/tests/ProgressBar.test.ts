import { render } from '@testing-library/svelte';
import { expect, test } from 'vitest';
import ProgressBar from '../src/ProgressBar.svelte';

test('ProgressBar fills to its width', () => {
	const { container } = render(ProgressBar, { props: { width: '40%' } });
	const bar = container.querySelector('.bar');
	expect(bar).toHaveClass('small');
	expect(bar?.querySelector('i')).toHaveStyle({ width: '40%' });
});

test('size large becomes a class', () => {
	const { container } = render(ProgressBar, { props: { width: '0%', size: 'large' } });
	expect(container.querySelector('.bar')).toHaveClass('large');
});

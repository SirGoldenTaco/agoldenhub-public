import { render } from '@testing-library/svelte';
import { expect, test } from 'vitest';
import Spinner from '../src/Spinner.svelte';

test('Spinner is one empty, decorative ring', () => {
	const { container } = render(Spinner);
	const ring = container.querySelector('i.spin');
	expect(ring).toBeInTheDocument();
	expect(ring).toBeEmptyDOMElement();
	expect(container.children).toHaveLength(1);
	expect(ring).not.toHaveAttribute('role');
});

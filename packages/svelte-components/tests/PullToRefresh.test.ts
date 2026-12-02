import { render } from '@testing-library/svelte';
import { tick } from 'svelte';
import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import PullToRefresh from '../src/PullToRefresh.svelte';

// jsdom has no TouchList: an event carrying a stand-in with the two members the component reads
async function send(type: string, ...ys: number[]) {
	const event = new Event(type);
	Object.defineProperty(event, 'touches', {
		value: {
			length: ys.length,
			item: (index: number) => (index < ys.length ? { clientY: ys[index] } : null)
		}
	});
	window.dispatchEvent(event);
	await tick();
}

async function pull(distance: number) {
	await send('touchstart', 0);
	await send('touchmove', distance);
	await send('touchend');
}

beforeEach(() => {
	vi.stubGlobal('scrollY', 0);
});
afterEach(() => {
	vi.unstubAllGlobals();
});

describe('PullToRefresh', () => {
	test('a pull past the threshold runs onrefresh and shows the busy text', async () => {
		let finish = (): void => {};
		const onrefresh = vi.fn(() => new Promise<void>((resolve) => (finish = resolve)));
		const { container } = render(PullToRefresh, { props: { onrefresh, busyText: 'Busy' } });
		await pull(120);
		expect(onrefresh).toHaveBeenCalledOnce();
		expect(container.querySelector('.pill')).toHaveTextContent('Busy');
		finish();
	});

	test('a short pull does nothing', async () => {
		const onrefresh = vi.fn(() => Promise.resolve());
		render(PullToRefresh, { props: { onrefresh } });
		await pull(50);
		expect(onrefresh).not.toHaveBeenCalled();
	});

	test('says "release" once past the threshold', async () => {
		const { container } = render(PullToRefresh, {
			props: { onrefresh: () => Promise.resolve(), releaseText: 'Let go', threshold: 40 }
		});
		await send('touchstart', 0);
		await send('touchmove', 60);
		expect(container.querySelector('.pill')).toHaveTextContent('Let go');
	});

	test('no pull when the page is scrolled down', async () => {
		vi.stubGlobal('scrollY', 200);
		const onrefresh = vi.fn(() => Promise.resolve());
		render(PullToRefresh, { props: { onrefresh } });
		await pull(200);
		expect(onrefresh).not.toHaveBeenCalled();
	});
});

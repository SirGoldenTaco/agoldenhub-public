<script module>
	// What the desktop app (desktop/tray.js) keeps in tray.json, shared by every copy of these rows on the page.
	const tray = $state({ min: false, close: false, ask: false });
	let appDir = $state('');
	let asked = false;

	/** only the desktop app has trayOpt (desktop/preload.js) */
	const available = () => typeof window !== 'undefined' && typeof window.trayOpt === 'function';

	async function read() {
		if (asked || !available()) return;
		asked = true;
		try {
			Object.assign(tray, await window.trayOpt());
			appDir = (await window.trayOpt({ __x: 'appdir', v: 'get' }))?.dir || '';
		} catch {
			asked = false;
		}
	}
</script>

<script>
	import { load } from '#lib/components/hub/index.js';
	import { onMount } from 'svelte';
	import MiniButton from './hub/MiniButton.svelte';
	import SettingLine from './hub/SettingLine.svelte';
	import { Switch } from './ui/index.js';

	onMount(read);

	const ROWS = /** @type {const} */ ([
		[
			'min',
			'Minimize to the system tray',
			'The minimize button hides the window next to the clock.'
		],
		[
			'close',
			'Close to the system tray',
			'The X hides the window instead of quitting; quit from the icon next to the clock.'
		],
		['ask', 'Ask before quitting', "The X (when it doesn't close to the tray) and Quit ask first."]
	]);

	/** @param {'min' | 'close' | 'ask'} key */
	async function change(key, on) {
		tray[key] = on;
		try {
			Object.assign(tray, await window.trayOpt({ [key]: on }));
		} catch {}
		load(false);
	}
</script>

<!-- the rows only the desktop app has: its window and tray (desktop/tray.js keeps them) -->
{#if available()}
	{#each ROWS as [key, title, hint] (key)}
		<SettingLine {title} {hint}>
			<Switch id={'s_tray_' + key} bind:checked={() => tray[key], (on) => change(key, on)} />
		</SettingLine>
	{/each}
	{#if appDir}
		<SettingLine title="This app's folder" hint={appDir}>
			<Button variant="mini" onclick={() => window.trayOpt({ __x: 'appdir', v: 'open' })}>
				Open
			</Button>
		</SettingLine>
	{/if}
{/if}

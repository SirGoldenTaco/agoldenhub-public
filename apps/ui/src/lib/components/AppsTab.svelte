<script lang="ts">
	import { hub } from '#lib/state/index.js';
	import { Button, SegmentedControl } from '@agoldenhub/svelte-components';
	import { AppList, Launcher, VIEWS, type View } from '#lib/components/hub/index.js';
	import { updateAllFromBar } from '#lib/components/hub/updating.js';

	const count = $derived(hub.updatable.length);

	function onkeydown(event: KeyboardEvent) {
		if (event.key === 'Escape') hub.search = '';
	}
</script>

<Launcher />
<div class="card" id="allbar" hidden={!count}>
	{#if count}
		<div class="t">
			<b>⬆️ {count} update{count > 1 ? 's' : ''} ready</b><small>
				{hub.updatable.map((app) => app.name).join(', ')}
			</small>
		</div>
		<Button variant="gold" data-a="all" disabled={!!hub.held.all} onclick={updateAllFromBar}>
			Update all
		</Button>
	{/if}
</div>
<p class="small bad" id="err" hidden={hub.error === null}>{hub.error}</p>
<div id="appbar">
	<input
		type="search"
		id="appQ"
		placeholder="Search apps"
		aria-label="Search apps"
		bind:value={hub.search}
		{onkeydown}
	/>
	<SegmentedControl
		id="viewSw"
		label="How the apps are shown"
		options={hub.drawn ? VIEWS : []}
		value={hub.view}
		dataAttribute="data-view"
		onselect={(view: View) => {
			hub.setView(view);
		}}
	/>
</div>
<p class="small muted" id="hint" hidden={!hub.nothingAsked}>
	{#if hub.nothingAsked}
		{hub.info.platform === 'android'
			? 'Pull down to see what you can install.'
			: 'Press Check for updates to see what you can install.'}
	{/if}
</p>
<AppList />

<style>
	/* the shared .card (hub.css) and .t rows, in the gold look */
	#allbar {
		display: flex;
		align-items: center;
		gap: 10px;
		background: #2c2410;
		border-color: var(--gold);
	}
	.small {
		font-size: 13.5px;
	}
	.muted {
		color: var(--muted);
	}
	.bad {
		color: var(--bad);
	}
	#hint {
		margin: 0 2px 10px;
	}
	/* the apps list's bar: a search box and four ways to show it */
	#appbar {
		display: flex;
		gap: 8px;
		align-items: center;
		flex-wrap: wrap;
		margin-bottom: 10px;
	}
	#appQ {
		flex: 1 1 200px;
		min-width: 0;
		background: var(--card);
		color: inherit;
		border: 1px solid var(--line);
		border-radius: 11px;
		padding: 9px 12px;
		font: inherit;
	}
	/* the border the light theme gave every text field */
	:global(html[data-agtheme='light']) #appQ {
		border-color: #c9ced6;
	}
	#appQ:focus {
		outline: none;
		border-color: var(--gold);
	}
</style>

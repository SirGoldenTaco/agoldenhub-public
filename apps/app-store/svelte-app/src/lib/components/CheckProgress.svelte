<script lang="ts">
	import { checkScreen } from '#lib/state/index.js';
	import { Button, ProgressBar, Spinner } from '@agoldenhub/svelte-components';

	const focus = (button: HTMLElement) => {
		button.focus();
	};
</script>

<!-- "Checking for updates": covers the whole app until the check (and any updates it found) are done -->
<div class="chk" hidden={!checkScreen.open}>
	<div class="in">
		<Spinner size="large" done={checkScreen.done} />
		<h2>{checkScreen.title}</h2>
		<p class="ln">
			{#if checkScreen.appsLine}Apps: {#if checkScreen.appsLine.bold}<b>
						{checkScreen.appsLine.bold}
					</b>{/if}{checkScreen.appsLine.rest}{/if}
		</p>
		<p class="ln">{checkScreen.note}</p>
		{#if checkScreen.barShown}<div class="bar">
				<ProgressBar size="large" width={checkScreen.barWidth ?? '0%'} />
			</div>{/if}
		{#if checkScreen.respond}
			<div class="choice">
				<Button
					variant="gold"
					onclick={() => {
						checkScreen.respond?.(true);
					}}
					{@attach focus}
				>
					Update all
				</Button><Button
					onclick={() => {
						checkScreen.respond?.(false);
					}}
				>
					Later
				</Button>
			</div>
		{/if}
	</div>
</div>

<style>
	.chk {
		position: fixed;
		inset: 0;
		z-index: 2147483000;
		background: var(--bg);
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 24px;
		text-align: center;
	}
	.in {
		max-width: 520px;
		width: 100%;
	}
	h2 {
		margin: 0 0 14px;
		font-size: 24px;
		color: var(--gold, #e3b341);
	}
	.ln {
		color: var(--muted);
		font-size: 15px;
		margin: 6px 0;
		min-height: 1.4em;
	}
	.ln b {
		color: var(--text);
	}
	.bar {
		margin: 18px auto 0;
		max-width: 380px;
	}
	.choice {
		display: flex;
		gap: 10px;
		justify-content: center;
		margin-top: 20px;
	}
</style>

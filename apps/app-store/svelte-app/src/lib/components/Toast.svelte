<script lang="ts">
	import { textSize, toastState } from '#lib/state/index.js';
	import { Button } from '@agoldenhub/svelte-components';
</script>

<div id="toast" class={{ show: toastState.shown, closable: toastState.closable }}>
	{#if toastState.closable}<span>{toastState.message}</span><Button
			class="tx"
			title="Close"
			aria-label="Close"
			onclick={() => {
				toastState.close();
			}}
		>
			✕
		</Button>{:else}{toastState.message}{/if}
</div>

<!-- "Text size 110%" for a moment after each change, on every tab -->
{#if textSize.toastVisible !== null}
	<div class="agts-toast" style:opacity={textSize.toastVisible ? 1 : 0}>
		Text size {textSize.percent}
	</div>
{/if}

<style>
	#toast {
		position: fixed;
		left: 16px;
		right: 16px;
		bottom: 20px;
		max-width: 560px;
		margin: 0 auto;
		background: var(--card2, #2b313b);
		color: var(--text);
		border: 1px solid var(--line);
		border-radius: 12px;
		padding: 12px 14px;
		opacity: 0;
		transform: translateY(10px);
		transition: 0.2s;
		pointer-events: none;
		z-index: 50;
	}
	#toast.show {
		opacity: 1;
		transform: none;
	}
	#toast.closable {
		pointer-events: auto;
		display: flex;
		align-items: center;
		gap: 10px;
		border-color: var(--gold);
	}
	#toast.closable > span {
		flex: 1;
	}
	#toast > :global(.tx) {
		font-size: 13px;
		padding: 2px 9px;
		flex: none;
	}

	.agts-toast {
		position: fixed;
		left: 50%;
		bottom: 22px;
		transform: translateX(-50%);
		z-index: 2147483647;
		padding: 8px 16px;
		border-radius: 999px;
		background: #17120bee;
		color: #f6cd70;
		border: 1px solid #96702e;
		font:
			700 14px system-ui,
			sans-serif;
		pointer-events: none;
		transition: opacity 0.2s;
	}
</style>

<script>
	/** @type {{ highlighted?: boolean, heading?: string, class?: any, children?: import("svelte").Snippet, [key: string]: any }} */
	let { highlighted = false, heading, class: extraClass, children, ...rest } = $props();
</script>

<div class={['card', highlighted && 'upd', extraClass]} {...rest}>
	{#if heading}<div class="sec">{heading}</div>{/if}
	{@render children?.()}
</div>

<style>
	.card {
		background: var(--card);
		border: 1px solid var(--line);
		border-radius: 16px;
		padding: 14px 16px;
		margin-bottom: 10px;
		min-width: 0;
		overflow-wrap: anywhere;
	}
	.card.upd {
		border-color: var(--gold);
	}
	.sec {
		font-size: 12px;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--gold, #e3b341);
		margin: 16px 2px 6px;
	}
	.sec:first-child {
		margin-top: 0;
	}
</style>

<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLButtonAttributes } from 'svelte/elements';

	interface Props extends HTMLButtonAttributes {
		variant?: 'plain' | 'gold' | 'danger' | 'stop' | 'mini';
		children: Snippet;
	}

	let { variant = 'plain', class: extraClass, children, ...rest }: Props = $props();
</script>

<button type="button" class={[variant !== 'plain' && variant, extraClass]} {...rest}>
	{@render children()}
</button>

<style>
	button {
		font: inherit;
		font-weight: 600;
		font-size: 14.5px;
		border: 1px solid var(--line);
		background: var(--card2);
		color: var(--text);
		border-radius: 11px;
		padding: 8px 13px;
		cursor: pointer;
		white-space: nowrap;
		display: inline-block;
	}
	/* the small buttons of the update log and the Settings rows */
	.mini {
		font-size: 12.5px;
		padding: 4px 10px;
		margin: 4px 4px 0 0;
		border-radius: 8px;
	}
	.mini:hover {
		border-color: var(--gold);
	}
	.gold {
		background: var(--gold);
		border-color: var(--gold);
		color: var(--ink);
	}
	.danger {
		color: #ff7b72;
		border-color: rgba(255, 123, 114, 0.35);
	}
	.stop {
		background: #d93a32;
		border-color: #d93a32;
		color: #fff;
		font-weight: 700;
	}
	.stop:hover {
		background: #e84b43;
	}
	button:disabled {
		opacity: 0.5;
	}
</style>

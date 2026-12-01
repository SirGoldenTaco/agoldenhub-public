<script lang="ts">
	// first paint (theme, start-setup wait), then the few page-wide styles that code outside the components needs
	import '#lib/boot.js';
	import '#lib/styles/base.css';
	import '#lib/styles/hub.css';

	let { children } = $props();
</script>

{@render children()}

<script>
  // global styles, in the page's original order: what is shared with code outside the components (hub.css) and the
  // aGolden UI standard; the first-paint part (colours, themes) is in src/app.html
  import "#lib/styles/hub.css";
  import "#lib/styles/ag-std.css";

  let { children } = $props();
</script>

{@render children()}

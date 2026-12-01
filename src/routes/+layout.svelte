<script>
  // global styles, in the page's original order (the legacy scripts build their DOM with innerHTML, so these stay
  // unscoped); the first-paint part (colours, themes) is in src/app.html
  import "#lib/styles/hub.css";
  import "#lib/styles/ag-std.css";
  import "#lib/styles/textsize.css";

  let { children } = $props();
</script>

{@render children()}

<script>
  // the few page-wide styles that code outside the components needs (hub.css); the first-paint part (colours,
  // themes) is in src/app.html
  import "#lib/styles/hub.css";

  let { children } = $props();
</script>

{@render children()}

<script>
  let { children } = $props();
</script>

<div class="sec">{@render children()}</div>

<style>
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

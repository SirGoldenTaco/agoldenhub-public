<script>
  // pull down at the top to check (phone)
  import { checkAll } from "./updating.js";

  let offset = $state(null); // how far the pill is pulled down, in px; null: never pulled
  let words = $state("Pull to check for updates");

  let startY = null,
    pulled = 0,
    checking = false;

  function ontouchstart(event) {
    startY =
      !checking && scrollY <= 0 && event.touches.length === 1
        ? event.touches[0].clientY
        : null;
    pulled = 0;
  }

  function ontouchmove(event) {
    if (startY === null) return;
    pulled = event.touches[0].clientY - startY;
    if (pulled <= 0 || scrollY > 0) {
      offset = 0;
      return;
    }
    offset = Math.min(pulled * 0.55, 110);
    words =
      pulled > 80
        ? "Release to check for updates"
        : "Pull to check for updates";
  }

  async function ontouchend() {
    if (startY === null) return;
    startY = null;
    if (pulled <= 80) {
      offset = 0;
      return;
    }
    checking = true;
    words = "Checking for updates…";
    offset = 60;
    try {
      await checkAll();
    } catch (e) {}
    setTimeout(() => {
      offset = 0;
      checking = false;
    }, 400);
  }
</script>

<svelte:window
  {ontouchstart}
  {ontouchmove}
  {ontouchend}
  ontouchcancel={ontouchend}
/>

<div
  class="pill"
  style:transform={offset === null ? null : `translate(-50%, ${offset}px)`}
>
  {words}
</div>

<style>
  .pill {
    position: fixed;
    left: 50%;
    top: -44px;
    transform: translate(-50%, 0);
    z-index: 60;
    background: var(--card2, #232831);
    color: var(--text, #eceef2);
    border: 1px solid #3a4250;
    border-radius: 999px;
    padding: 8px 16px;
    font:
      600 13.5px system-ui,
      sans-serif;
    white-space: nowrap;
    pointer-events: none;
  }
</style>

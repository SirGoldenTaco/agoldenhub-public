<script>
  import { AGC } from "#lib/legacy/agc.js";

  // AGC draws the Claude API key field into the box
  const mountKey = (box) => {
    try {
      AGC.mount(box);
    } catch (e) {}
  };
</script>

<div class="card" id="aiSet">
  <div class="sec">Claude</div>
  <div id="agcBox" {@attach mountKey}></div>
  <p class="small muted" style="margin: 8px 0 0">
    With a key, an app with an update shows ✨ What's new: what changed, in
    plain words.
  </p>
</div>

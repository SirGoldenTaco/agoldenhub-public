<script>
  import ClaudeKeyField from "#lib/claude/ClaudeKeyField.svelte";
  import Card from "./ui/Card.svelte";
  import SectionHeading from "./ui/SectionHeading.svelte";

  /** @type {{ heading?: boolean }} the start setup shows its own title instead */
  let { heading = true } = $props();
</script>

<Card id="aiSet">
  {#if heading}<SectionHeading>Claude</SectionHeading>{/if}
  <div id="agcBox">
    <ClaudeKeyField />
  </div>
  <!-- inline margin: the start setup's own rule for paragraphs would beat a scoped one -->
  <p class="hint" style="margin: 8px 0 0">
    With a key, an app with an update shows ✨ What's new: what changed, in
    plain words.
  </p>
</Card>

<style>
  .hint {
    font-size: 13.5px;
    color: var(--muted);
  }
</style>

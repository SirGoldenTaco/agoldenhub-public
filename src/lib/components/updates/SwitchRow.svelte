<script>
  /** a whole row that is one on/off switch: name (with an explanation under it) on the left, the switch on the right
   * @type {{ title: string, hint: string, id: string, checked?: boolean }} */
  let { title, hint, id, checked = $bindable(false) } = $props();
</script>

<label class="switch-row">
  <span class="text">{title}<small>{hint}</small></span>
  <span class="control">
    <input type="checkbox" {id} bind:checked /><i></i>
  </span>
</label>

<style>
  .switch-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 2px 0 10px;
    margin: 0;
    cursor: pointer;
    text-align: left;
  }
  .text {
    flex: 1 1 auto;
    min-width: 0;
    font-size: 15px;
  }
  small {
    display: block;
    font-weight: 400;
    opacity: 0.7;
    font-size: 12.5px;
    margin-top: 2px;
  }
  .control {
    position: relative;
    display: block;
    width: 46px;
    height: 26px;
    flex: 0 0 auto;
  }
  input {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    margin: 0;
    padding: 0;
    opacity: 0;
    cursor: pointer;
    z-index: 1;
  }
  i {
    position: absolute;
    inset: 0;
    border-radius: 999px;
    background: var(--line, #2c3038);
    transition: background 0.15s;
    pointer-events: none;
  }
  i::after {
    content: "";
    position: absolute;
    left: 3px;
    top: 3px;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: var(--dim, #9aa1ad);
    transition:
      transform 0.15s,
      background 0.15s;
  }
  input:checked + i {
    background: rgba(227, 179, 65, 0.35);
  }
  input:checked + i::after {
    transform: translateX(20px);
    background: var(--gold, #e3b341);
  }
  input:focus-visible + i {
    outline: 2px solid var(--gold, #e3b341);
    outline-offset: 2px;
  }
</style>

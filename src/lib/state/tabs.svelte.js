// Apps | Settings: which tab is on screen. Tabs.svelte shows it; Back (the phone's Back button) and the start setup
// change it too.

class Tabs {
  /** "apps" or "set" */
  current = $state("apps");

  show(tab) {
    if (tab === "set") scrollTo(0, 0);
    this.current = tab;
  }

  /** Back: to the first tab, otherwise leave the app (the phone does that when this answers false) */
  back() {
    if (this.current === "apps") return false;
    this.show("apps");
    return true;
  }
}

export const tabs = new Tabs();

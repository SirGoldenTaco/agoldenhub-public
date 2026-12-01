// Apps | Settings: which of the two screens shows. Both stay on the page (the one that is not shown is hidden), so
// what is typed or scrolled in one is still there when you come back.
class Tabs {
  /** @type {"apps" | "set"} */
  current = $state("apps");

  /** @param {"apps" | "set"} tab */
  show(tab) {
    if (tab === "set") scrollTo(0, 0);
    this.current = tab;
  }
}

export const tabs = new Tabs();

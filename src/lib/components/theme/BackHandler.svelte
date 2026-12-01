<script module>
  /* Back, the same in every aGolden app (the phone's Back button, the Esc key): close the inner screen that's open,
     otherwise go to the first tab, otherwise leave the app (the phone does that when this answers false). */
  function isShown(element) {
    return element.offsetParent !== null && !element.disabled;
  }

  // the "Back" button of the innermost screen that's open: the last one shown in the page
  function shownBackButton() {
    return [...document.querySelectorAll("[data-back]")].filter(isShown).pop();
  }

  function navigateBack() {
    const backButton = shownBackButton();
    if (backButton) {
      backButton.click();
      return true;
    }
    const tabs = [...document.querySelectorAll("#tabs>button")].filter(isShown);
    if (tabs.length > 1) {
      const currentTab = tabs.find((tab) => tab.classList.contains("on"));
      if (currentTab && currentTab !== tabs[0]) {
        tabs[0].click();
        return true;
      }
    }
    return false;
  }

  // Assigned once, as the bundle loads: it is there before the start setup swaps in its own Back, and nothing here
  // assigns it again afterwards. The Android app calls it.
  if (typeof window !== "undefined") window.agBack = navigateBack;

  // Esc in a text field that has something in it belongs to that field
  function isFilledField(element) {
    return Boolean(
      element &&
      (element.tagName === "INPUT" ||
        element.tagName === "TEXTAREA" ||
        element.isContentEditable) &&
      element.value,
    );
  }

  // Esc only presses a Back button: it never changes tabs
  function onkeydown(event) {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (isFilledField(event.target)) return;
    const backButton = shownBackButton();
    if (backButton) {
      event.preventDefault();
      backButton.click();
    }
  }
</script>

<svelte:document {onkeydown} />

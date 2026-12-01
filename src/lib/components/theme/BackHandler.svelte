<script module>
  /* Back (the phone's Back button): go to the first tab, otherwise leave the app (the phone does that when this
     answers false). */
  function isShown(element) {
    return element.offsetParent !== null && !element.disabled;
  }

  function navigateBack() {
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
</script>

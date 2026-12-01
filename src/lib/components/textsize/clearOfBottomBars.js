// A bar fixed to the bottom of the window (the tabs on a phone) must never sit over the last things on the page, the
// text size row included: the row gets room below it as tall as that bar, at every window size.
const POSSIBLE_BARS =
  "body > *, nav, footer, [class*=nav], [class*=tabbar], [class*=bottom]";

/** height of the tallest bar stuck to the bottom of the window (0: none), leaving aside what holds the row */
function bottomBarHeight(row) {
  const { innerHeight, innerWidth } = window;
  let height = 0;
  for (const element of document.querySelectorAll(POSSIBLE_BARS)) {
    if (row.contains(element) || element.contains(row)) continue;
    const style = getComputedStyle(element);
    if (style.position !== "fixed" && style.position !== "sticky") continue;
    if (style.display === "none" || style.visibility === "hidden") continue;
    const rect = element.getBoundingClientRect();
    if (
      rect.height < 20 ||
      rect.height > innerHeight / 2 ||
      rect.width < innerWidth / 2 ||
      rect.bottom < innerHeight - 4 ||
      rect.top < innerHeight / 2
    )
      continue;
    height = Math.max(height, rect.height);
  }
  return height;
}

/** the zoom the row's margins are scaled by: that of all the boxes around it (the text size is one of them) */
function surroundingZoom(row) {
  let zoom = 1;
  for (let box = row.parentElement; box; box = box.parentElement)
    zoom *= parseFloat(getComputedStyle(box).zoom) || 1;
  return zoom;
}

/** @type {import("svelte/attachments").Attachment<HTMLElement>} */
export function clearOfBottomBars(row) {
  let pending = 0;

  function measure() {
    pending = 0;
    const height = bottomBarHeight(row);
    const margin = height
      ? `${Math.ceil(height / surroundingZoom(row) + 12)}px`
      : "";
    if (row.style.marginBottom !== margin) row.style.marginBottom = margin;
  }
  function measureSoon() {
    if (!pending) pending = setTimeout(measure, 120);
  }

  measure();
  window.addEventListener("resize", measureSoon);
  const lateMeasure = setTimeout(measure, 1500);
  // the text size and the theme change the style and classes of <html>, and with them the size of a bar
  const observer = new MutationObserver(measureSoon);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["style", "class"],
  });

  return () => {
    window.removeEventListener("resize", measureSoon);
    clearTimeout(pending);
    clearTimeout(lateMeasure);
    observer.disconnect();
  };
}

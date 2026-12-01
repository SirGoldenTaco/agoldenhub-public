/** Puts the bar in the window's top-left corner, as wide as the window, whatever the page around it is laid out like. */
export function placeInCorner(bar) {
  // the app's text size (page zoom) is undone here, or the row runs off the right edge
  let zoom = 1;
  for (
    let node = bar.parentNode;
    node && node.nodeType === Node.ELEMENT_NODE;
    node = node.parentNode
  )
    zoom *= parseFloat(getComputedStyle(node).zoom) || 1;
  bar.style.width = Math.max(200, window.innerWidth / zoom - 20) + "px";
  bar.style.marginLeft = "0";
  bar.style.marginTop = "0";
  const start = bar.getBoundingClientRect();
  const top = start.top + (window.scrollY || 0);
  // how far one pixel of margin moves it on screen: not 1 when the text size isn't 100% (the row then slid off to the left)
  bar.style.marginLeft = "-100px";
  let perPixel = (start.left - bar.getBoundingClientRect().left) / 100;
  if (!(perPixel > 0.2 && perPixel < 5)) perPixel = 1;
  bar.style.marginLeft = (10 - start.left) / perPixel + "px";
  bar.style.marginTop = (8 - top) / perPixel + "px";
}

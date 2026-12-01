/** Changes an element's words but keeps its text node, so a component that renders those words can go on updating them. */
export function setText(element, words) {
  const [first, ...others] = [...element.childNodes].filter(
    (node) => node.nodeType === Node.TEXT_NODE,
  );
  if (!first || element.children.length) {
    element.textContent = words;
    return;
  }
  first.nodeValue = words;
  for (const node of others) node.nodeValue = "";
}

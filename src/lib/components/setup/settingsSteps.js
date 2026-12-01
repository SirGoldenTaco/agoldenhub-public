// The screens of the start setup are the app's own Settings cards, live: this finds them, one group per screen, and lends
// their elements to the setup. The elements belong to other components, so they are moved (never copied) and put back.
import { texts } from "./texts.js";

const NOT_A_STEP = "#ag-setup-card, [data-ag-nosetup]";
const CONTROLS = "input, select, textarea, button";
const OWN_HEADING = ".sec, h2, h3, b, strong";

const words = (element) =>
  element ? element.textContent.replace(/\s+/g, " ").trim() : "";

const hasControls = (element) =>
  element.matches(CONTROLS) ||
  !!element.querySelector(`${CONTROLS}, [role=switch], .agts`);

const isShown = (element) =>
  !element.hidden && getComputedStyle(element).display !== "none";

const holdsUpdates = (step) =>
  step.elements.some(
    (element) => element.matches("#ag-upd") || element.querySelector("#ag-upd"),
  );

/**
 * The groups of settings, in the order Settings shows them, Updates last: each card is one group, named by its heading;
 * the rows between cards make a group of their own. Only what has something to set and is shown on this device.
 * @returns {{ title: string, elements: Element[] }[]}
 */
export function readSettingsSteps() {
  const steps = [];
  let rows = [];

  function endRows() {
    if (rows.some(hasControls))
      steps.push({ title: texts.general, elements: rows });
    rows = [];
  }

  function walk(box) {
    for (const child of box.children) {
      if (child.matches(NOT_A_STEP) || !isShown(child)) continue;
      // a box that holds cards (#settings, with the Updates card inside): each of them gets its own screen
      if (child.matches("div") && child.querySelector(":scope > .card")) {
        endRows();
        walk(child);
      } else if (child.classList.contains("card")) {
        endRows();
        if (!hasControls(child)) continue;
        const heading = words(child.querySelector(OWN_HEADING));
        const title = heading && heading.length < 60 ? heading : texts.general;
        steps.push({ title, elements: [child] });
      } else rows.push(child);
    }
  }

  const root = document.querySelector("[data-ag-settings]");
  if (!root) return [];
  walk(root);
  endRows();
  return [
    ...steps.filter((step) => !holdsUpdates(step)),
    ...steps.filter(holdsUpdates),
  ];
}

/** have the rows and cards that are drawn after the page (hub's rows wait for the app's answer) arrived? */
export const settingsAreDrawn = () =>
  !!document.querySelector("#ag-upd") &&
  !!document.querySelector(`#settings-rows :is(${CONTROLS})`);

/**
 * Attachment: shows a step's elements inside the box. A comment keeps each one's spot (between whatever surrounds it,
 * Svelte's own comment anchors included), and it goes back exactly there when the box goes away.
 * @param {{ title: string, elements: Element[] }} step
 */
export function lendElements(step) {
  return (box) => {
    const lent = step.elements.map((element) => {
      const marker = document.createComment("ag-setup");
      element.before(marker);
      box.append(element);
      return { element, marker };
    });

    // a card's own heading is hidden while the screen shows the same words as its title
    let heading = step.elements[0].querySelector(OWN_HEADING);
    if (heading && words(heading) === step.title && !hasControls(heading))
      heading.style.display = "none";
    else heading = null;

    return () => {
      if (heading) heading.style.display = "";
      for (const { element, marker } of lent) {
        // an element its owner removed meanwhile stays removed
        if (element.parentNode) marker.replaceWith(element);
        marker.remove();
      }
    };
  };
}

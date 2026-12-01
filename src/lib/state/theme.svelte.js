// The theme (Dark, Light, AMOLED) for components. It is saved and applied by the first-paint script in src/app.html
// (window.agTheme), which announces every change with an "agthemechange" event.
import { createSubscriber } from "svelte/reactivity";
import { on } from "svelte/events";

const subscribe = createSubscriber((update) =>
  on(window, "agthemechange", update),
);

export const theme = {
  /** the theme that is on screen: "dark", "light" or "amoled" */
  get current() {
    subscribe();
    return document.documentElement.getAttribute("data-agtheme");
  },
  /** @param {string} name */
  set(name) {
    window.agTheme.set(name);
  },
};

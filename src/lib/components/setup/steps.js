// The screens of the start setup between the welcome and "All set": each shows one of the Settings cards, live (the same
// component as in Settings, so what it sets is what Settings shows), in the order Settings shows them, Updates last.
import { hub } from "#lib/state/hub.svelte.js";
import ClaudeCard from "../ClaudeCard.svelte";
import DisplayCard from "../DisplayCard.svelte";
import GeneralSettings from "../GeneralSettings.svelte";
import UpdatesCard, { heading as updatesHeading } from "../UpdatesCard.svelte";
import { texts } from "./texts.js";

/** @type {{ title: string, component: import("svelte").Component<any>, boxed?: boolean, ready?: () => boolean }[]}
 * boxed: the component is rows without a card of their own. ready: false until it has something to show. */
export const settingsSteps = [
  {
    title: texts.general,
    component: GeneralSettings,
    boxed: true,
    ready: () => hub.drawn,
  },
  { title: "Claude", component: ClaudeCard },
  { title: "Display", component: DisplayCard },
  { title: updatesHeading, component: UpdatesCard },
];

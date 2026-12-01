// "Check for updates" says what it's doing: "Checking for updates…", then "✓ Up to date" (or "Couldn't check") for a
// couple of seconds, then it fades back. The answer is read from what the page shows (its update line, cards or
// pop-up); when an update is available the app's own screen takes over.
import { updates } from "#lib/state/app.svelte.js";
import { setText } from "./setText.js";

const CHECK_LABEL =
  /^check for updates$|^(rechercher|vérifier) les mises à jour$/i;
/** where the page puts its answer */
const ANSWER_AREAS =
  "[id*=upd],[id*=Upd],[id*=toast],[class*=toast],[id*=msg],[id*=Msg],[id*=status],[id*=Status],#verbar,[class*=upd]";
const FAILED = /couldn'?t|failed|error|offline|no connection|impossible|échec/i;
const AVAILABLE =
  /available|update to v|new version|disponible|is out\b|est sortie/i;
const UP_TO_DATE = /latest|up to date|no update|à jour|dernière/i;

/** @returns {"err" | "avail" | "ok" | ""} what the words say about the check */
function readAnswer(words) {
  if (FAILED.test(words)) return "err";
  if (AVAILABLE.test(words)) return "avail";
  return UP_TO_DATE.test(words) ? "ok" : "";
}

/** call when the button is pressed, before the page's own handler changes its words */
export function showCheckFeedback(button) {
  const label = button.textContent.replace(/\s+/g, " ").trim();
  if (!CHECK_LABEL.test(label)) return;
  const french = /^(rechercher|vérifier)/i.test(label);
  const busyText = french ? "Recherche en cours…" : "Checking for updates…";
  const showsBusy = () => button.textContent.trim() === busyText;
  let done = false;

  setTimeout(() => {
    if (button.textContent.trim() === label) setText(button, busyText);
  }, 0);

  const observer = new MutationObserver((records) => {
    if (done) return;
    let words = "";
    for (const { target } of records) {
      const element =
        target.nodeType === Node.ELEMENT_NODE ? target : target.parentNode;
      if (
        !element ||
        button.contains(element) ||
        !element.closest?.(ANSWER_AREAS)
      )
        continue;
      words +=
        " " +
        (target.nodeType === Node.TEXT_NODE ? target : element).textContent;
    }
    const answer = readAnswer(words);
    if (answer) finish(answer);
  });

  function finish(answer) {
    done = true;
    observer.disconnect();
    if (answer === "avail") {
      if (showsBusy()) setText(button, label);
      // "Install right away when I press Check for updates" (the Updates card's switch): this check was started by you.
      // An app with its own "Update all" (this one) installs everything itself, itself last.
      if (updates.shouldInstallNow() && !updates.hasOwnUpdateAll)
        updates.install();
      return;
    }
    if (answer === "ok") setText(button, french ? "✓ À jour" : "✓ Up to date");
    else setText(button, french ? "Vérification impossible" : "Couldn't check");
    button.style.transition = "opacity .35s";
    setTimeout(() => {
      button.style.opacity = "0";
      setTimeout(() => {
        setText(button, label);
        button.style.opacity = "";
      }, 350);
    }, 2500);
  }

  observer.observe(document.body, {
    subtree: true,
    childList: true,
    characterData: true,
  });
  setTimeout(() => {
    if (done) return;
    done = true;
    observer.disconnect();
    if (showsBusy()) setText(button, label);
  }, 30000);
}

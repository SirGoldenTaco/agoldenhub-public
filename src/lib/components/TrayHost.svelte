<script module>
  // The desktop app puts its own rows (the tray switches, the folder rows) into the element with the id
  // settings-host (desktop/tray.js; the spot is set in desktop/main.js). There is one such element for good: it sits
  // in the Settings card, and while the start setup shows the general settings it sits there instead.
  const host =
    typeof document === "undefined"
      ? null
      : Object.assign(document.createElement("div"), { id: "settings-host" });
  if (host) host.style.display = "contents";
  const places = [];

  /** @type {import("svelte/attachments").Attachment<HTMLElement>} */
  function holdHost(place) {
    places.push(place);
    place.append(host);
    return () => {
      places.splice(places.indexOf(place), 1);
      const earlier = places.at(-1);
      if (earlier) earlier.append(host);
      else host.remove();
    };
  }
</script>

<div style="display: contents" {@attach holdHost}></div>

// The Apps and Settings screens: the list of apps, their versions, installing and updating them.
// Runs once the page's markup (src/lib/components) is on screen.
import { AGC } from "#lib/claude/agc.js";
import { EXTRA_ICONS, ICONS } from "#lib/data/icons.js";

const $ = (s) => document.querySelector(s);
const esc = (s) =>
  String(s == null ? "" : s).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
let toastT;
function toast(m, ms, closable) {
  if (chkOn) {
    $("#chkN").textContent = m;
    return;
  }
  const t = $("#toast");
  t.classList.toggle("closable", !!closable);
  if (closable) {
    t.textContent = "";
    const sp = document.createElement("span");
    sp.textContent = m;
    const x = document.createElement("button");
    x.type = "button";
    x.className = "tx";
    x.textContent = "✕";
    x.title = "Close";
    x.setAttribute("aria-label", "Close");
    x.onclick = () => {
      clearTimeout(toastT);
      t.classList.remove("show", "closable");
    };
    t.append(sp, x);
  } else t.textContent = m;
  t.classList.add("show");
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove("show"), ms || 3500);
}
/* the app's own pop-up, in its own look (instead of Windows' white message boxes). agAsk({ title, html, ok, cancel })
-> true for the ok button; ✕, Esc, Cancel or a click outside -> false */
function agAsk(o) {
  return new Promise((res) => {
    const m = $("#agm"),
      was = document.activeElement;
    m.innerHTML =
      '<div class="box"><button type="button" class="x" data-m="no" title="Close (Esc)" aria-label="Close">✕</button><h2 id="agmT"></h2><div class="body">' +
      o.html +
      '</div><div class="btns"><button type="button" data-m="no">' +
      esc(o.cancel || "Cancel") +
      '</button><button type="button" class="gold" data-m="yes">' +
      esc(o.ok || "OK") +
      "</button></div></div>";
    m.querySelector("#agmT").textContent = o.title;
    m.setAttribute("aria-labelledby", "agmT");
    m.hidden = false;
    const done = (v) => {
      m.hidden = true;
      m.innerHTML = "";
      document.removeEventListener("keydown", key, true);
      try {
        was && was.focus && was.focus();
      } catch (e) {}
      res(v);
    };
    const key = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        done(false);
      }
    };
    document.addEventListener("keydown", key, true);
    m.onclick = (e) => {
      const b = e.target.closest("[data-m]");
      if (b) done(b.dataset.m === "yes");
      else if (e.target === m) done(false);
    };
    m.querySelector('[data-m="no"]:not(.x)').focus(); // Cancel has the focus: Enter alone never turns anything on
  });
}
function ago(t) {
  if (!t) return "never";
  const s = (Date.now() - t) / 1000;
  if (s < 90) return "just now";
  if (s < 3600) return Math.floor(s / 60) + " min ago";
  if (s < 86400) return Math.floor(s / 3600) + " h ago";
  return new Date(t).toLocaleDateString();
}

/* ---- this device's side: the Android app (window.HUBA) or the Windows app (window.HUBW) ---- */
let seq = 0;
const pending = {};
window.hubDone = function (id, ok, text) {
  const p = pending[id];
  if (!p) return;
  delete pending[id];
  let d = {};
  try {
    d = JSON.parse(text || "{}");
  } catch (e) {}
  ok ? p.ok(d) : p.bad(new Error(d.error || "Something went wrong."));
};
function call(name, args) {
  if (window.HUBW)
    return window.HUBW.call(name, args || {}).then((r) => {
      if (r && r.error) throw new Error(r.error);
      return r || {};
    });
  if (window.HUBA)
    return new Promise((ok, bad) => {
      const id = ++seq;
      pending[id] = { ok, bad };
      window.HUBA.call(name, JSON.stringify(args || {}), id);
    });
  return Promise.reject(new Error("Open this inside the aGoldenHub app."));
}
const progress = {}; // key -> {pct, text}
window.hubProgress = function (key, pct, text) {
  progress[key] = { pct, text };
  if (chkOn) {
    $("#chkBar").hidden = false;
    $("#chkBar").firstChild.style.width = Math.max(3, pct) + "%";
  }
  const c = document.querySelector('[data-card="' + key + '"]');
  if (c) {
    c.__h = null;
    let b = c.querySelector(".bar");
    if (!b) {
      b = document.createElement("div");
      b.className = "bar";
      b.innerHTML = "<i></i>";
      c.appendChild(b);
    }
    b.firstChild.style.width = Math.max(3, pct) + "%";
    const v = c.querySelector(".ver");
    if (v && text) v.textContent = text;
  }
};
window.hubRefresh = function () {
  load(false);
};

/* ---- Apps | Settings ---- */
function setTab(t) {
  document.body.classList.toggle("set", t === "set");
  if (t === "set") scrollTo(0, 0);
  document
    .querySelectorAll("#tabs button")
    .forEach((b) => b.classList.toggle("on", b.dataset.tab === t));
}
$("#tabs").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-tab]");
  if (b) setTab(b.dataset.tab);
});

let I = {},
  apps = [],
  busy = {},
  chkOn = false;
function chkShow(on) {
  chkOn = on;
  const c = $("#chk");
  c.hidden = !on;
  if (on) {
    c.classList.remove("done");
    $("#chkT").textContent = "Checking for updates…";
    $("#chkA").textContent = "Apps: asking GitHub…";
    $("#chkN").textContent = "";
    $("#chkBar").hidden = true;
  }
}
const cmp = (a, b) => {
  const x = String(a || "")
      .replace(/^v/, "")
      .split(".")
      .map((n) => parseInt(n, 10) || 0),
    y = String(b || "")
      .replace(/^v/, "")
      .split(".")
      .map((n) => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0) ? 1 : -1;
  }
  return 0;
};
const clean = (v) => {
  const p = String(v || "")
    .replace(/^v/, "")
    .split(".");
  while (p.length > 2 && p[p.length - 1] === "0") p.pop();
  return p.join(".");
};

// the computer this runs on: Windows or Linux (both are the desktop app; I.platform says which)
const DESK = () => I.platform === "windows" || I.platform === "linux",
  OSN = () => (I.platform === "linux" ? "Linux" : "Windows");
function state(a) {
  if (!a.here)
    return {
      k: "na",
      label:
        I.platform === "linux" && a.onlyOn
          ? a.onlyOn
          : a.platforms === "android"
            ? "Android only"
            : "Windows only",
      cls: "",
    };
  if (!a.installed) return { k: "none", label: "Not installed", cls: "" };
  if (a.selfUpdates) return { k: "self", label: "Installed", cls: "ok" };
  if (a.latest && a.version && cmp(a.latest, a.version) > 0)
    return { k: "upd", label: "Update available", cls: "upd" };
  if (a.latest && a.version) return { k: "ok", label: "Up to date", cls: "ok" };
  return { k: "unk", label: "Installed", cls: "ok" };
}
/* Only what changed is redrawn. Every redraw used to rebuild the whole page (every card, every icon decoded again,
the settings switches made again), several times in a row at start and each time an app opened or closed. */
function put(el, html) {
  if (el.__h === html) return;
  el.innerHTML = html;
  el.__h = html;
}
const cardEls = {};
function putCards(box, list) {
  // list: [key, html]; cards are kept, moved or replaced one by one
  if (!box.__keyed) {
    box.textContent = "";
    box.__keyed = true;
  }
  const seen = {};
  list.forEach(([k, html], i) => {
    let el = cardEls[k];
    seen[k] = 1;
    if (!el || el.__h !== html) {
      const t = document.createElement("template");
      t.innerHTML = html;
      const n = t.content.firstElementChild;
      n.__h = html;
      if (el && el.parentNode === box) box.replaceChild(n, el);
      el = cardEls[k] = n;
    }
    if (box.children[i] !== el) box.insertBefore(el, box.children[i] || null);
  });
  for (const k in cardEls)
    if (!seen[k]) {
      cardEls[k].remove();
      delete cardEls[k];
    }
}
/* ✨ What's new: what changed between the version you have and the newest, put in plain words by Claude (with your
own key, Settings → Claude) from the changes' own descriptions */
const WN = {};
async function whatsNew(k) {
  const a = apps.find((x) => x.key === k);
  if (!a) return;
  const box = () => document.querySelector('[data-card="' + k + '"]');
  const show = (h) => {
    WN[k] = h;
    const c = box();
    if (!c) return;
    let w = c.querySelector(".wn");
    if (!w) {
      w = document.createElement("div");
      w.className = "wn";
      w.style.cssText =
        "margin-top:10px;font-size:14px;border-top:1px solid var(--line);padding-top:8px";
      c.appendChild(w);
    }
    w.innerHTML = h;
  };
  if (!AGC.ready()) {
    show("Add your Claude API key under <b>Settings → Claude</b> to use this.");
    return;
  }
  show("✨ Claude is reading what changed…");
  try {
    const r = await call("changes", {
      repo: a.repo,
      from: clean(a.version),
      to: clean(a.latest),
    });
    const list = r.commits || [];
    if (!list.length) {
      show("No changes were listed between these versions.");
      return;
    }
    const j = await AGC.ask("agoldenhub", {
      model: "claude-haiku-5-5",
      max_tokens: 900,
      messages: [
        {
          role: "user",
          content:
            "These are the developer's notes for the changes in the app " +
            a.name +
            " between version " +
            clean(a.version) +
            " and " +
            clean(a.latest) +
            ":\n\n" +
            list.join("\n---\n").slice(0, 30000) +
            "\n\nTell the app's user what's new for them, in plain words, as 3 to 8 short Markdown bullets (most useful first). Leave out internal or build-only changes.",
        },
      ],
    });
    show("<b>✨ New in " + esc(clean(a.latest)) + "</b>" + AGC.md(AGC.text(j)));
  } catch (x) {
    show('<span class="bad">' + esc(x.message) + "</span>");
  }
}
// how the apps list is shown: Cards (everything), Grid (cards side by side), List (one line each), Tiles (icons; click one for its buttons)
const VIEWS = [
  ["cards", "Cards"],
  ["grid", "Grid"],
  ["list", "List"],
  ["tiles", "Tiles"],
];
let VIEW = (() => {
    try {
      const v = localStorage.getItem("hub.view");
      return VIEWS.some((x) => x[0] === v) ? v : "cards";
    } catch (e) {
      return "cards";
    }
  })(),
  TOPEN = "";
function drawViews() {
  for (const id of ["#viewSw", "#viewSw2"]) {
    const b = $(id);
    if (b)
      put(
        b,
        VIEWS.map(
          ([k, l]) =>
            '<button type="button" data-view="' +
            k +
            '" class="' +
            (k === VIEW ? "on" : "") +
            '" aria-pressed="' +
            (k === VIEW) +
            '">' +
            l +
            "</button>",
        ).join(""),
      );
  }
  const box = $("#apps");
  for (const [k] of VIEWS) box.classList.toggle("v-" + k, k === VIEW);
}
function setView(v) {
  VIEW = v;
  TOPEN = "";
  try {
    localStorage.setItem("hub.view", v);
  } catch (e) {}
  drawViews();
  draw();
}
document.addEventListener("click", (e) => {
  const v = e.target.closest("[data-view]");
  if (v) {
    setView(v.dataset.view);
    return;
  }
  if (e.target.closest("[data-tclose]") || e.target.id === "tileBack") {
    TOPEN = "";
    draw();
    return;
  }
  if (VIEW !== "tiles" || e.target.closest("button,a,input,label")) return;
  const c = e.target.closest("#apps>[data-card]");
  if (!c || c.classList.contains("open")) return; // inside the pop-up: nothing closes it but ✕, Esc or outside
  TOPEN = c.dataset.card;
  draw();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && VIEW === "tiles" && TOPEN) {
    TOPEN = "";
    draw();
  }
});
{
  const q = $("#appQ");
  if (q) {
    let t = 0;
    q.addEventListener("input", () => {
      clearTimeout(t);
      t = setTimeout(draw, 60);
    });
    q.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && q.value) {
        q.value = "";
        draw();
      }
    });
  }
}
function draw() {
  drawViews();
  if (TOPEN && !apps.some((a) => a.key === TOPEN)) TOPEN = "";
  {
    const tb = $("#tileBack");
    if (tb) tb.hidden = !(VIEW === "tiles" && TOPEN);
  }
  // nothing asked of GitHub yet (first start, background checks off): one line says how to see what can be installed
  {
    const h = $("#hint"),
      none =
        !!apps.length &&
        !I.checkedAt &&
        !apps.some((a) => a.latest || a.latestError);
    h.hidden = !none;
    if (none)
      h.textContent =
        I.platform === "android"
          ? "Pull down to see what you can install."
          : "Press Check for updates to see what you can install.";
  }
  const ups = apps.filter((a) => state(a).k === "upd");
  const bar = $("#allbar");
  bar.hidden = !ups.length;
  if (ups.length)
    put(
      bar,
      '<div class="t"><b>⬆️ ' +
        ups.length +
        " update" +
        (ups.length > 1 ? "s" : "") +
        " ready</b><small>" +
        ups.map((a) => esc(a.name)).join(", ") +
        '</small></div><button class="gold" data-a="all">Update all</button>',
    );
  // launcher: one tap opens any aGolden app installed on this device
  // running apps first, then the most recently opened (from here or anywhere else: its window last in front), then list order
  const inst = apps
    .filter((a) => a.here && a.installed && a.key !== "hub")
    .map((a, i) => [a, i])
    .sort(
      (x, y) =>
        !!y[0].running - !!x[0].running ||
        (y[0].last || 0) - (x[0].last || 0) ||
        x[1] - y[1],
    )
    .map((x) => x[0]);
  put(
    $("#launch"),
    inst
      .map((a) =>
        STARTING[a.key]
          ? '<button data-a="open" data-k="' +
            a.key +
            '" class="starting" disabled aria-busy="true" title="Starting ' +
            esc(a.name) +
            '…">' +
            (ICONS[a.key]
              ? '<img alt="" src="' + ICONS[a.key] + '">'
              : "<span>" + a.icon + "</span>") +
            '<small><i class="spin"></i>Starting…</small></button>'
          : '<button data-a="open" data-k="' +
            a.key +
            '"' +
            (a.running ? ' class="run"' : "") +
            ' title="' +
            (a.running
              ? esc(a.name) + " is running: bring it up"
              : "Open " + esc(a.name)) +
            '">' +
            (ICONS[a.key]
              ? '<img alt="" src="' + ICONS[a.key] + '">'
              : "<span>" + a.icon + "</span>") +
            esc(a.name) +
            "</button>",
      )
      .join(""),
  );
  // order: aGoldenHub first, then the apps running right now, then apps with an update, then installed ones, then not installed, then other-device-only (list order inside each)
  const rank = (a) =>
    a.key === "hub"
      ? 0
      : a.running && a.installed
        ? 0.5
        : { upd: 1, ok: 2, self: 2, unk: 2, none: 3, na: 4 }[state(a).k] || 5;
  const q = (($("#appQ") && $("#appQ").value) || "").trim().toLowerCase();
  const sorted = apps
    .map((a, i) => [a, i])
    .sort(
      (x, y) =>
        rank(x[0]) - rank(y[0]) ||
        (y[0].use || 0) - (x[0].use || 0) ||
        x[1] - y[1],
    )
    .map((x) => x[0]) // inside each group: the apps you use most first
    .filter(
      (a) =>
        !q ||
        q
          .split(/\s+/)
          .every((w) =>
            (a.name + " " + (a.desc || "")).toLowerCase().includes(w),
          ),
    );
  putCards(
    $("#apps"),
    (!sorted.length && apps.length
      ? [
          [
            "__none",
            '<p class="muted none">No app matches “' + esc(q) + "”.</p>",
          ],
        ]
      : []
    ).concat(
      sorted.map((a) => {
        const s = state(a);
        const b = busy[a.key];
        let ver = "";
        if (!a.here)
          ver =
            "No " +
            (DESK() ? OSN() : "Android") +
            " version yet" +
            (a.latest
              ? " · newest is <b>" + esc(clean(a.latest)) + "</b>"
              : "");
        else if (a.installed)
          ver =
            "Installed: <b>" +
            (a.version ? esc(clean(a.version)) : "version unknown") +
            "</b>" +
            (a.selfUpdates
              ? " · updates itself when you open it"
              : a.latest
                ? " · newest: <b>" + esc(clean(a.latest)) + "</b>"
                : a.latestError
                  ? ' · <span class="bad">' + esc(a.latestError) + "</span>"
                  : "");
        else
          ver = a.latest
            ? "Newest: <b>" + esc(clean(a.latest)) + "</b>"
            : a.latestError
              ? '<span class="bad">' + esc(a.latestError) + "</span>"
              : a.selfUpdates
                ? esc(a.installHint || "")
                : "";
        const pg = progress[a.key]; // installing right now: the bar and its text stay through a redraw
        if (pg && pg.text) ver = esc(pg.text);
        let acts = "";
        if (a.here) {
          if (a.installed && a.key !== "hub" && a.running && !a.service)
            acts +=
              '<button class="stop" data-a="stop" data-k="' +
              a.key +
              '" title="Close it the normal way">Stop</button><button data-a="forceClose" data-k="' +
              a.key +
              '" title="End it right away, if it\'s stuck or won\'t close">Force close</button>';
          else if (a.installed && a.key !== "hub")
            acts += STARTING[a.key]
              ? '<button data-a="open" data-k="' +
                a.key +
                '" class="starting" disabled aria-busy="true" title="Starting ' +
                esc(a.name) +
                '…"><i class="spin"></i>Starting…</button>'
              : '<button data-a="open" data-k="' + a.key + '">Open</button>';
          if (s.k === "upd")
            acts +=
              '<button class="gold" data-a="install" data-k="' +
              a.key +
              '"' +
              (b ? " disabled" : "") +
              ">" +
              (b ? "Updating…" : "Update") +
              '</button><button data-a="whatsnew" data-k="' +
              a.key +
              '" title="What changed since your version, in plain words (Claude)">✨ What\'s new</button>';
          if (s.k === "none" && (a.latest || a.installUrl))
            acts +=
              '<button class="gold" data-a="install" data-k="' +
              a.key +
              '"' +
              (b ? " disabled" : "") +
              ">" +
              (b ? "Installing…" : "Install") +
              "</button>";
          if (DESK() && !a.fixedPlace)
            acts +=
              '<button data-a="locate" data-k="' +
              a.key +
              '">' +
              (a.installed ? "Change location" : "I already have it…") +
              "</button>";
          if (DESK() && a.installed && a.path)
            acts +=
              '<button data-a="folder" data-k="' +
              a.key +
              '" title="Open the folder ' +
              esc(a.name) +
              ' is installed in">Open folder</button><button data-a="files" data-k="' +
              a.key +
              '" title="Open the folder ' +
              esc(a.name) +
              ' saves its files in">Files</button>';
          if (a.installed && a.key !== "hub")
            acts +=
              '<button class="danger" data-a="uninstall" data-k="' +
              a.key +
              '"' +
              (b ? " disabled" : "") +
              ">Uninstall</button>";
        }
        acts +=
          '<button data-a="github" data-k="' + a.key + '">GitHub</button>';
        return [
          a.key,
          '<div class="card' +
            (s.k === "upd" ? " upd" : "") +
            (VIEW === "tiles" && TOPEN === a.key ? " open" : "") +
            '" data-card="' +
            a.key +
            '"' +
            (VIEW === "tiles"
              ? ' title="' +
                esc(a.name) +
                (TOPEN === a.key
                  ? ""
                  : ": click to open it" +
                    (I.platform === "windows" &&
                    a.installed &&
                    a.key !== "hub" &&
                    !a.service &&
                    (a.adminCan || []).length
                      ? " (its buttons and Run as administrator)"
                      : " (its buttons)")) +
                '"'
              : "") +
            ">" +
            (VIEW === "tiles"
              ? '<button type="button" class="tclose" data-tclose title="Close (Esc)">✕</button>'
              : "") +
            '<div class="top"><div class="ic">' +
            (ICONS[a.key]
              ? '<img alt="" src="' + ICONS[a.key] + '">'
              : a.icon) +
            '</div><div class="t"><b>' +
            esc(a.name) +
            "</b><small>" +
            esc(a.desc) +
            '</small></div><span class="pill ' +
            s.cls +
            '">' +
            s.label +
            "</span>" +
            (a.admin
              ? '<span class="admmark" title="Opens as administrator (Windows asks each time)">Admin</span>'
              : "") +
            "</div>" +
            '<p class="ver">' +
            ver +
            "</p>" +
            // Windows: "Run as administrator" (off at first); turning it on shows what it means and needs "Turn it on".
            // An app that gains nothing from it has no switch, only a small line saying so.
            (I.platform === "windows" &&
            a.installed &&
            a.key !== "hub" &&
            !a.service &&
            !(a.adminCan || []).length
              ? '<p class="admno">Nothing gained from admin!</p>'
              : "") +
            (I.platform === "windows" &&
            a.installed &&
            a.key !== "hub" &&
            !a.service &&
            (a.adminCan || []).length
              ? '<label class="adm" title="Open it as administrator from aGoldenHub (Windows asks each time)"><span>Run as administrator</span><span class="tg sm"><input type="checkbox" data-admin="' +
                a.key +
                '"' +
                (a.admin ? " checked" : "") +
                "><i></i></span></label>"
              : "") +
            (WN[a.key]
              ? '<div class="wn" style="margin-top:10px;font-size:14px;border-top:1px solid var(--line);padding-top:8px">' +
                WN[a.key] +
                "</div>"
              : "") +
            (a.path
              ? '<p class="small muted" style="margin:4px 0 0">' +
                esc(a.path) +
                "</p>"
              : "") +
            '<div class="acts">' +
            acts +
            "</div>" +
            (pg
              ? '<div class="bar"><i style="width:' +
                Math.max(3, +pg.pct || 0) +
                '%"></i></div>'
              : "") +
            "</div>",
        ];
      }),
    ),
  );
  const tg = (id, on) =>
    '<label class="tg"><input type="checkbox" id="' +
    id +
    '"' +
    (on ? " checked" : "") +
    "><i></i></label>";
  put(
    $("#settings-rows"),
    '<div class="sw"><div class="t"><b>Tell me about updates</b><small>' +
      (I.platform === "windows"
        ? "aGoldenHub checks GitHub for new versions by itself every few hours and shows a Windows notification. It checks only while aGoldenHub is running: open, in the tray (if a tray switch is on), or started hidden by Start with Windows. Off: it only checks when you press Check for updates."
        : I.platform === "linux"
          ? "aGoldenHub checks GitHub for new versions by itself every few hours and shows a notification. It checks only while aGoldenHub is running: open, in the tray (if a tray switch is on), or started hidden by Start when I sign in. Off: it only checks when you press Check for updates."
          : "aGoldenHub checks GitHub for new versions by itself a few times a day and shows a notification. Off: it only checks when you pull down.") +
      "</small></div>" +
      tg("s_notify", I.notify) +
      "</div>" +
      (DESK()
        ? '<div class="sw"><div class="t"><b>Update log</b><small>What each update and "Update all" did (kept on this PC), to see why one didn\'t go through.</small></div><span style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="mini" onclick="showUpdateLog()">Show the update log</button><button type="button" class="mini" onclick="clearUpdateLog(this)">Clear the log</button></span></div>'
        : "") +
      (I.platform === "android"
        ? '<div class="sw"><div class="t"><b>Install without asking (root)</b><small>Installs and updates go through with no Android prompt, including first installs. Needs root (APatch).</small></div>' +
          tg("s_root", I.root) +
          "</div>" +
          (I.root
            ? '<div class="sw"><div class="t"><b>Update my apps automatically</b><small>A few times a day, new versions are installed quietly in the background. You get one notification saying what was updated.</small></div>' +
              tg("s_auto", I.auto) +
              "</div>"
            : "")
        : "") +
      (I.platform === "windows"
        ? '<div class="sw"><div class="t"><b>Install new apps in</b><small>' +
          esc(I.installDir || "") +
          (I.installCustom ? "" : " (the default)") +
          '. Each app gets its own folder there, and keeps what you save with it in its Files folder. Apps already installed stay where they are and are updated there. A new, empty folder right on a drive (like D:\\aGolden) is opened to this Windows account only; another folder you pick keeps its own permissions.</small></div><span style="display:flex;gap:6px;flex-wrap:wrap"><button type="button" class="mini" data-a="instdir" data-v="pick">Change…</button>' +
          (I.installCustom
            ? '<button type="button" class="mini" data-a="instdir" data-v="default">Use the default (' +
              esc(I.installDefault || "") +
              ")</button>"
            : "") +
          "</span></div>"
        : "") +
      (I.platform === "windows"
        ? '<div class="sw"><div class="t"><b>Add a Start-menu shortcut when installing an app</b><small>On: each app you install also gets a Start-menu shortcut. Off: no shortcut is made; open your apps from here with Open. Uninstalling still removes a shortcut if there is one.</small></div>' +
          tg("s_short", I.shortcut) +
          "</div>"
        : "") +
      (I.platform === "windows"
        ? '<div class="sw"><div class="t"><b>Sort my apps by how much I use them</b><small>Notes which app is in front while aGoldenHub runs and which apps you open from here, on this PC only, to put the ones you use first. Off: nothing is noted (what was noted is forgotten); the tiles at the top still put running apps first, then the ones opened from here since aGoldenHub started.</small></div>' +
          tg("s_use", I.useTrack) +
          "</div>"
        : "") +
      (I.platform === "windows"
        ? '<div class="sw"><div class="t"><b>Start with Windows</b><small>Starts hidden in the tray so it can watch for updates.</small></div>' +
          tg("s_startup", I.startup) +
          "</div>"
        : "") +
      (I.platform === "linux"
        ? '<div class="sw"><div class="t"><b>Start when I sign in</b><small>Starts hidden in the tray so it can watch for updates (an entry in ~/.config/autostart).</small></div>' +
          tg("s_startup", I.startup) +
          "</div>" +
          '<div class="sw"><div class="t"><b>Add apps to the app menu</b><small>Apps installed from here get an entry in your desktop\'s app menu (a small file in ~/.local/share/applications, with its icon). Off: open them from here or from their file in ~/Applications.</small></div>' +
          tg("s_menu", I.menu) +
          "</div>"
        : ""),
  );
  $("#checked").textContent = I.checkedAt
    ? "Last checked " + ago(I.checkedAt) + "."
    : "";
  $("#verbar").textContent =
    "aGoldenHub " +
    clean(I.version || "") +
    (I.platform === "android" ? " · pull down to check for updates" : "");
  $("#checkBtn").style.display = I.platform === "android" ? "none" : ""; // phone: pull down instead
}
async function load(fresh) {
  try {
    const d = await call("status", { fresh: !!fresh });
    I = d;
    apps = d.apps || [];
    $("#err").hidden = true;
    draw();
    try {
      localStorage.setItem("hub.last", JSON.stringify(d));
    } catch (e) {}
  } catch (e) {
    $("#err").hidden = false;
    $("#err").textContent = e.message;
  }
}
/* which apps are open: checked every 12 s while aGoldenHub is in view (on Windows: only while its window is the one
in front), right away when it comes back, and just after Open / Stop, so Open turns into Stop / Force close */
let polling = false,
  pollAgain = false;
/* Opening an app (the tiles at the top, Open on a card, the tile pop-up): right away its tile / button shows it's
starting and can't be pressed again; once its program is running, "aGoldenX is open"; nothing after 15 seconds, or No
in Windows' administrator prompt: it says so. Only this PC is asked (which apps run); nothing goes online. */
const STARTING = {};
async function openApp(k) {
  const x = apps.find((y) => y.key === k);
  if (!x || STARTING[k]) return;
  const end = (m, ms) => {
    delete STARTING[k];
    draw();
    if (m) toast(m, ms || 6000, true);
  };
  const wasRunning = !!x.running;
  const before = x.last;
  x.last = Date.now(); // its tile goes right after the running ones at once
  STARTING[k] = true;
  draw();
  let r;
  try {
    r = await call("open", { key: k });
  } catch (err) {
    x.last = before;
    end(x.name + " didn't start: " + err.message, 9000);
    return;
  }
  if (r && r.cancelled) {
    x.last = before;
    end("Cancelled in Windows' prompt: " + x.name + " wasn't opened.", 8000);
    return;
  }
  if (!DESK()) {
    end(r && r.note ? r.note : "", 5000);
    return;
  } // the phone: Android opens it right away
  if (wasRunning || (r && r.front)) {
    end(r && r.note ? r.note : x.name + " is open", 5000);
    pollRunning();
    return;
  }
  const t0 = Date.now();
  while (Date.now() - t0 < 15000) {
    await new Promise((z) => setTimeout(z, 700));
    try {
      const q = await call("running", {});
      if ((q.keys || []).includes(k)) {
        x.running = true;
        end(x.name + " is open", 5000);
        pollRunning();
        return;
      }
    } catch (e) {}
  }
  end(
    x.name +
      " didn't start" +
      (r && r.note
        ? " (" + r.note + ")"
        : " (nothing was running 15 seconds later)") +
      ".",
    10000,
  );
  pollRunning();
}
async function pollRunning() {
  if (!apps.length) return;
  if (polling) {
    pollAgain = true;
    return;
  } // one is on its way: ask again once it's back (its answer may be from before)
  polling = true;
  try {
    const r = await call("running", {});
    const on = new Set(r.keys || []);
    let changed = false;
    apps.forEach((a) => {
      const v = on.has(a.key);
      if (!!a.running !== v) {
        a.running = v;
        changed = true;
      }
    });
    if (changed) draw();
  } catch (e) {
  } finally {
    polling = false;
    if (pollAgain) {
      pollAgain = false;
      pollRunning();
    }
  }
}
const inView = () =>
  document.visibilityState === "visible" && (!DESK() || document.hasFocus());
setInterval(() => {
  if (inView()) pollRunning();
}, 12000);
addEventListener("focus", () => pollRunning());
document.addEventListener("visibilitychange", () => {
  if (inView()) pollRunning();
});
async function install(key, all) {
  busy[key] = true;
  draw();
  let res;
  try {
    const r = await call("install", { key, all: !!all });
    res = {
      ok: r.ok !== false,
      skipped: !!r.skipped,
      note: r.note || "",
    };
    if (r.note && !all) toast(r.note, 6000);
  } catch (e) {
    res = { ok: false, note: e.message };
    if (!all) toast(e.message, 7000);
  }
  delete busy[key];
  delete progress[key];
  await load(false);
  return res;
}
// The shared "install right away" of the name bar must not update aGoldenHub on its own while "Update all" is still
// going (that restarted the Hub in the middle of the other apps): here Update all does it, aGoldenHub last.
window.agOwnUpdateAll = true;
// "Update all": one app at a time, each finished (installed or failed) before the next starts. aGoldenHub goes last,
// because updating it restarts it, which would cut off whatever was still going. A failed one gets a second try.
let updatingAll = false;
async function updateAll() {
  if (updatingAll) return;
  updatingAll = true;
  const want = apps.filter((x) => state(x).k === "upd");
  const order = want.filter((x) => x.key !== "hub"),
    hub = want.find((x) => x.key === "hub");
  const done = [],
    skipped = [],
    failed = [];
  try {
    for (let pass = 0; pass < 2; pass++) {
      const list = pass === 0 ? order : failed.splice(0).map((f) => f.app);
      for (let i = 0; i < list.length; i++) {
        const x = list[i];
        toast(
          (pass ? "Trying again: " : "Updating ") +
            x.name +
            (list.length > 1
              ? " (" + (i + 1) + " of " + list.length + ")"
              : "") +
            "…",
          600000,
        );
        const r = await install(x.key, true);
        if (r.skipped) skipped.push(x.name + " (" + r.note + ")");
        else if (r.ok) done.push(x.name);
        else failed.push({ app: x, note: r.note });
      }
      if (!failed.length) break;
    }
    const parts = [];
    if (done.length) parts.push("Updated: " + done.join(", ") + ".");
    if (skipped.length) parts.push("Not now: " + skipped.join("; "));
    if (failed.length)
      parts.push(
        "Didn't update: " +
          failed.map((f) => f.app.name + " (" + f.note + ")").join("; "),
      );
    if (hub) parts.push("aGoldenHub updates last and restarts now.");
    const sum = parts.join(" ") || "Nothing to update.";
    try {
      await call("updateLog", { note: sum });
    } catch (e) {}
    if (hub) {
      try {
        localStorage.setItem(
          "hub.lastAll",
          JSON.stringify({ at: Date.now(), text: sum }),
        );
      } catch (e) {}
    }
    toast(sum, hub ? 8000 : 15000);
    if (hub) {
      await new Promise((r) => setTimeout(r, 2500));
      await install("hub", true);
    }
  } finally {
    updatingAll = false;
  }
}
let checking = false;
async function checkAll() {
  if (checking) return;
  checking = true;
  chkShow(true);
  let go = false; // updating now? (was an undeclared global, which a module doesn't allow)
  try {
    await load(true);
    let bad = apps.filter(
      (a) => a.latestError && /reach GitHub|answered 5/.test(a.latestError),
    );
    if (bad.length || !$("#err").hidden) {
      await new Promise((z) => setTimeout(z, 1200));
      await load(true);
      bad = apps.filter(
        (a) => a.latestError && /reach GitHub|answered 5/.test(a.latestError),
      );
    }
    const ups = apps.filter((a) => state(a).k === "upd"),
      n = ups.length;
    const appPart = !$("#err").hidden
      ? "couldn't be checked"
      : bad.length
        ? bad.length === apps.filter((a) => !a.selfUpdates).length
          ? "couldn't reach GitHub (check your connection)"
          : "couldn't check " + bad.map((a) => esc(a.name)).join(", ")
        : n
          ? "<b>" +
            n +
            " update" +
            (n > 1 ? "s" : "") +
            " found</b>: " +
            ups.map((a) => esc(a.name)).join(", ")
          : "up to date";
    $("#chkA").innerHTML = "Apps: " + appPart;
    if (n) {
      // "Install right away when I press Check for updates" (Settings → Updates) on: they're installed here and now, and the
      // screen stays until the last one is done. Off: shown, and nothing is downloaded until you press Update all.
      go = !!(window.agUpdNow && window.agUpdNow());
      if (!go) {
        $("#chkT").textContent =
          n > 1 ? n + " updates found" : "1 update found";
        go = await new Promise((res) => {
          const d = document.createElement("div");
          d.style.cssText =
            "display:flex;gap:10px;justify-content:center;margin-top:20px";
          d.innerHTML =
            '<button class="gold" data-c="all">Update all</button><button data-c="later">Later</button>';
          $("#chk .in").appendChild(d);
          d.addEventListener("click", (ev) => {
            const c = ev.target.closest("[data-c]");
            if (!c) return;
            d.remove();
            res(c.dataset.c === "all");
          });
          d.querySelector("[data-c=all]").focus();
        });
      }
      if (go) {
        $("#chkT").textContent =
          "Updating " + (n > 1 ? n + " apps" : ups[0].name) + "…";
        await updateAll();
        const left = apps.filter((a) => state(a).k === "upd").length;
        $("#chkBar").hidden = true;
        $("#chkT").textContent = left
          ? "Some updates didn't go through"
          : "Everything is updated";
      } else $("#chkT").textContent = "Later: nothing was downloaded";
    } else
      $("#chkT").textContent =
        !$("#err").hidden || bad.length
          ? "Couldn't check everything"
          : "Everything is up to date";
    $("#chk").classList.add("done");
    await new Promise((z) => setTimeout(z, go ? 4500 : 2200)); // long enough to read the result
  } finally {
    chkShow(false);
    checking = false;
  }
}
document.addEventListener("click", async (e) => {
  if (e.target.id === "checkBtn") {
    const b = e.target;
    if (checking) return;
    b.disabled = true;
    b.style.transition = "opacity .3s";
    b.style.opacity = "1";
    b.textContent = "Checking for updates…";
    try {
      await checkAll();
    } finally {
      b.disabled = false;
      const t = $("#chkT").textContent;
      b.textContent = /up to date/i.test(t)
        ? "✓ Up to date"
        : /is updated/i.test(t)
          ? "✓ Updated"
          : /^Later/.test(t)
            ? "Updates found (not downloaded)"
            : "Couldn't check everything";
      setTimeout(() => {
        b.style.opacity = "0";
        setTimeout(() => {
          b.textContent = "Check for updates";
          b.style.opacity = "1";
        }, 300);
      }, 2500);
    }
    return;
  }
  const b = e.target.closest("button[data-a]");
  if (!b) return;
  const a = b.dataset.a,
    k = b.dataset.k;
  {
    const cd = b.closest("[data-card],#allbar");
    if (cd) cd.__h = null;
  } // its buttons change while it works: draw it fresh afterwards
  try {
    if (a === "open") await openApp(k);
    else if (a === "folder" || a === "files") {
      const r = await call("folder", {
        key: k,
        kind: a === "files" ? "files" : "install",
      });
      if (r && r.note) toast(r.note, 5000);
    } else if (a === "whatsnew") await whatsNew(k);
    else if (a === "instdir") {
      await call("settings", { installDir: b.dataset.v });
      await load();
    } else if (a === "github")
      await call("link", {
        url:
          "https://github.com/SirGoldenTaco/" +
          apps.find((x) => x.key === k).repo,
      });
    else if (a === "link") await call("link", { url: b.dataset.u });
    else if (a === "install") await install(k);
    else if (a === "locate") {
      await call("locate", { key: k });
      await load(false);
    } else if (a === "uninstall") {
      b.disabled = true;
      const r = await call("uninstall", { key: k }).finally(() => {
        b.disabled = false;
        delete progress[k];
      });
      if (r && r.note) toast(r.note, 6000);
      await load(false);
    } else if (a === "stop" || a === "forceClose") {
      b.disabled = true;
      b.textContent = a === "stop" ? "Stopping…" : "Closing…";
      const r = await call(a, { key: k }).finally(() => {
        b.disabled = false;
      });
      if (r && r.note) toast(r.note, 5000);
      const x = apps.find((y) => y.key === k);
      if (x && !(r && r.cancelled)) {
        x.running = false;
        draw();
      } // Open is back right away; the check below puts Stop back if it's still running
      await pollRunning();
    } else if (a === "all") {
      b.disabled = true;
      await updateAll();
    }
  } catch (err) {
    toast(err.message, 6000);
  }
});
document.addEventListener("change", async (e) => {
  const t = e.target;
  if (t.dataset && t.dataset.admin) {
    const c = t.closest("[data-card]");
    if (c) c.__h = null;
    const want = t.checked;
    if (want) {
      t.checked = false;
      const x = apps.find((y) => y.key === t.dataset.admin);
      if (!x) return;
      const n = esc(x.name);
      const ok = await agAsk({
        title: "Run " + x.name + " as administrator?",
        ok: "Turn it on",
        cancel: "Cancel",
        html:
          '<div class="can"><b>As administrator, ' +
          n +
          " can also:</b><ul>" +
          (x.adminCan || []).map((l) => "<li>" + esc(l) + "</li>").join("") +
          "</ul></div>" +
          '<p style="margin:0 0 4px">What this does:</p><ul>' +
          "<li>Windows asks for permission (its own prompt) every time aGoldenHub opens " +
          n +
          ". Nothing runs as administrator without a Yes there.</li>" +
          "<li>Then " +
          n +
          " has full access to this PC: it can change any file and setting, Windows' own included, and anything it starts runs as administrator too.</li>" +
          "<li>Only when opened from aGoldenHub. Opened another way (Start menu, its file) it runs normally.</li>" +
          "<li>Dragging files into it from normal windows may not work, and files it makes in protected places may belong to the administrators.</li>" +
          "<li>If it's already open, close it first: the next open is the one that asks.</li></ul>" +
          '<p class="muted small" style="margin:0">Turn it off any time on its card.</p>',
      });
      if (!ok) return;
      t.checked = true;
    }
    try {
      const r = await call("settings", {
        admin: { key: t.dataset.admin, on: want },
      });
      t.checked = !!r.admin;
      const a = apps.find((x) => x.key === t.dataset.admin);
      if (a) a.admin = !!r.admin;
      toast(
        r.admin
          ? "It opens as administrator from here now (Windows asks each time)."
          : "It opens normally again.",
      );
    } catch (x) {
      t.checked = !t.checked;
      toast(x.message);
    }
    return;
  }
  try {
    if (t.id === "s_notify") {
      await call("settings", { notify: t.checked });
      toast(
        t.checked
          ? "You'll get a notification when an app has an update."
          : "Update notifications are off.",
      );
    }
    if (t.id === "s_startup") await call("settings", { startup: t.checked });
    if (t.id === "s_use") await call("settings", { useTrack: t.checked });
    if (t.id === "s_short") await call("settings", { shortcut: t.checked });
    if (t.id === "s_menu") {
      await call("settings", { menu: t.checked });
      toast(
        t.checked
          ? "Your installed apps are in the app menu now."
          : "aGoldenHub's entries are out of the app menu.",
      );
    }
    if (t.id === "s_root") {
      await call("settings", { root: t.checked });
      toast(
        t.checked
          ? "Root installs are on: no more Android prompts."
          : "Root installs are off.",
        5000,
      );
    }
    if (t.id === "s_auto") {
      await call("settings", { auto: t.checked });
      toast(
        t.checked
          ? "Your apps will update by themselves from now on."
          : "Automatic updates are off.",
        5000,
      );
    }
  } catch (err) {
    toast(err.message);
  }
  $("#settings-rows").__h = null; // a switch that didn't take goes back to what's really set
  load(false);
});
/* pull down at the top to check (phone) */
(function () {
  const el = document.createElement("div");
  el.style.cssText =
    "position:fixed;left:50%;top:-44px;transform:translate(-50%,0);z-index:60;background:var(--card2,#232831);color:var(--text,#eceef2);border:1px solid #3a4250;border-radius:999px;padding:8px 16px;font:600 13.5px system-ui,sans-serif;white-space:nowrap;pointer-events:none";
  el.textContent = "Pull to check for updates";
  document.body.appendChild(el);
  let y0 = null,
    d = 0,
    b = false;
  const put = (px) => {
    el.style.transform = "translate(-50%," + px + "px)";
  };
  addEventListener(
    "touchstart",
    (e) => {
      y0 =
        !b && scrollY <= 0 && e.touches.length === 1
          ? e.touches[0].clientY
          : null;
      d = 0;
    },
    { passive: true },
  );
  addEventListener(
    "touchmove",
    (e) => {
      if (y0 === null) return;
      d = e.touches[0].clientY - y0;
      if (d <= 0 || scrollY > 0) {
        put(0);
        return;
      }
      put(Math.min(d * 0.55, 110));
      el.textContent =
        d > 80 ? "Release to check for updates" : "Pull to check for updates";
    },
    { passive: true },
  );
  const end = async () => {
    if (y0 === null) return;
    y0 = null;
    if (d <= 80) {
      put(0);
      return;
    }
    b = true;
    el.textContent = "Checking for updates…";
    put(60);
    try {
      await checkAll();
    } catch (e) {}
    setTimeout(() => {
      put(0);
      b = false;
    }, 400);
  };
  addEventListener("touchend", end);
  addEventListener("touchcancel", end);
})();
// the list from last time shows right away; the real check replaces it a moment later
try {
  const c = JSON.parse(localStorage.getItem("hub.last") || "null");
  if (c && c.apps && !apps.length) {
    I = c;
    apps = c.apps;
    draw();
  }
} catch (e) {}
load(false).then(() => {
  if (I.notify && (!I.checkedAt || Date.now() - I.checkedAt > 600000))
    return load(true);
});
// after "Update all" restarted aGoldenHub: what it did, once (also in Settings → Show the update log)
try {
  const la = JSON.parse(localStorage.getItem("hub.lastAll") || "null");
  localStorage.removeItem("hub.lastAll");
  if (la && Date.now() - la.at < 20 * 60000)
    setTimeout(
      () =>
        toast(
          "Last Update all: " +
            la.text.replace(" aGoldenHub updates last and restarts now.", "") +
            " (Settings → Show the update log)",
          20000,
        ),
      1500,
    );
} catch (e) {}
async function clearUpdateLog(b) {
  b.disabled = true;
  try {
    await call("updateLog", { clear: true });
    toast("The update log is cleared.");
  } catch (e) {
    toast(e.message);
  }
  b.disabled = false;
}
async function showUpdateLog() {
  let t = "";
  try {
    t = await call("updateLog", {});
  } catch (e) {
    t = e.message;
  }
  const o = document.createElement("div");
  o.style.cssText =
    "position:fixed;inset:0;z-index:90;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px";
  o.innerHTML =
    '<div style="background:var(--card,#1e2127);border:1px solid var(--gold,#e3b341);border-radius:12px;max-width:900px;width:100%;max-height:85vh;display:flex;flex-direction:column"><div style="display:flex;align-items:center;padding:10px 14px"><b style="flex:1">Update log (newest at the bottom, the last 500 lines)</b><button type="button" class="mini" data-x="clear" style="margin-right:6px">Clear the log</button><button type="button" class="mini" data-x="close">Close</button></div><pre style="margin:0;padding:10px 14px;overflow:auto;font-size:12px;white-space:pre-wrap"></pre></div>';
  o.querySelector("pre").textContent =
    t || "Nothing yet: it fills in at the next update.";
  o.querySelector("[data-x=close]").onclick = () => o.remove();
  o.onclick = (e) => {
    if (e.target === o) o.remove();
  };
  o.querySelector("[data-x=clear]").onclick = async () => {
    try {
      await call("updateLog", { clear: true });
      o.querySelector("pre").textContent =
        "Cleared. It fills in again at the next update.";
    } catch (e) {
      toast(e.message);
    }
  };
  document.body.appendChild(o);
  const pre = o.querySelector("pre");
  pre.scrollTop = pre.scrollHeight;
}

// called by name from outside this module: the tray menu (desktop/main.js pageDo) and the Update log buttons'
// inline onclick
Object.assign(window, { updateAll, install, showUpdateLog, clearUpdateLog });

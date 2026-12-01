/* aGolden Updates card: "Check for updates" and "Force update" always at the bottom of Settings, and the switch
   "Install right away when I press Check for updates". Same block in every aGolden app. */
(function () {
  /* "Install right away when I press Check for updates": on = a check you start yourself (the button, or pulling down)
that finds a new version installs it at once; off = it only says what it found and waits for Update.
A check the app makes by itself never installs anything because of this switch. Kept on this device only. */
  var NOW_DEFAULT = false;
  var NOW_KEY = "ag-upd-now";
  function nowOn() {
    try {
      var v = localStorage.getItem(NOW_KEY);
      return v === null ? NOW_DEFAULT : v === "1";
    } catch (e) {
      return NOW_DEFAULT;
    }
  }
  function nowSet(on) {
    try {
      localStorage.setItem(NOW_KEY, on ? "1" : "0");
    } catch (e) {}
  }
  window.agUpdNow = nowOn;
  var APP =
    (
      document.querySelector("script[data-agname]") || {
        getAttribute: function () {
          return document.title;
        },
      }
    ).getAttribute("data-agname") ||
    document.title ||
    "";
  var FR = /^fr/i.test(document.documentElement.lang || "");
  var T = FR
    ? {
        now: "Installer tout de suite quand j'appuie sur Rechercher les mises à jour",
        nowWhy:
          "Activé : une nouvelle version trouvée par votre recherche s'installe aussitôt. Désactivé : l'app dit seulement ce qu'elle a trouvé et attend que vous appuyiez sur Mettre à jour.",
        h: "Mises à jour",
        chk: "Rechercher les mises à jour",
        force: "Forcer la mise à jour",
        sure: "Toucher encore pour réinstaller",
        why: "Forcer réinstalle la toute dernière version, même si c'est déjà celle-ci (utile quand une mise à jour est restée bloquée).",
        busy: "Un instant…",
        top: "La réponse s'affiche en haut de la fenêtre.",
        fail: "Ça n'a pas marché : ",
      }
    : {
        now: "Install right away when I press Check for updates",
        nowWhy:
          "On: a new version found by a check you start yourself installs at once. Off: the app only says what it found and waits for you to press Update.",
        h: "Updates",
        chk: "Check for updates",
        force: "Force update",
        sure: "Tap again to reinstall it",
        why: "Force update downloads the newest version and installs it again, even when it's the one you have (handy when an update got stuck).",
        busy: "One moment…",
        top: "The answer shows at the top of the window.",
        fail: "That didn't work: ",
      };
  function has(n) {
    try {
      return (
        typeof window[n] !== "undefined" ||
        eval("typeof " + n + " !== 'undefined'")
      );
    } catch (e) {
      return false;
    }
  }
  function g(n) {
    try {
      return eval(n);
    } catch (e) {
      return undefined;
    }
  } // the app's own top-level names (let/const included)
  function note(r) {
    return r && typeof r === "object"
      ? r.note || r.message || (r.ok === false ? T.fail + (r.error || "") : "")
      : typeof r === "string"
        ? r
        : "";
  }
  function topButton() {
    var L = document.querySelectorAll("button"),
      i,
      t;
    for (i = 0; i < L.length; i++) {
      if (L[i].closest("#ag-upd")) continue;
      t = (L[i].getAttribute("data-agen") || L[i].textContent)
        .replace(/\s+/g, " ")
        .trim();
      if (
        /^check for updates$|^(rechercher|vérifier) les mises à jour$|^update to v/i.test(
          t,
        )
      )
        return L[i];
    }
    return null;
  }
  /* each app's own way to check and to install */
  async function check() {
    var own = window.agUpdates;
    if (own && own.check) return note(await own.check());
    if (has("checkUpdates") && has("NATIVE") && has("updUI")) {
      await g("checkUpdates")(true);
      return g("updUI").txt ? g("updUI").txt.textContent : "";
    }
    if (window.AGoldenApp && AGoldenApp.checkForUpdates) {
      AGoldenApp.checkForUpdates();
      return T.busy;
    }
    if (window.ffDesktopUpdate) {
      await ffDesktopUpdate.check(true);
      return "";
    }
    var b = topButton();
    if (b) {
      b.click();
      return T.top;
    }
    if (window.ptrAction) {
      await window.ptrAction();
      return "";
    }
    if (window.native && native.checkUpdate) {
      var r = await native.checkUpdate();
      return r && r.ok
        ? r.available
          ? "Version " + r.latest + (FR ? " est disponible." : " is available.")
          : (FR
              ? "Vous avez la dernière version ("
              : "You have the newest version (") +
            r.current +
            ")."
        : T.fail + ((r && r.error) || "");
    }
    return T.fail + "no update check in this copy.";
  }
  async function force() {
    var own = window.agUpdates;
    if (own && own.force) return note(await own.force());
    if (has("installUpdate") && has("NATIVE") && has("updUI")) {
      var N = g("NATIVE"),
        U = g("updUI");
      if (!N.kind)
        return FR
          ? "Les mises à jour passent par l'app Windows ou Android."
          : "Updates come through the Windows or Android app.";
      var r = (await N.checkUpdate()) || { ok: false };
      if (!r.ok)
        return (
          T.fail +
          (r.error === "no-token"
            ? "update checks aren't set up in this build."
            : "couldn't reach GitHub.")
        );
      U.latest = r.latest;
      U.info = r.info || null;
      U.current = r.current;
      U.availNow = true;
      await g("installUpdate")();
      return U.txt ? U.txt.textContent : "";
    }
    if (window.AGoldenApp && AGoldenApp.forceUpdate) {
      AGoldenApp.forceUpdate();
      return T.busy;
    }
    if (window.ffDesktopUpdate && ffDesktopUpdate.force) {
      await ffDesktopUpdate.force();
      return "";
    }
    if (window.native && native.checkUpdate && native.installUpdate) {
      var c = await native.checkUpdate();
      if (!c || !c.ok)
        return T.fail + ((c && c.error) || "couldn't reach GitHub.");
      var x = await native.installUpdate();
      return x && x.ok
        ? FR
          ? "Installation… l'app se rouvre d'elle-même."
          : "Installing… the app reopens by itself."
        : T.fail + ((x && x.error) || "");
    }
    return T.fail + "this copy can't install updates.";
  }
  /* "Install right away": installs what a check you started found (the newest version, like Force update without asking
twice). window.agUpdInstall is what the shared top row calls after its own button finds an update. */
  var installing = false;
  window.agUpdInstall = async function () {
    if (installing) return "";
    installing = true;
    try {
      return await force();
    } finally {
      installing = false;
    }
  };
  function hookCommon() {
    // apps with the shared update code: its check, when you start it, is followed by the install
    if (
      !has("checkUpdates") ||
      !has("installUpdate") ||
      !has("updUI") ||
      (window.checkUpdates && window.checkUpdates.agNow)
    )
      return;
    var orig = window.checkUpdates;
    if (typeof orig !== "function") return;
    var w = async function (manual) {
      var r = await orig.apply(this, arguments);
      var U = g("updUI");
      if (manual && nowOn() && U && U.availNow && !U.busy)
        await g("installUpdate")();
      return r;
    };
    w.agNow = true;
    try {
      window.checkUpdates = w;
    } catch (e) {}
  }
  /* where Settings is: the page around the Text size row, or the usual names */
  function settingsRoot() {
    var s = document.getElementById("textsize-slot"),
      e;
    if (s && s.closest) {
      e = s.closest(
        "section,[id^=tab-],[id^=page-],[id^=view-],[id$=Settings],[id$=settings],[id=settings],[id=set],.page,.view,.tabpage",
      );
      if (e && e !== document.body) return e;
    }
    var ids = [
      "tab-set",
      "tab-settings",
      "settings",
      "page-settings",
      "view-settings",
      "viewSettings",
      "set",
      "setPage",
      "pane-settings",
      "sec-settings",
    ];
    for (var i = 0; i < ids.length; i++) {
      e = document.getElementById(ids[i]);
      if (e) return e;
    }
    e = document.querySelector(
      "[data-page=settings],[data-view=settings],[data-tab-page=settings],[data-pane=app],[data-pane=settings],[data-pane=set]",
    );
    if (e) return e;
    if (s) {
      e = s.closest(".card");
      if (e && e.parentNode && e.parentNode !== document.body)
        return e.parentNode;
    } // Settings drawn by the app's own code (the box around its cards)
    return null;
  }
  function card() {
    var c = document.createElement("div");
    c.className = "card";
    c.id = "ag-upd";
    if (!document.getElementById("agu-css")) {
      var st = document.createElement("style");
      st.id = "agu-css";
      st.textContent =
        '#ag-upd .agu-sw{display:flex!important;flex-direction:row!important;align-items:center!important;gap:12px!important;padding:2px 0 10px!important;margin:0!important;border:0!important;cursor:pointer;text-align:left}#ag-upd .agu-t{flex:1 1 auto!important;min-width:0;font-size:15px}#ag-upd .agu-t small{display:block;font-weight:400;opacity:.7;font-size:12.5px;margin-top:2px}#ag-upd .agu-tg{position:relative!important;display:block!important;width:46px!important;height:26px!important;flex:0 0 auto!important;margin:0!important}#ag-upd .agu-tg input{position:absolute!important;left:0!important;top:0!important;width:100%!important;height:100%!important;margin:0!important;padding:0!important;opacity:0!important;cursor:pointer;z-index:1}#ag-upd .agu-tg i{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:999px;background:var(--line,#2c3038);transition:background .15s;pointer-events:none}#ag-upd .agu-tg i::after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:var(--dim,#9aa1ad);transition:transform .15s,background .15s}#ag-upd .agu-tg input:checked+i{background:rgba(227,179,65,.35)}#ag-upd .agu-tg input:checked+i::after{transform:translateX(20px);background:var(--gold,#e3b341)}#ag-upd .agu-tg input:focus-visible+i{outline:2px solid var(--gold,#e3b341);outline-offset:2px}';
      document.head.appendChild(st);
    } // the switch: the same toggle as the app's other switches, on the right
    c.innerHTML =
      '<div class="sec" style="margin-top:0">' +
      T.h +
      "</div>" +
      '<label class="agu-sw"><span class="agu-t">' +
      T.now +
      "<small>" +
      T.nowWhy +
      '</small></span><span class="agu-tg"><input type="checkbox" id="ag-upd-now"><i></i></span></label>' +
      '<div class="ag-row" style="padding-top:2px"><div class="ag-t"><span id="ag-upd-v"></span><small>' +
      T.why +
      "</small></div></div>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="ghost small" id="ag-upd-c" style="flex:1 1 180px;margin:0">' +
      T.chk +
      '</button><button type="button" class="ghost small" id="ag-upd-f" style="flex:1 1 180px;margin:0">' +
      T.force +
      "</button></div>" +
      '<div id="ag-upd-m" style="margin-top:8px;font-size:13px;opacity:.85;min-height:1em"></div>';
    var m = c.querySelector("#ag-upd-m"),
      bc = c.querySelector("#ag-upd-c"),
      bf = c.querySelector("#ag-upd-f"),
      armed = 0;
    function say(t) {
      m.textContent = t || "";
    }
    var nw = c.querySelector("#ag-upd-now");
    nw.checked = nowOn();
    nw.onchange = function () {
      nowSet(nw.checked);
    };
    bc.onclick = async function () {
      bc.disabled = true;
      say(T.busy);
      try {
        var t = await check();
        say(t);
        var found =
          /available|disponible|update to v/i.test(t || "") ||
          [].some.call(document.querySelectorAll("button"), function (x) {
            return /^(update to v|mettre à jour vers)/i.test(
              x.textContent.replace(/\s+/g, " ").trim(),
            );
          });
        if (nowOn() && !has("updUI") && !window.agOwnUpdateAll && found)
          say(await window.agUpdInstall());
      } catch (e) {
        say(T.fail + ((e && e.message) || e));
      }
      bc.disabled = false;
    };
    bf.onclick = async function () {
      if (!armed) {
        armed = setTimeout(function () {
          armed = 0;
          bf.textContent = T.force;
        }, 4000);
        bf.textContent = T.sure;
        return;
      }
      clearTimeout(armed);
      armed = 0;
      bf.textContent = T.force;
      bf.disabled = true;
      say(T.busy);
      try {
        say(await force());
      } catch (e) {
        say(T.fail + ((e && e.message) || e));
      }
      bf.disabled = false;
    };
    return c;
  }
  function version() {
    var v = document.querySelector("#agname .agv");
    return v && v.textContent
      ? (FR ? "Version installée : " : "You have ") + v.textContent
      : "";
  }
  /* The bottom of Settings, the same in every block (Start setup, Danger zone, Updates last): one order for all three,
a card is moved only when it's really out of place, and changes the blocks make themselves never wake them up again
(no endless re-placing, no flicker). Same code in the three blocks: whichever loads first defines it. */
  var AGB =
    window.agBottom ||
    (window.agBottom = (function () {
      var IDS = ["ag-setup-card", "ag-danger", "ag-upd"],
        OWN = "#ag-setup-card,#ag-danger,#ag-upd,#ag-lang-card";
      function order(root) {
        var els = IDS.map(function (id) {
            return document.getElementById(id);
          }).filter(function (e) {
            return e && e.parentNode === root;
          }),
          moved = 0;
        for (var i = els.length - 1; i >= 0; i--) {
          var next = i === els.length - 1 ? null : els[i + 1];
          if (next === null) {
            if (root.lastElementChild !== els[i]) {
              root.appendChild(els[i]);
              moved++;
            }
          } else if (els[i].nextElementSibling !== next) {
            root.insertBefore(els[i], next);
            moved++;
          }
        }
        return moved;
      }
      var mine = function (n) {
        return n && n.nodeType === 1 && (n.matches(OWN) || !!n.closest(OWN));
      };
      // true when every change in this batch was made inside (or was the move of) one of these cards
      function own(ms) {
        for (var i = 0; i < ms.length; i++) {
          var m = ms[i],
            t = m.target.nodeType === 1 ? m.target : m.target.parentNode;
          if (mine(t)) continue;
          var all = Array.prototype.slice
            .call(m.addedNodes)
            .concat(Array.prototype.slice.call(m.removedNodes));
          if (
            all.length &&
            all.every(function (n) {
              return n.nodeType !== 1 ? false : n.matches(OWN);
            })
          )
            continue;
          return false;
        }
        return true;
      }
      return { order: order, own: own };
    })());
  var busyFix = 0;
  function place() {
    if (window.agSetupOpen) return; // the start setup is showing this card on one of its screens
    var root = settingsRoot();
    if (!root) return;
    var c = document.getElementById("ag-upd");
    if (!c) c = card();
    var v = c.querySelector("#ag-upd-v");
    if (v) {
      var nv = version();
      if (v.textContent !== nv) v.textContent = nv;
    } // only when it changed
    if (c.parentNode !== root) {
      busyFix++;
      root.appendChild(c);
    }
    AGB.order(root); // always the last thing in Settings
  }
  function go() {
    hookCommon();
    place();
    var t = 0;
    new MutationObserver(function (ms) {
      if (t || AGB.own(ms)) return;
      t = setTimeout(function () {
        t = 0;
        place();
      }, 200);
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", go);
  else go();
})();

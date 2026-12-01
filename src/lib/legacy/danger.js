/* aGolden Danger zone: a dark red card at the end of Settings (just above Updates), folded until you open it, with
   "Reset the app" and "Uninstall". Each button is pressed 3 times, then the app itself asks once more in a pop-up
   (Windows / Linux / Android's own), and only a Yes there does it. Same block in every aGolden app. */
(function () {
  var FR = /^fr/i.test(document.documentElement.lang || "");
  var T = FR
    ? {
        h: "Zone de danger",
        open: "Afficher",
        shut: "Masquer",
        why: "Pour remettre l'app à zéro ou la désinstaller sans autre programme. Chaque bouton s'appuie 3 fois, puis l'app demande encore une fois.",
        reset: "Réinitialiser l'app",
        resetW:
          "Remet tous les réglages comme au premier démarrage et efface ce que l'app garde (connexions, listes, historique). Vos fichiers enregistrés restent.",
        un: "Désinstaller",
        unW: "Ferme l'app et la supprime de cet appareil. Vos réglages restent au cas où vous la réinstallez. Vos fichiers enregistrés restent.",
        unAll: "Désinstaller et effacer ses réglages",
        unAllW:
          "Comme Désinstaller, et efface aussi son dossier de réglages. Vos fichiers enregistrés restent.",
        unA: "Désinstaller",
        unAW: "Android demande de confirmer, puis supprime l'app et ce qu'elle garde. Vos fichiers enregistrés (Documents ou le dossier choisi) restent.",
        more: function (n) {
          return n === 1
            ? "Appuyez encore 1 fois"
            : "Appuyez encore " + n + " fois";
        },
        fail: "Ça n'a pas marché : ",
      }
    : {
        h: "Danger zone",
        open: "Show",
        shut: "Hide",
        why: "Reset the app or uninstall it without anything else installed. Press a button 3 times, then the app asks once more.",
        reset: "Reset the app",
        resetW:
          "Every setting goes back to how it was on the first start, and what the app keeps (sign-ins, lists, history) is deleted. Files you saved stay.",
        un: "Uninstall",
        unW: "Closes the app and deletes it from this device. Its settings stay in case you install it again. Files you saved stay.",
        unAll: "Uninstall and delete its settings",
        unAllW:
          "Like Uninstall, and its settings folder is deleted too. Files you saved stay.",
        unA: "Uninstall",
        unAW: "Android asks you to confirm, then removes the app and what it keeps. Files you saved (Documents or the folder you picked) stay.",
        more: function (n) {
          return "Press " + n + " more time" + (n === 1 ? "" : "s");
        },
        fail: "That didn't work: ",
      };
  /* who does the work: the app's own (window.agDanger), the Android app (AGDanger), or the Windows / Linux app (trayOpt) */
  function bridge() {
    if (window.agDanger && window.agDanger.run) return window.agDanger;
    if (window.AGDanger && window.AGDanger.run)
      return {
        info: function () {
          try {
            return Promise.resolve(JSON.parse(window.AGDanger.info()));
          } catch (e) {
            return Promise.resolve(null);
          }
        },
        run: function (w) {
          try {
            return Promise.resolve(JSON.parse(window.AGDanger.run(w)));
          } catch (e) {
            return Promise.resolve({ ok: false, note: String(e) });
          }
        },
      };
    if (typeof window.trayOpt === "function")
      return {
        info: function () {
          return window.trayOpt({ __x: "danger", v: "info" });
        },
        run: function (w) {
          return window.trayOpt({ __x: "danger", v: w });
        },
      };
    return null;
  }
  function settingsRoot() {
    var u = document.getElementById("ag-upd");
    if (u && u.parentNode) return u.parentNode;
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
    return null;
  }
  var info = null;
  function card() {
    // not the app's own "card": its own look, the same in every app
    var c = document.createElement("div");
    c.className = "agd-card";
    c.id = "ag-danger";
    c.setAttribute("data-ag-nosetup", "");
    if (!document.getElementById("agd-css")) {
      var st = document.createElement("style");
      st.id = "agd-css";
      // one look in every app, whatever the app's own card and button rules are: every box property is set here, and
      // nothing moves on hover / press / focus (no transform, transition or shadow from the app gets in)
      var R =
        "transform:none!important;translate:none!important;scale:none!important;rotate:none!important;transition:none!important;animation:none!important;filter:none!important;box-shadow:none!important;";
      st.textContent =
        "#ag-danger{display:block!important;box-sizing:border-box!important;width:auto!important;margin:14px 0!important;padding:0!important;border:1px solid rgba(200,40,40,.6)!important;border-radius:10px!important;background:rgba(150,20,20,.14)!important;font-size:14px!important;line-height:1.4!important;overflow:hidden!important;" +
        R +
        "}" +
        "#ag-danger,#ag-danger *,#ag-danger *:hover,#ag-danger *:active,#ag-danger *:focus,#ag-danger:hover,#ag-danger:active,#ag-danger:focus-within{" +
        R +
        "}" +
        "#ag-danger .agd-head,#ag-danger .agd-head:hover,#ag-danger .agd-head:active,#ag-danger .agd-head:focus{display:flex!important;align-items:center!important;gap:10px!important;box-sizing:border-box!important;width:100%!important;min-height:46px!important;height:auto!important;" +
        "margin:0!important;padding:12px 16px!important;background:transparent!important;border:0!important;border-radius:0!important;outline:none!important;color:#e05252!important;font:700 15px/1.3 system-ui,-apple-system,'Segoe UI',sans-serif!important;letter-spacing:.02em!important;text-align:left!important;cursor:pointer!important;opacity:1!important;" +
        R +
        "}" +
        "#ag-danger .agd-head:hover{background:rgba(200,40,40,.10)!important}" +
        "#ag-danger .agd-head *{pointer-events:none!important;margin:0!important;padding:0!important;background:none!important;border:0!important;color:inherit!important}" +
        "#ag-danger .agd-head .agd-t{flex:1 1 auto!important;font-size:15px!important}#ag-danger .agd-head .agd-s{font-weight:500!important;font-size:13px!important;opacity:.85!important;white-space:nowrap!important}" +
        "#ag-danger .agd-head:focus-visible{outline:2px solid #e05252!important;outline-offset:-3px!important}" +
        "#ag-danger .agd-body{padding:0 16px 14px!important;margin:0!important}#ag-danger .agd-why{font-size:13px!important;opacity:.85;margin:0 0 10px!important}" +
        "#ag-danger .agd-row{display:flex!important;align-items:center!important;gap:12px!important;flex-wrap:wrap!important;padding:8px 0!important;margin:0!important;border-top:1px solid rgba(200,40,40,.25)!important}" +
        "#ag-danger .agd-row .agd-w{flex:1 1 220px!important;font-size:13px!important;opacity:.85}" +
        "#ag-danger .agd-b{background:#8b1a1a!important;color:#fff!important;border:1px solid #b02a2a!important;border-radius:6px!important;padding:8px 14px!important;font:600 14px/1.3 system-ui,-apple-system,'Segoe UI',sans-serif!important;cursor:pointer!important;min-width:270px!important;min-height:0!important;width:auto!important;margin:0!important}" +
        "#ag-danger .agd-b:hover{background:#a32020!important}#ag-danger .agd-b:disabled{opacity:.5!important;cursor:default!important}" +
        "#ag-danger .agd-b.agd-armed{background:#c62828!important}#ag-danger .agd-m{font-size:13px!important;min-height:1em;margin-top:6px!important;color:#e05252!important}" +
        "@media (max-width:520px){#ag-danger .agd-b{min-width:0!important;width:100%!important}}";
      document.head.appendChild(st);
    }
    c.innerHTML =
      '<button type="button" class="agd-head" aria-expanded="false"><span aria-hidden="true">⚠</span><span class="agd-t">' +
      T.h +
      '</span><span class="agd-s">' +
      T.open +
      ' ▸</span></button><div class="agd-body" hidden></div>';
    var head = c.querySelector(".agd-head"),
      body = c.querySelector(".agd-body");
    head.onclick = function () {
      var open = body.hidden;
      body.hidden = !open;
      head.setAttribute("aria-expanded", open ? "true" : "false");
      head.querySelector(".agd-s").textContent = open
        ? T.shut + " ▾"
        : T.open + " ▸";
      if (open) fill(body);
    };
    return c;
  }
  function fill(body) {
    var B = bridge();
    body.innerHTML =
      '<p class="agd-why">' +
      T.why +
      '</p><div class="agd-list"></div><div class="agd-m"></div>';
    var list = body.querySelector(".agd-list"),
      m = body.querySelector(".agd-m");
    var p = info ? Promise.resolve(info) : B.info();
    p.then(
      function (r) {
        info = r || { can: {} };
        var can = info.can || {};
        var rows = [];
        if (can.reset) rows.push(["reset", T.reset, T.resetW]);
        if (can.uninstall)
          rows.push([
            "uninstall",
            info.android ? T.unA : T.un,
            info.android ? T.unAW : T.unW,
          ]);
        if (can.uninstallAll) rows.push(["uninstallAll", T.unAll, T.unAllW]);
        rows.forEach(function (x) {
          var row = document.createElement("div");
          row.className = "agd-row";
          row.innerHTML =
            '<div class="agd-w"></div><button type="button" class="agd-b"></button>';
          row.querySelector(".agd-w").textContent = x[2];
          var b = row.querySelector(".agd-b");
          b.textContent = x[1];
          var left = 3,
            timer = 0;
          var calm = function () {
            left = 3;
            b.textContent = x[1];
            b.classList.remove("agd-armed");
          };
          b.onclick = function () {
            clearTimeout(timer);
            left--;
            if (left > 0) {
              b.textContent = T.more(left);
              b.classList.add("agd-armed");
              timer = setTimeout(calm, 5000);
              return;
            }
            calm();
            b.disabled = true;
            m.textContent = "";
            Promise.resolve(B.run(x[0])).then(
              function (r) {
                // the app asks in its own pop-up; nothing happens on a No
                b.disabled = false;
                if (r && r.ok === false && !r.cancelled && r.note)
                  m.textContent = r.note;
              },
              function (e) {
                b.disabled = false;
                m.textContent = T.fail + ((e && e.message) || e);
              },
            );
          };
          list.appendChild(row);
        });
      },
      function () {},
    );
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
  function place() {
    if (window.agSetupOpen || !bridge()) return;
    var root = settingsRoot();
    if (!root) return;
    var c = document.getElementById("ag-danger") || card();
    if (c.parentNode !== root) root.appendChild(c); // the same element always: open or folded stays as it is
    AGB.order(root); // right above Updates (Updates stays last)
  }
  function go() {
    place();
    var t = 0;
    new MutationObserver(function (ms) {
      if (t || AGB.own(ms)) return;
      t = setTimeout(function () {
        t = 0;
        place();
      }, 250);
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", go);
  else go();
})();

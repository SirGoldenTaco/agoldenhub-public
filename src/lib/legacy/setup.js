/* aGolden start setup: the first time the app opens on a device, a step-by-step walk through every group of settings
   (the app's own Settings cards, live), with Back / Next / Skip the start setup; Settings → Start setup runs it again.
   Same block in every aGolden app. */
(function () {
  var KEY = "ag-setup-done";
  var FR = /^fr/i.test(document.documentElement.lang || "");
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
  var T = FR
    ? {
        h: "Configuration de départ",
        run: "Refaire la configuration de départ",
        runWhy: "Passe en revue tous les réglages, un groupe à la fois.",
        skip: "Passer la configuration",
        back: "Retour",
        next: "Suivant",
        done: "Terminer",
        welcome: "Bienvenue dans ",
        upd: "Si vous venez de mettre l'app à jour, vos réglages sont gardés tels quels : ces écrans les montrent comme ils sont maintenant.",
        hello:
          "Quelques écrans passent en revue tous les réglages, un groupe à la fois. Changez ce que vous voulez, ou laissez tout comme c'est : rien ne change si vous ne le changez pas.",
        again:
          "Vous pourrez refaire cette configuration en tout temps : Réglages → Configuration de départ.",
        step: "Étape ",
        of: " sur ",
        end: "Tout est prêt",
        endWhy:
          "Vos choix sont enregistrés. Tout se change plus tard dans Réglages.",
        start: "Commencer",
      }
    : {
        h: "Start setup",
        run: "Run the start setup again",
        runWhy: "Goes through every setting again, one group at a time.",
        skip: "Skip the start setup",
        back: "Back",
        next: "Next",
        done: "Done",
        welcome: "Welcome to ",
        upd: "If you just updated from an older version, your settings are kept as they are: these screens show them as they are now.",
        hello:
          "A few screens go through every setting, one group at a time. Change what you want, or leave everything as it is: nothing changes unless you change it.",
        again: "You can run this again any time: Settings → Start setup.",
        step: "Step ",
        of: " of ",
        end: "All set",
        endWhy:
          "Your choices are saved. Everything can be changed later in Settings.",
        start: "Start",
      };
  var done = function () {
    try {
      return localStorage.getItem(KEY) === "1";
    } catch (e) {
      return true;
    }
  };
  var setDone = function () {
    try {
      localStorage.setItem(KEY, "1");
    } catch (e) {}
  };
  /* The first open (and the one after an update): the app's own screen never shows before the start setup. Its content
stays hidden (the page's background only) from the first paint (the small ag-setup-early part in <head>) until the
setup is on screen, or for at most a few seconds if the setup can't open yet (e.g. Settings needs a sign-in first). */
  var veil = function (on) {
    document.documentElement.classList.toggle("agsu-wait", !!on);
  };
  if (!document.getElementById("ag-setup-early-css")) {
    var vs = document.createElement("style");
    vs.id = "ag-setup-early-css";
    vs.textContent =
      "html.agsu-wait body>*:not(#ag-setup-o){visibility:hidden!important}";
    document.head.appendChild(vs);
  }
  if (!done() && !/[?&]editor=/.test(location.search)) {
    veil(true);
    setTimeout(function () {
      veil(false);
    }, 4000);
  } else veil(false);
  /* where Settings is (the same search as the Updates card) */
  function settingsRoot() {
    var s = document.getElementById("textsize-slot"),
      e = document.querySelector("[data-ag-settings]");
    if (e) return e; // an app that says where its Settings is
    if (s && s.closest) {
      e = s.closest(
        "[id^=pane-],[id^=tab-],[id^=page-],[id^=view-],[id$=Settings],[id$=settings]",
      );
      if (e && e !== document.body) return e;
    }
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
    }
    return null;
  }
  /* the groups of settings, in the order Settings shows them: each card is one group (its title: its own heading, or the
heading just before it); rows that aren't in cards are grouped under the heading above them. Only what has something
to set and is shown on this device. */
  var isHead = function (e) {
    return (
      /^(H1|H2|H3|H4)$/.test(e.tagName) ||
      /(^|\s)(sec|set-h|sync-head|sh)(\s|$)/.test(e.className || "")
    );
  };
  var hasCtl = function (e) {
    return !!(
      (e.matches && e.matches("input,select,textarea,button")) ||
      e.querySelector("input,select,textarea,button,[role=switch],.agts")
    );
  };
  var shown = function (e) {
    return !e.hidden && getComputedStyle(e).display !== "none";
  };
  var words = function (e) {
    return e ? e.textContent.replace(/\s+/g, " ").trim() : "";
  };
  function groups(root) {
    var out = [],
      loose = null,
      head = null;
    function flush() {
      if (loose && loose.nodes.some(hasCtl)) out.push(loose);
      loose = null;
    }
    (function walk(box) {
      for (var i = 0; i < box.children.length; i++) {
        var c = box.children[i];
        if (
          c.id === "ag-setup-card" ||
          c.hasAttribute("data-ag-nosetup") ||
          c.tagName === "SCRIPT" ||
          c.tagName === "STYLE" ||
          !shown(c)
        )
          continue;
        if (c.id === "signin" || /(^|\s)signin(\s|$)/.test(c.className || ""))
          continue;
        var isCard =
          /(^|\s)card(\s|$)/.test(c.className || "") ||
          c.tagName === "SECTION" ||
          c.tagName === "FIELDSET";
        if (
          !isHead(c) &&
          /^(DIV|SECTION)$/.test(c.tagName) &&
          c.querySelector(":scope > .card")
        ) {
          flush();
          walk(c);
          continue;
        } // a box that holds cards (the Updates card inside another one: its own screen)
        if (isCard) {
          flush();
          if (hasCtl(c)) {
            var own = c.querySelector(".sec,h2,h3,b,strong");
            out.push({
              title:
                words(own) && words(own).length < 60 ? words(own) : words(head),
              nodes: [c],
            });
          }
          head = null;
          continue;
        }
        if (isHead(c) && !hasCtl(c)) {
          flush();
          head = c;
          loose = { title: words(c), nodes: [] };
          continue;
        }
        if (!loose) loose = { title: words(head), nodes: [] };
        loose.nodes.push(c);
      }
    })(root);
    flush();
    // Updates is always the last screen (as it's the last thing in Settings)
    var up = out.filter(function (g) {
      return g.nodes.some(function (n) {
        return (
          n.id === "ag-upd" || (n.querySelector && n.querySelector("#ag-upd"))
        );
      });
    });
    out = out
      .filter(function (g) {
        return up.indexOf(g) < 0;
      })
      .concat(up);
    // rows with no heading of their own: named after what they hold
    out.forEach(function (g, i) {
      if (g.title && g.title.length < 60) return;
      var all = g.nodes.map(words).join(" ");
      g.title =
        g.nodes.some(function (n) {
          return (
            n.querySelector("#textsize-slot,.agts,#ag-theme") ||
            n.id === "ag-theme"
          );
        }) && g.nodes.length <= 3
          ? /\b(language|langue)\b/i.test(all)
            ? FR
              ? "Langue et affichage"
              : "Language and display"
            : FR
              ? "Affichage"
              : "Display"
          : FR
            ? "Général"
            : "General";
    });
    return out;
  }
  var css =
    "#ag-setup-o{position:fixed;inset:0;z-index:2147483000;background:var(--bg,#14161a);color:var(--text,#eceef2);display:flex;flex-direction:column;overflow:hidden}" +
    "#ag-setup-o .agsu-top{padding:14px 16px 8px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;border-bottom:1px solid var(--line,#2c3038)}" +
    "#ag-setup-o .agsu-top b{color:var(--gold,#e3b341);font-size:13px;letter-spacing:.06em;text-transform:uppercase}#ag-setup-o .agsu-top .agsu-st{flex:1;opacity:.7;font-size:13px}" +
    "#ag-setup-o .agsu-dots{display:flex;gap:5px}#ag-setup-o .agsu-dots i{width:8px;height:8px;border-radius:50%;background:var(--line,#2c3038)}#ag-setup-o .agsu-dots i.on{background:var(--gold,#e3b341)}" +
    "#ag-setup-o .agsu-body{flex:1;overflow:auto;padding:16px;max-width:900px;width:100%;margin:0 auto;box-sizing:border-box}" +
    "#ag-setup-o .agsu-body h2{margin:4px 0 10px;font-size:22px}#ag-setup-o .agsu-body p{opacity:.85;line-height:1.5;margin:0 0 10px}" +
    "#ag-setup-o .agsu-foot{display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:10px 16px calc(10px + env(safe-area-inset-bottom));border-top:1px solid var(--line,#2c3038);max-width:900px;width:100%;margin:0 auto;box-sizing:border-box}" +
    "#ag-setup-o .agsu-foot .agsu-sp{flex:1}" +
    // the footer's buttons look the same in every app and every theme (not each app's own button rules): Next / Start /
    // Done gold, Back outlined, "Skip the start setup" a plain link on the left; nothing moves or changes size on hover
    // every state (normal, hover, press, focus) of each footer button is set here in full, with the same weight, so no
    // app rule and no rule of this block can change a size, a padding or a font on hover: only a small colour change
    "#ag-setup-o .agsu-foot button,#ag-setup-o .agsu-foot button:hover,#ag-setup-o .agsu-foot button:active,#ag-setup-o .agsu-foot button:focus,#ag-setup-o .agsu-foot button:focus-visible{box-sizing:border-box!important;margin:0!important;width:auto!important;height:auto!important;min-height:40px!important;max-width:none!important;border-radius:8px!important;font:600 14px/1.2 system-ui,-apple-system,'Segoe UI',sans-serif!important;letter-spacing:0!important;text-transform:none!important;text-decoration:none!important;cursor:pointer!important;" +
    "transform:none!important;translate:none!important;scale:none!important;transition:background-color .15s,color .15s,border-color .15s!important;box-shadow:none!important;filter:none!important;opacity:1!important;outline:none!important;flex:0 0 auto!important;white-space:nowrap!important}" +
    "#ag-setup-o .agsu-foot .agsu-next,#ag-setup-o .agsu-foot .agsu-next:hover,#ag-setup-o .agsu-foot .agsu-next:active,#ag-setup-o .agsu-foot .agsu-next:focus,#ag-setup-o .agsu-foot .agsu-next:focus-visible{min-width:120px!important;padding:9px 20px!important;background:#e2b13c!important;color:#1a1406!important;border:1px solid #e2b13c!important}" +
    "#ag-setup-o .agsu-foot .agsu-next:hover,#ag-setup-o .agsu-foot .agsu-next:active{background:#ebbd4f!important;border-color:#ebbd4f!important}" +
    "#ag-setup-o .agsu-foot .agsu-back,#ag-setup-o .agsu-foot .agsu-back:hover,#ag-setup-o .agsu-foot .agsu-back:active,#ag-setup-o .agsu-foot .agsu-back:focus,#ag-setup-o .agsu-foot .agsu-back:focus-visible{min-width:96px!important;padding:9px 20px!important;background:transparent!important;color:var(--text,#e8e8e8)!important;border:1px solid var(--line,#3a3f48)!important}" +
    "#ag-setup-o .agsu-foot .agsu-back:hover,#ag-setup-o .agsu-foot .agsu-back:active{border-color:#e2b13c!important}" +
    "#ag-setup-o .agsu-foot .agsu-skip,#ag-setup-o .agsu-foot .agsu-skip:hover,#ag-setup-o .agsu-foot .agsu-skip:active,#ag-setup-o .agsu-foot .agsu-skip:focus,#ag-setup-o .agsu-foot .agsu-skip:focus-visible{min-width:0!important;padding:9px 4px!important;background:transparent!important;border:1px solid transparent!important;color:var(--dim,#9aa1ad)!important;text-decoration:underline!important;font-weight:500!important}" +
    "#ag-setup-o .agsu-foot .agsu-skip:hover,#ag-setup-o .agsu-foot .agsu-skip:active{color:var(--text,#e8e8e8)!important}" +
    "#ag-setup-o .agsu-foot button:focus-visible{outline:2px solid #e2b13c!important;outline-offset:2px!important}" +
    "#ag-setup-o .agsu-foot{flex-wrap:nowrap!important}#ag-setup-o .agsu-foot .agsu-sp{flex:1 1 auto!important;min-width:8px}" +
    "@media (max-width:440px){#ag-setup-o .agsu-foot{flex-wrap:wrap!important}}" +
    "#ag-setup-o .agsu-body>h2{display:block!important;margin:4px 0 10px!important;padding:0!important;border:0!important;background:none!important;color:var(--text,#eceef2)!important;font:700 22px/1.3 system-ui,-apple-system,'Segoe UI',sans-serif!important;letter-spacing:0!important;text-transform:none!important;text-align:left!important}" +
    "#ag-setup-o .agsu-body>p{font:14px/1.5 system-ui,-apple-system,'Segoe UI',sans-serif!important;letter-spacing:0!important;text-transform:none!important;color:var(--text,#eceef2)!important;opacity:.85!important;margin:0 0 10px!important}" +
    "#ag-setup-o .agsu-top b{color:#e2b13c!important;font:700 13px/1.3 system-ui,-apple-system,'Segoe UI',sans-serif!important;letter-spacing:.06em!important;text-transform:uppercase!important}" +
    "#ag-setup-o .agsu-top .agsu-st{font:13px/1.3 system-ui,-apple-system,'Segoe UI',sans-serif!important;letter-spacing:0!important;text-transform:none!important}";
  var open = null;
  function start(manual) {
    if (open) return true;
    var root = settingsRoot();
    if (!root) return false;
    var mine = document.getElementById("ag-setup-card");
    if (mine) mine.remove(); // not one of the screens (it comes back after)
    var list = groups(root);
    if (!list.length) return false;
    if (!document.getElementById("ag-setup-css")) {
      var st = document.createElement("style");
      st.id = "ag-setup-css";
      st.textContent = css;
      document.head.appendChild(st);
    }
    // each card moves into the setup while it's on screen, and goes back to its place after (a marker keeps its spot)
    var marks = list.map(function (g) {
      return g.nodes.map(function (c) {
        var m = document.createComment("ag-setup");
        c.parentNode.insertBefore(m, c);
        return m;
      });
    });
    var rootWasHidden = root.hidden;
    var o = document.createElement("div");
    o.id = "ag-setup-o";
    o.setAttribute("role", "dialog");
    o.setAttribute("aria-label", T.h);
    o.innerHTML =
      '<div class="agsu-top"><b></b><span class="agsu-st"></span><span class="agsu-dots"></span></div><div class="agsu-body"></div>' +
      '<div class="agsu-foot"><button type="button" class="agsu-skip"></button><span class="agsu-sp"></span><button type="button" class="ghost agsu-back"></button><button type="button" class="agsu-next"></button></div>';
    document.body.appendChild(o);
    document.documentElement.style.overflow = "hidden";
    veil(false);
    // a first "Language" screen in apps that have more than one language (before the welcome)
    var I = window.agI18n,
      L = I && I.many ? 1 : 0;
    if (L) setLangAsked();
    var body = o.querySelector(".agsu-body"),
      n = list.length + 2 + L,
      at = 0;
    o.querySelector(".agsu-top b").textContent = T.h;
    o.querySelector(".agsu-skip").textContent = T.skip;
    for (var k = 0; k < n; k++)
      o.querySelector(".agsu-dots").appendChild(document.createElement("i"));
    var hid = []; // a card's own heading, while the screen shows the same words as its title
    function putBack() {
      hid.forEach(function (h) {
        h.style.display = "";
      });
      hid = [];
      list.forEach(function (g, i) {
        g.nodes.forEach(function (c, k) {
          var m = marks[i][k];
          if (m.parentNode) m.parentNode.insertBefore(c, m);
        });
      });
    }
    function show(i) {
      at = i;
      putBack();
      body.textContent = "";
      body.scrollTop = 0;
      var dots = o.querySelectorAll(".agsu-dots i");
      for (var d = 0; d < dots.length; d++)
        dots[d].className = d === i ? "on" : "";
      o.querySelector(".agsu-st").textContent = T.step + (i + 1) + T.of + n;
      var back = o.querySelector(".agsu-back"),
        next = o.querySelector(".agsu-next");
      back.textContent = T.back;
      back.hidden = i === 0;
      next.textContent = i === L ? T.start : i === n - 1 ? T.done : T.next;
      o.querySelector(".agsu-skip").hidden = i === n - 1;
      if (L && i === 0) {
        var lh = document.createElement("h2");
        lh.textContent = "Language";
        body.appendChild(lh);
        var lc = document.createElement("div");
        lc.className = "card";
        body.appendChild(lc);
        langPicker(lc);
      } else if (i === L) {
        var h = document.createElement("h2");
        h.textContent = T.welcome + APP;
        var p = document.createElement("p");
        p.textContent = T.hello;
        var pu = document.createElement("p");
        pu.textContent = T.upd;
        var p2 = document.createElement("p");
        p2.textContent = T.again;
        body.append(h, p, pu, p2);
      } else if (i === n - 1) {
        var h2 = document.createElement("h2");
        h2.textContent = T.end;
        var q = document.createElement("p");
        q.textContent = T.endWhy;
        var q2 = document.createElement("p");
        q2.textContent = T.again;
        body.append(h2, q, q2);
      } else {
        var g = list[i - 1 - L],
          t = document.createElement("h2");
        t.textContent = g.title;
        body.appendChild(t);
        var wrap = document.createElement("div");
        wrap.className =
          g.nodes.length === 1 && /(^|\s)card(\s|$)/.test(g.nodes[0].className)
            ? ""
            : "card";
        body.appendChild(wrap);
        g.nodes.forEach(function (c) {
          wrap.appendChild(c);
        });
        var own =
          g.nodes[0].querySelector &&
          g.nodes[0].querySelector(".sec,h2,h3,b,strong");
        if (own && words(own) === g.title && !hasCtl(own)) {
          own.style.display = "none";
          hid.push(own);
        }
      }
      try {
        next.focus({ preventScroll: true });
      } catch (e) {}
    }
    function close() {
      putBack();
      marks.forEach(function (a) {
        a.forEach(function (m) {
          if (m.parentNode) m.parentNode.removeChild(m);
        });
      });
      root.hidden = rootWasHidden;
      o.remove();
      document.documentElement.style.overflow = "";
      open = null;
      window.agSetupOpen = false;
      setDone();
      window.agBack = prevBack;
      if (!manual && cameFrom) {
        var back = again(cameFrom);
        if (back) {
          try {
            back.click();
          } catch (e) {}
        }
      } // back to the screen the app opened on
      cameFrom = null;
      placeCard();
    }
    o.querySelector(".agsu-next").onclick = function () {
      if (at === n - 1) close();
      else show(at + 1);
    };
    o.querySelector(".agsu-back").onclick = function () {
      if (at > 0) show(at - 1);
    };
    o.querySelector(".agsu-skip").onclick = close;
    // Android's Back key: the previous screen (on the first one, it leaves the setup as it is)
    var prevBack = window.agBack;
    window.agBack = function () {
      if (at > 0) show(at - 1);
      else close();
      return true;
    };
    o.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        if (at > 0) show(at - 1);
      }
    });
    open = { close: close };
    window.agSetupOpen = true;
    // after picking another language the page opens again in it: the setup carries on at the welcome
    var back2 = 0;
    try {
      back2 = sessionStorage.getItem("ag-setup-lang") === "1" ? L : 0;
      sessionStorage.removeItem("ag-setup-lang");
    } catch (e) {}
    show(back2);
    return true;
  }
  window.agSetup = {
    start: function () {
      start(true);
    },
    done: done,
  };
  /* the language list (Start setup's first screen and Settings → Language): "Same as Windows" first, then each one */
  function langPicker(box) {
    var I = window.agI18n;
    if (!I) return;
    var sys = /Android/i.test(navigator.userAgent)
      ? "Same as the phone"
      : /Linux/i.test(navigator.platform || navigator.userAgent) &&
          !/Android/i.test(navigator.userAgent)
        ? "Same as the computer"
        : "Same as Windows";
    var list = [
      { code: "auto", name: sys + " (" + I.systemName() + ")" },
    ].concat(I.langs);
    // a search box above the languages: by its own name (Français), its English name (French) or its code (fr)
    var q = document.createElement("input");
    q.type = "search";
    q.className = "aglang-q";
    q.placeholder = "Search languages (Français, French, fr…)";
    q.setAttribute("aria-label", "Search languages");
    q.spellcheck = false;
    var none = document.createElement("div");
    none.className = "aglang-none";
    none.textContent = "No language matches.";
    none.hidden = true;
    var g = document.createElement("div");
    g.className = "aglang-grid";
    g.setAttribute("role", "radiogroup");
    g.setAttribute("aria-label", "Language");
    var fold = function (x) {
      return String(x || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
    };
    q.oninput = function () {
      var w = fold(q.value.trim()),
        n = 0;
      Array.prototype.forEach.call(g.children, function (b) {
        var hit = !w || b.getAttribute("data-find").indexOf(w) >= 0;
        b.hidden = !hit;
        if (hit) n++;
      });
      none.hidden = n > 0;
    };
    list.forEach(function (l) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "aglang" + ((I.chosen || "auto") === l.code ? " on" : "");
      b.setAttribute("role", "radio");
      b.setAttribute(
        "aria-checked",
        (I.chosen || "auto") === l.code ? "true" : "false",
      );
      b.textContent = l.name;
      if (l.code !== "auto") {
        b.setAttribute("lang", l.code);
        b.setAttribute("data-no-t", "");
      } else b.classList.add("aglang-auto"); // each language in its own language, never translated
      b.setAttribute(
        "data-find",
        fold(
          l.name +
            " " +
            (l.en || "") +
            " " +
            l.code +
            (l.code === "auto" ? " system auto windows" : ""),
        ),
      );
      b.onclick = function () {
        if (window.agSetupOpen) {
          try {
            sessionStorage.setItem("ag-setup-lang", "1");
          } catch (e) {}
        }
        I.set(l.code);
        Array.prototype.forEach.call(g.children, function (x) {
          x.classList.toggle("on", x === b);
          x.setAttribute("aria-checked", x === b ? "true" : "false");
        });
        try {
          sessionStorage.removeItem("ag-setup-lang");
        } catch (e) {}
      }; // same language: nothing to reload, stay here
      g.appendChild(b);
    });
    if (!document.getElementById("aglang-css")) {
      var st = document.createElement("style");
      st.id = "aglang-css";
      st.textContent =
        ".aglang-q{box-sizing:border-box;width:100%;margin:2px 0 8px!important;padding:8px 12px;border-radius:8px;font:inherit;background:var(--well,var(--card2,#14161a));color:var(--text,#e8e8e8);border:1px solid var(--line,#33373f)}" +
        ".aglang-none{opacity:.7;font-size:13px;margin:4px 0}.aglang[hidden]{display:none!important}" +
        ".aglang-menu{display:flex;align-items:center;gap:10px;width:100%;box-sizing:border-box;text-align:left;padding:10px 12px;border-radius:8px;font:inherit;cursor:pointer;margin:0!important;background:transparent;color:inherit;border:1px solid var(--line,#33373f)}" +
        ".aglang-menu .aglang-cur{flex:1;font-weight:600}.aglang-menu .aglang-arr{opacity:.7}.aglang-panel{margin-top:10px}" +
        ".aglang-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));grid-auto-rows:46px;gap:8px;margin:4px 0}.aglang-grid>.aglang{box-sizing:border-box!important;height:46px!important;min-height:0!important;display:flex!important;align-items:center!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important;line-height:1.2!important;font-weight:400!important}.aglang-grid>.aglang.on{font-weight:700!important}.aglang-grid>.aglang-auto{grid-column:1/-1}.aglang{text-align:left;padding:9px 12px;border-radius:8px;font:inherit;cursor:pointer;margin:0!important;background:transparent!important;color:inherit!important;border:1px solid rgba(127,127,127,.45)!important;box-shadow:none!important}.aglang:hover{border-color:#e3b341!important}.aglang.on{background:#e3b341!important;color:#1b1503!important;border-color:#e3b341!important;font-weight:700}";
      document.head.appendChild(st);
    }
    box.appendChild(q);
    box.appendChild(g);
    box.appendChild(none);
    return q;
  }
  window.agLangPicker = langPicker;
  /* Updated from a version without languages, with the setup already done: one screen to pick the language (once) */
  var LASKED = "ag-lang-asked";
  var langAsked = function () {
    try {
      return localStorage.getItem(LASKED) === "1";
    } catch (e) {
      return true;
    }
  };
  var setLangAsked = function () {
    try {
      localStorage.setItem(LASKED, "1");
    } catch (e) {}
  };
  function askLang() {
    if (
      !window.agI18n ||
      !window.agI18n.many ||
      langAsked() ||
      !done() ||
      open ||
      document.getElementById("ag-lang-o")
    )
      return;
    if (!document.getElementById("ag-setup-css")) {
      var st = document.createElement("style");
      st.id = "ag-setup-css";
      st.textContent = css;
      document.head.appendChild(st);
    }
    var o = document.createElement("div");
    o.id = "ag-setup-o";
    o.setAttribute("role", "dialog");
    o.setAttribute("aria-label", "Language");
    o.innerHTML =
      '<div class="agsu-top"><b></b></div><div class="agsu-body"></div><div class="agsu-foot"><span class="agsu-sp"></span><button type="button" class="agsu-next"></button></div>';
    o.querySelector(".agsu-top b").textContent = "Language";
    var body = o.querySelector(".agsu-body"),
      h = document.createElement("h2");
    h.textContent = "Choose your language";
    body.appendChild(h);
    var p = document.createElement("p");
    p.textContent =
      "This version can show itself in other languages. You can change it any time in Settings → Language.";
    body.appendChild(p);
    var c = document.createElement("div");
    c.className = "card";
    body.appendChild(c);
    setLangAsked(); // asked once: picking one reopens the page in it, and this screen doesn't come back
    langPicker(c);
    var next = o.querySelector(".agsu-next");
    next.textContent = "Continue";
    var shut = function () {
      o.remove();
      document.documentElement.style.overflow = "";
      window.agSetupOpen = false;
    };
    next.onclick = shut;
    o.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        e.preventDefault();
        shut();
      }
    });
    document.body.appendChild(o);
    document.documentElement.style.overflow = "hidden";
    window.agSetupOpen = true;
    try {
      next.focus({ preventScroll: true });
    } catch (e) {}
  }
  /* Settings → Language: its own card at the top of Settings (only in apps with more than one language) */
  function placeLang() {
    if (!window.agI18n || !window.agI18n.many || window.agSetupOpen) return;
    var root = settingsRoot();
    if (!root || document.getElementById("ag-lang-card")) return;
    var c = document.createElement("div");
    c.className = "card";
    c.id = "ag-lang-card";
    c.setAttribute("data-ag-nosetup", "");
    var h = document.createElement("div");
    h.className = "sec";
    h.textContent = "Language";
    h.style.marginTop = "0";
    c.appendChild(h);
    // a menu: the language in use (in its own language), and pressing it opens the search box and the list
    var I = window.agI18n,
      cur =
        I.chosen && I.chosen !== "auto"
          ? (
              I.langs.filter(function (l) {
                return l.code === I.chosen;
              })[0] || {}
            ).name
          : null;
    var m = document.createElement("button");
    m.type = "button";
    m.className = "aglang-menu";
    m.setAttribute("aria-expanded", "false");
    m.innerHTML =
      '<span class="aglang-cur"></span><span class="aglang-arr">▸</span>';
    var curEl = m.querySelector(".aglang-cur");
    if (cur) {
      curEl.textContent = cur;
      curEl.setAttribute("data-no-t", "");
      curEl.setAttribute("lang", I.chosen);
    } else
      curEl.textContent =
        (/Android/i.test(navigator.userAgent)
          ? "Same as the phone"
          : /Linux/i.test(navigator.platform || navigator.userAgent)
            ? "Same as the computer"
            : "Same as Windows") +
        " (" +
        I.systemName() +
        ")";
    var panel = document.createElement("div");
    panel.className = "aglang-panel";
    panel.hidden = true;
    var q = langPicker(panel);
    // open or folded: remembered on this device, and the card comes back the same way when the app opens
    var LOPEN = "ag-lang-open";
    var shut = function (closed, focus) {
      panel.hidden = closed;
      m.setAttribute("aria-expanded", closed ? "false" : "true");
      m.querySelector(".aglang-arr").textContent = closed ? "▸" : "▾";
      try {
        localStorage.setItem(LOPEN, closed ? "0" : "1");
      } catch (e) {}
      if (!closed && focus && q) {
        q.value = "";
        q.oninput();
        q.focus();
      }
    };
    m.onclick = function () {
      shut(!panel.hidden, true);
    };
    h.style.cursor = "pointer";
    h.onclick = function () {
      shut(!panel.hidden, true);
    }; // the card's title folds and unfolds it too
    var wasOpen = false;
    try {
      wasOpen = localStorage.getItem(LOPEN) === "1";
    } catch (e) {}
    c.appendChild(m);
    c.appendChild(panel);
    shut(!wasOpen, false);
    // next to the display settings (text size, theme) when the app has them, else just above the Danger zone / Updates
    var disp = root.querySelector("#textsize-slot,.agts,#ag-theme"),
      at = disp;
    while (at && at.parentNode !== root) at = at.parentNode;
    if (!at)
      at =
        document.getElementById("ag-danger") ||
        document.getElementById("ag-upd");
    if (at && at.parentNode === root) root.insertBefore(c, at);
    else root.appendChild(c);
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
  /* Settings: a "Start setup" card just above Updates (Check for updates and Force update stay the last thing) */
  var keep = null;
  function placeCard() {
    var root = settingsRoot();
    if (!root) return;
    if (window.agSetupOpen) return;
    var c = document.getElementById("ag-setup-card") || keep;
    if (!c) {
      c = document.createElement("div");
      c.className = "card";
      c.id = "ag-setup-card";
      c.innerHTML =
        '<div class="sec" style="margin-top:0"></div><div style="font-size:13px;opacity:.75;margin:0 0 8px"></div><button type="button" class="ghost small" style="margin:0"></button>';
      c.querySelector(".sec").textContent = T.h;
      c.children[1].textContent = T.runWhy;
      c.querySelector("button").textContent = T.run;
      c.querySelector("button").onclick = function () {
        start(true);
      };
      keep = c;
    }
    if (c.parentNode !== root) root.appendChild(c);
    AGB.order(root); // above the Danger zone and Updates
  }
  /* apps that only draw Settings when it's opened: its tab is opened for the setup, and the screen the app was on comes
back after (an app that needs signing in first: the setup waits until Settings is there) */
  var cameFrom = null,
    triedNav = false;
  function settingsNav() {
    var all = document.querySelectorAll(
      "[data-tab],[data-view],[data-page],nav button,nav a,#tabs>*,#nav>*,.tabs>*,[role=tab]",
    );
    for (var i = 0; i < all.length; i++) {
      var b = all[i],
        k =
          b.getAttribute("data-tab") ||
          b.getAttribute("data-view") ||
          b.getAttribute("data-page") ||
          "";
      var w = (
        b.getAttribute("aria-label") ||
        b.getAttribute("title") ||
        b.textContent ||
        ""
      )
        .replace(/\s+/g, " ")
        .trim();
      if (!b.offsetParent || b.closest("#ag-setup-o")) continue;
      if (
        /^(set|settings|setting|prefs|options)$/i.test(k) ||
        /^(⚙\uFE0F?\s*)?(settings|réglages|paramètres)$/i.test(w)
      )
        return b;
    }
    return null;
  }
  function activeNav(nav) {
    var box = nav.parentNode;
    if (!box) return null;
    return box.querySelector(
      ":scope > .on, :scope > .active, :scope > .sel, :scope > [aria-selected=true], :scope > [aria-current]",
    );
  }
  // the same tab button again (apps often draw their tabs anew when one is pressed)
  function again(b) {
    if (document.contains(b)) return b;
    var keys = ["data-tab", "data-view", "data-page", "id"];
    for (var i = 0; i < keys.length; i++) {
      var v = b.getAttribute(keys[i]);
      if (v) {
        var e = document.querySelector(
          "[" + keys[i] + '="' + v.replace(/"/g, '\\"') + '"]',
        );
        if (e) return e;
      }
    }
    return null;
  }
  function autoStart() {
    if (done() || open) return true;
    if (start(false)) return true;
    if (triedNav) return false;
    var nav = settingsNav();
    if (!nav) return false;
    triedNav = true;
    var was = activeNav(nav);
    if (was === nav) return false;
    cameFrom = was;
    try {
      nav.click();
    } catch (e) {}
    setTimeout(function () {
      if (!start(false)) {
        var back = cameFrom && again(cameFrom);
        if (back) back.click();
        cameFrom = null;
        veil(false);
      }
    }, 700);
    return true;
  }
  /* once per device: the first time the app opens, and once after updating from a version that didn't have it (nothing
here sets or resets a setting: the screens show the app's own controls with what's set now) */
  function go() {
    placeCard();
    placeLang();
    setTimeout(askLang, 600);
    var t = 0,
      waiting = false;
    var auto = !done() && !/[?&]editor=/.test(location.search); // an app's second window (an editor of its own): never there
    new MutationObserver(function (ms) {
      if (t || AGB.own(ms)) return;
      t = setTimeout(function () {
        t = 0;
        placeCard();
        placeLang();
        if (waiting && !done() && autoStart()) waiting = false;
      }, 250);
    }).observe(document.body, { childList: true, subtree: true });
    if (!auto) return;
    // as soon as the app has drawn its Settings (tried right away, then again for late rows); the screen stays hidden meanwhile
    var tries = 0;
    var attempt = function () {
      if (done() || open) return;
      if (autoStart()) return;
      if (++tries < 6) setTimeout(attempt, 250);
      else {
        waiting = true;
        veil(false);
      }
    };
    setTimeout(attempt, 400);
    setTimeout(
      function () {
        waiting = false;
      },
      10 * 60 * 1000,
    );
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", go);
  else go();
})();

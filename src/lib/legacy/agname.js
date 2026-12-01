/* aGolden name bar: the app's name, version and platform in the top-left corner of the window. Same block in every aGolden app. */
import nameBarIcon from "../../../static/brand/name-bar.png";
(function () {
  var NAME = "aGoldenHub" /* was the <script data-agname> attribute */,
    ICON = nameBarIcon,
    ver = "";
  var UA = navigator.userAgent,
    PLAT = /Android/i.test(UA)
      ? "Android"
      : /Electron|Neutralino/i.test(UA) || window.NL_OS
        ? "Windows"
        : "Web";
  function place(d) {
    // into the window's corner, whatever column the page itself is laid out in
    // the row is as wide as the window; the app's text size (page zoom) is undone here, or it runs off the right edge
    var z = 1,
      e;
    for (e = d.parentNode; e && e.nodeType === 1; e = e.parentNode)
      z *= parseFloat(getComputedStyle(e).zoom) || 1;
    d.style.width = Math.max(200, window.innerWidth / z - 20) + "px";
    d.style.marginLeft = "0";
    d.style.marginTop = "0";
    var r = d.getBoundingClientRect(),
      top = r.top + (window.scrollY || 0);
    // how far one pixel of margin moves it on screen: not 1 when the text size isn't 100% (the row then slid off to the left)
    d.style.marginLeft = "-100px";
    var k = (r.left - d.getBoundingClientRect().left) / 100;
    if (!(k > 0.2 && k < 5)) k = 1;
    d.style.marginLeft = (10 - r.left) / k + "px";
    d.style.marginTop = (8 - top) / k + "px";
  }
  /* the same top row in every app: name and version on the left; Settings and Check for updates on the right.
The app's own copies are moved here, and what's left of the box they sat in (an empty card, a repeat of the
name) is hidden. */
  /* "Check for updates" says what it's doing, in every app: "Checking for updates…", then "✓ Up to date" (or "Couldn't
check") for a couple of seconds, then it fades back. It reads the app's own answer (its update line or pop-up);
when an update is available the app's own button takes over. Apps whose update code does this itself are left alone. */
  function updFeedback(b) {
    if (b.getAttribute("data-agfb")) return;
    b.setAttribute("data-agfb", "1");
    b.addEventListener(
      "click",
      function () {
        if (typeof window.updBtnFlash === "function") return;
        var label = (b.getAttribute("data-agen") || b.textContent)
          .replace(/\s+/g, " ")
          .trim();
        if (
          !/^check for updates$|^(rechercher|vérifier) les mises à jour$/i.test(
            label,
          )
        )
          return;
        var fr = /^(rechercher|vérifier)/i.test(label),
          busyTxt = fr ? "Recherche en cours…" : "Checking for updates…",
          done = false;
        setTimeout(function () {
          if (b.textContent.trim() === label) b.textContent = busyTxt;
        }, 0);
        var where =
          "[id*=upd],[id*=Upd],[id*=toast],[class*=toast],[id*=msg],[id*=Msg],[id*=status],[id*=Status],#verbar,[class*=upd]";
        var mo = new MutationObserver(function (ms) {
          if (done) return;
          var txt = "";
          if (
            /^(update to v|mettre à jour vers)/i.test(
              b.textContent.replace(/\s+/g, " ").trim(),
            )
          )
            return finish("avail"); // the app renamed this button: an update was found
          for (var i = 0; i < ms.length; i++) {
            var n = ms[i].target,
              e = n.nodeType === 1 ? n : n.parentNode;
            if (!e || b.contains(e) || !e.closest || !e.closest(where))
              continue;
            txt += " " + (n.nodeType === 3 ? n.textContent : e.textContent);
          }
          var res =
            /couldn'?t|failed|error|offline|no connection|impossible|échec/i.test(
              txt,
            )
              ? "err"
              : /available|update to v|new version|disponible|is out\b|est sortie/i.test(
                    txt,
                  )
                ? "avail"
                : /latest|up to date|no update|à jour|dernière/i.test(txt)
                  ? "ok"
                  : "";
          if (res) finish(res);
        });
        function finish(res) {
          done = true;
          mo.disconnect();
          if (res === "avail") {
            if (b.textContent.trim() === busyTxt) b.textContent = label;
            // "Install right away when I press Check for updates" (the Updates card's switch): this check was started by you
            if (
              window.agUpdNow &&
              window.agUpdNow() &&
              window.agUpdInstall &&
              !window.agOwnUpdateAll
            )
              window.agUpdInstall(); // an app with its own "Update all" (aGoldenHub) installs everything itself, itself last
            return;
          }
          b.textContent =
            res === "ok"
              ? fr
                ? "✓ À jour"
                : "✓ Up to date"
              : fr
                ? "Vérification impossible"
                : "Couldn't check";
          b.style.transition = "opacity .35s";
          setTimeout(function () {
            b.style.opacity = "0";
            setTimeout(function () {
              b.textContent = label;
              b.style.opacity = "";
            }, 350);
          }, 2500);
        }
        mo.observe(document.body, {
          subtree: true,
          childList: true,
          characterData: true,
        });
        setTimeout(function () {
          if (!done) {
            done = true;
            mo.disconnect();
            if (b.textContent.trim() === busyTxt) b.textContent = label;
          }
        }, 30000);
      },
      true,
    );
  }
  function topRow(d) {
    var right = d.querySelector(".agr");
    if (!right) return;
    var L = document.querySelectorAll("button"),
      i,
      b,
      t,
      moved = false;
    for (i = 0; i < L.length; i++) {
      b = L[i];
      if (d.contains(b) || b.getAttribute("data-agtop")) continue;
      t = (b.getAttribute("data-agen") || b.textContent)
        .replace(/\s+/g, " ")
        .trim();
      var isUpd =
          /^check for updates$/i.test(t) ||
          /^(rechercher|vérifier) les mises à jour$/i.test(t),
        isSet = /^⚙\s*(settings|paramètres|réglages)$/i.test(t);
      if (!isUpd && !isSet) continue;
      if (b.closest("#editor,#vEdit,dialog,.modal,[role=dialog],#ag-upd"))
        continue; // (the Updates card in Settings keeps its own buttons)
      var from = b.parentNode;
      b.setAttribute("data-agtop", "1");
      b.style.cssText +=
        ";margin:0;font:600 13px/1.2 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;padding:7px 12px;border-radius:9px;background:transparent;color:inherit;border:1px solid rgba(128,128,128,.45);cursor:pointer;width:auto;min-width:0;box-shadow:none";
      // a page that redraws makes a new button: the old copy up here goes
      var old = right.querySelectorAll(
        "button[data-agkind=" + (isUpd ? "u" : "s") + "]",
      );
      for (var o = 0; o < old.length; o++)
        if (!document.body.contains(old[o]) || old[o] !== b) old[o].remove();
      b.setAttribute("data-agkind", isUpd ? "u" : "s");
      if (isSet) right.insertBefore(b, right.firstChild);
      else right.appendChild(b);
      if (isUpd) updFeedback(b);
      if (isUpd) {
        // its status line goes with it
        var st =
          document.getElementById("updMsg") ||
          document.getElementById("updStatus") ||
          (from &&
            from.querySelector &&
            from.querySelector("span[id]:not(#verbar)"));
        if (st && !d.contains(st) && !st.querySelector("button,input")) {
          st.style.cssText +=
            ";font:600 12px/1.3 system-ui,sans-serif;opacity:.75;color:inherit;max-width:42vw";
          right.insertBefore(st, b);
        }
      }
      if (from) leftovers.push(from);
      moved = true;
    }
    fold();
    if (moved) tone(d);
    return moved;
  }
  var leftovers = [];
  /* A control the app means to show: nothing between it and the box hides it (what this bar folded away doesn't count). */
  function off(e) {
    return (
      !e.hasAttribute("data-aghid") &&
      (e.hidden || getComputedStyle(e).display === "none")
    );
  }
  function wants(box) {
    var C = box.querySelectorAll(
        "button,input:not([type=hidden]),select,textarea,img,svg,canvas,video,a[href]",
      ),
      c,
      e,
      ok;
    for (c = 0; c < C.length; c++) {
      ok = true;
      for (e = C[c]; e && e !== box; e = e.parentNode)
        if (off(e)) {
          ok = false;
          break;
        }
      if (ok) return true;
    }
    return false;
  }
  function shownText(box) {
    // the words the box would show, leaving out what is hidden inside it
    var w = document.createTreeWalker(box, NodeFilter.SHOW_TEXT),
      n,
      e,
      out = "",
      ok;
    while ((n = w.nextNode())) {
      ok = true;
      for (e = n.parentNode; e && e !== box; e = e.parentNode)
        if (off(e) || e.hasAttribute("data-agver")) {
          ok = false;
          break;
        }
      if (ok) out += " " + n.textContent;
    }
    return out.replace(/\s+/g, " ").trim();
  }
  /* The boxes the moved buttons left: folded away while nothing in them is left to see (an empty card, a repeat of the
name and version), and brought back as soon as the app shows something in them again (an Update button, a message). */
  function fold() {
    for (var q = 0; q < leftovers.length; q++) {
      for (
        var k = 0, e = leftovers[q];
        e && e !== document.body && k < 3;
        k++, e = e.parentNode
      ) {
        var mine = e.hasAttribute("data-aghid");
        if (!mine && off(e)) break; // the app hid it itself
        var txt = shownText(e),
          empty =
            !wants(e) &&
            (!txt ||
              new RegExp(
                "^" + NAME + "( web| \\d[\\d.]*| \\?)?( ·.*)?$",
                "i",
              ).test(txt) ||
              /^version \?/i.test(txt));
        if (empty) {
          if (!mine) {
            e.setAttribute("data-aghid", e.style.display || "");
            e.style.display = "none";
          }
        } else {
          if (mine) {
            e.style.display = e.getAttribute("data-aghid");
            e.removeAttribute("data-aghid");
          }
          break;
        }
      }
    }
  }
  function scan(d) {
    var L = document.querySelectorAll("h1"),
      i,
      e,
      m,
      t;
    for (i = 0; i < L.length; i++) {
      e = L[i]; // the page's own copy of the name, when it is nothing but the name
      var ctl = "button,input,select,a,label",
        k,
        c;
      if (e.textContent.replace(/\s+/g, "") === NAME && !e.querySelector(ctl)) {
        e.style.display = "none";
        continue;
      }
      for (k = 0; k < e.children.length; k++) {
        c = e.children[k]; // a title row that also holds buttons: only the name goes
        if (c.textContent.replace(/\s+/g, "") === NAME && !c.matches(ctl)) {
          c.style.display = "none";
          e.style.justifyContent = "flex-end";
        }
      }
    }
    // the version, from wherever the app already shows it; that copy is then taken away so it isn't shown twice
    var re = new RegExp(
        "^" + NAME + "\\s+v?(\\d+(?:\\.\\d+)+)\\s*(?:·\\s*)?(.*)$",
      ),
      rest,
      par;
    L = document.querySelectorAll("span,small,div,p,b,footer");
    for (i = 0; i < L.length; i++) {
      e = L[i];
      if (e.children.length || d.contains(e)) continue;
      t = e.textContent.trim();
      if (!t || t.length > 160) continue;
      m = re.exec(t);
      rest = m ? m[2] : "";
      if (!m && /^(foot|verTop|ver|version)$/.test(e.id)) {
        m = /^v(?:ersion)?\s*(\d+(?:\.\d+)+)$/i.exec(t);
        rest = "";
      }
      if (!m) continue;
      ver = m[1].replace(/\.0$/, "");
      if (rest) {
        e.textContent = rest.charAt(0).toUpperCase() + rest.slice(1);
        if (e.style.display === "none") {
          e.style.display = "";
          if (e.parentNode && e.parentNode.style)
            e.parentNode.style.display = "";
        }
      } else {
        e.style.display = "none";
        e.setAttribute("data-agver", "1");
        par = e.parentNode;
        if (
          par &&
          par !== document.body &&
          par.children.length === 1 &&
          !par.textContent.replace(e.textContent, "").trim()
        ) {
          par.style.display = "none";
          par.setAttribute("data-agverp", "1");
        }
      }
    }
    var V = document.querySelectorAll("[data-agver]");
    for (i = 0; i < V.length; i++) {
      e = V[i];
      t = e.textContent.trim();
      if (!t || re.test(t) || /^v(?:ersion)?\s*\d+(?:\.\d+)+$/i.test(t))
        continue;
      e.style.display = "";
      e.removeAttribute("data-agver");
      par = e.parentNode;
      if (par && par.hasAttribute && par.hasAttribute("data-agverp")) {
        par.style.display = "";
        par.removeAttribute("data-agverp");
      }
    }
    if (ver) {
      d.querySelector(".agv").textContent = "v" + ver;
      d.querySelector(".agv").style.display = "";
    }
  }
  /* Light or dark: from the colour actually behind the bar (the page's, or the window's when the page has none), checked
again whenever the theme changes. On a light page the text is dark and the gold darker, so every part stays readable
(the name, the version, the system's name, and the buttons moved up here, which take the bar's colour). */
  function bgSum() {
    var els = [document.body, document.documentElement];
    for (var i = 0; i < els.length; i++) {
      if (!els[i]) continue;
      var c = getComputedStyle(els[i]).backgroundColor,
        v = c.replace(/[^\d.,]/g, "").split(",");
      if (
        v.length >= 3 &&
        !(v.length === 4 && +v[3] === 0) &&
        c !== "transparent"
      )
        return +v[0] + +v[1] + +v[2];
    }
    // no colour of its own: the window's (color-scheme dark paints it dark), else the system's
    var cs = getComputedStyle(document.documentElement).colorScheme || "";
    if (/dark/.test(cs) && !/light/.test(cs)) return 0;
    if (/light/.test(cs) && !/dark/.test(cs)) return 700;
    return window.matchMedia &&
      matchMedia("(prefers-color-scheme: light)").matches
      ? 700
      : 0;
  }
  function tone(d) {
    var light = bgSum() > 450,
      gold = light ? "#8a5a00" : "#e3b341";
    d.style.color = light ? "#17120b" : "#f3ecdc";
    var g = d.querySelector(".agg"),
      v = d.querySelector(".agv");
    if (g) g.style.color = gold;
    if (v) {
      v.style.color = gold;
      v.style.borderColor = light
        ? "rgba(138,90,0,.5)"
        : "rgba(227,179,65,.45)";
    }
    var B = d.querySelectorAll(".agr button");
    for (var i = 0; i < B.length; i++) {
      B[i].style.color = "inherit";
      B[i].style.borderColor = light
        ? "rgba(0,0,0,.28)"
        : "rgba(128,128,128,.45)";
    }
  }
  function bar() {
    if (!document.body || document.getElementById("agname")) return;
    var d = document.createElement("div");
    d.id = "agname";
    d.style.cssText =
      "display:flex;align-items:center;flex-wrap:wrap;gap:8px;box-sizing:border-box;padding-right:10px;padding:0 0 10px;font:800 18px/1.2 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;letter-spacing:.1px;color:#f3ecdc;position:relative;z-index:2";
    var m = /^(a)(Golden)(.*)$/.exec(NAME) || ["", NAME, "", ""];
    d.innerHTML =
      '<img alt="" width="24" height="24" style="border-radius:6px;display:block"><span>' +
      m[1] +
      '<span class="agg" style="color:#e3b341">' +
      m[2] +
      "</span>" +
      m[3] +
      "</span>" +
      '<span class="agv" style="display:none;font-size:12px;font-weight:700;color:#e3b341;border:1px solid rgba(227,179,65,.45);border-radius:999px;padding:2px 8px"></span>' +
      '<span style="font-size:12px;font-weight:600;color:inherit;opacity:.7">' +
      PLAT +
      "</span>" +
      '<span class="agr" style="margin-left:auto;display:flex;align-items:center;gap:8px;flex-wrap:wrap"></span>';
    d.firstChild.src = ICON;
    tone(d);
    document.body.insertBefore(d, document.body.firstChild);
    place(d);
    scan(d);
    topRow(d);
    window.addEventListener("resize", function () {
      place(d);
    });
    new MutationObserver(function () {
      place(d);
      tone(d);
    }).observe(document.documentElement, {
      attributes: true,
      attributeFilter: [
        "style",
        "class",
        "data-theme",
        "data-agtheme",
        "data-mode",
      ],
    }); // text size or theme changed
    new MutationObserver(function () {
      tone(d);
    }).observe(document.body, {
      attributes: true,
      attributeFilter: [
        "style",
        "class",
        "data-theme",
        "data-agtheme",
        "data-mode",
      ],
    });
    try {
      matchMedia("(prefers-color-scheme: light)").addEventListener(
        "change",
        function () {
          tone(d);
        },
      );
    } catch (e) {}
    setTimeout(function () {
      tone(d);
    }, 300);
    setTimeout(function () {
      tone(d);
    }, 1500); // a theme applied a moment after the page opened
    var t = 0;
    new MutationObserver(function (ms) {
      if (t) return;
      for (var i = 0, any = false; i < ms.length && !any; i++)
        any =
          ms[i].type !== "attributes" ||
          !(
            d.contains(ms[i].target) ||
            ms[i].target.hasAttribute("data-aghid") ||
            ms[i].target.hasAttribute("data-agver") ||
            ms[i].target.hasAttribute("data-agverp")
          );
      if (!any) return;
      t = setTimeout(function () {
        t = 0;
        scan(d);
        topRow(d);
        if (document.body.firstChild !== d)
          document.body.insertBefore(d, document.body.firstChild);
        place(d);
      }, 150);
    }).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
      attributes: true,
      attributeFilter: ["hidden", "style", "class"],
    });
  }
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", bar);
  else bar();
})();

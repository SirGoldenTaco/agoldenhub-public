/* aGolden text size: Ctrl + / Ctrl - / Ctrl 0, Ctrl + mouse wheel, and the A− A+ buttons. Same block in every aGolden app. */
(function () {
  var KEY = "agolden-textsize",
    STEPS = [0.75, 0.85, 0.9, 1, 1.1, 1.25, 1.4, 1.6, 1.8],
    z = 1,
    toastT = 0;
  try {
    z = parseFloat(localStorage.getItem(KEY)) || 1;
  } catch (e) {}
  function idx() {
    var b = 0;
    for (var i = 0; i < STEPS.length; i++)
      if (Math.abs(STEPS[i] - z) < Math.abs(STEPS[b] - z)) b = i;
    return b;
  }
  function apply(say) {
    document.documentElement.style.zoom = z;
    try {
      localStorage.setItem(KEY, z);
    } catch (e) {}
    var v = document.querySelectorAll(".agts .v");
    for (var i = 0; i < v.length; i++)
      v[i].textContent = Math.round(z * 100) + "%";
    if (say && document.body) {
      var t = document.querySelector(".agts-toast");
      if (!t) {
        t = document.createElement("div");
        t.className = "agts-toast";
        document.body.appendChild(t);
      }
      t.textContent = "Text size " + Math.round(z * 100) + "%";
      t.style.opacity = 1;
      clearTimeout(toastT);
      toastT = setTimeout(function () {
        t.style.opacity = 0;
      }, 1200);
    }
  }
  function step(d) {
    z = d === 0 ? 1 : STEPS[Math.max(0, Math.min(STEPS.length - 1, idx() + d))];
    apply(true);
  }
  window.agTextSize = {
    bigger: function () {
      step(1);
    },
    smaller: function () {
      step(-1);
    },
    reset: function () {
      step(0);
    },
    key: function (k) {
      if (k === "+" || k === "=") step(1);
      else if (k === "-" || k === "_") step(-1);
      else if (k === "0") step(0);
    },
  };
  document.addEventListener(
    "keydown",
    function (e) {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      var k = e.key,
        c = e.code;
      if (k === "+" || k === "=" || c === "NumpadAdd") {
        e.preventDefault();
        step(1);
      } else if (k === "-" || k === "_" || c === "NumpadSubtract") {
        e.preventDefault();
        step(-1);
      } else if (k === "0" || c === "Numpad0") {
        e.preventDefault();
        step(0);
      }
    },
    true,
  );
  var wheelAt = 0;
  window.addEventListener(
    "wheel",
    function (e) {
      if (!e.ctrlKey) return;
      e.preventDefault();
      var now = Date.now();
      if (now - wheelAt < 90) return;
      wheelAt = now;
      step(e.deltaY < 0 ? 1 : -1);
    },
    { passive: false, capture: true },
  );
  function bar() {
    if (document.querySelector(".agts")) return;
    var d = document.createElement("div");
    d.className = "agts";
    d.innerHTML =
      '<span>Text size</span><button type="button" aria-label="Smaller text">A−</button><span class="v"></span><button type="button" aria-label="Bigger text">A+</button>';
    var b = d.querySelectorAll("button");
    b[0].onclick = function () {
      step(-1);
    };
    b[1].onclick = function () {
      step(1);
    };
    d.querySelector(".v").onclick = function () {
      step(0);
    };
    d.querySelector(".v").title = "Back to 100%";
    var slot =
      document.getElementById("textsize-slot") ||
      document.getElementById("settings") ||
      document.body;
    slot.appendChild(d);
    apply(false);
    /* agClearBottom: a bar fixed to the bottom of the window (the tabs on a phone) must never sit over the last things on
 the page, this row included: the page gets room below it as tall as that bar, at every window size. */
    var clearT = 0;
    function clearBottom() {
      clearT = 0;
      var H = window.innerHeight,
        W = window.innerWidth,
        need = 0,
        L = document.querySelectorAll(
          "body > *, nav, footer, [class*=nav], [class*=tabbar], [class*=bottom]",
        ),
        i,
        e,
        r,
        cs;
      for (i = 0; i < L.length; i++) {
        e = L[i];
        if (d.contains(e) || e.contains(d)) continue;
        cs = getComputedStyle(e);
        if (cs.position !== "fixed" && cs.position !== "sticky") continue;
        if (cs.display === "none" || cs.visibility === "hidden") continue;
        r = e.getBoundingClientRect();
        if (
          r.height < 20 ||
          r.height > H / 2 ||
          r.width < W / 2 ||
          r.bottom < H - 4 ||
          r.top < H / 2
        )
          continue;
        need = Math.max(need, r.height);
      }
      var z = 1,
        x;
      for (x = d.parentNode; x && x.nodeType === 1; x = x.parentNode)
        z *= parseFloat(getComputedStyle(x).zoom) || 1;
      var want = need ? Math.ceil(need / z + 12) + "px" : "";
      if (d.style.marginBottom !== want) d.style.marginBottom = want;
    }
    var later = function () {
      if (!clearT) clearT = setTimeout(clearBottom, 120);
    };
    clearBottom();
    window.addEventListener("resize", later);
    setTimeout(clearBottom, 1500);
    new MutationObserver(later).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style", "class"],
    });
  }
  apply(false);
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", bar);
  else bar();
})();

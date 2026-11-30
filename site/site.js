// Sito del design system Emergiva: cambio tema, valori dei campioni, pulsanti di copia.
(function () {
  "use strict";

  var root = document.documentElement;
  var KEY = "emergiva-theme";
  var media = window.matchMedia("(prefers-color-scheme: dark)");

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) {}
  }

  function current() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    var dark = theme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(dark));
    });
    document.querySelectorAll("[data-theme-label]").forEach(function (el) {
      el.textContent = dark ? "Tema chiaro" : "Tema scuro";
    });
    paintHex();
  }

  // ---------- Valori dei campioni ----------
  function toHex(n) {
    var h = Math.round(Math.max(0, Math.min(255, n))).toString(16).toUpperCase();
    return h.length === 1 ? "0" + h : h;
  }

  // Accetta rgb()/rgba() e color(srgb r g b / a), che è come Chrome restituisce color-mix().
  function format(value) {
    var m = value.match(/^rgba?\(([^)]+)\)$/);
    var r, g, b, a = 1;
    if (m) {
      var p = m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);
      r = p[0]; g = p[1]; b = p[2]; if (p.length > 3) a = p[3];
    } else {
      m = value.match(/^color\(srgb\s+([^)]+)\)$/);
      if (!m) return "";
      var q = m[1].split(/[\s/]+/).filter(Boolean).map(parseFloat);
      r = q[0] * 255; g = q[1] * 255; b = q[2] * 255; if (q.length > 3) a = q[3];
    }
    if (a === 0) return "";
    var hex = "#" + toHex(r) + toHex(g) + toHex(b);
    return a < 1 ? hex + " al " + Math.round(a * 100) + "%" : hex;
  }

  function paintHex() {
    document.querySelectorAll(".swatch").forEach(function (sw) {
      var chip = sw.querySelector(".swatch-chip");
      var out = sw.querySelector("[data-hex]");
      if (!chip || !out) return;
      var style = getComputedStyle(chip);
      var text = format(style.backgroundColor);
      if (!text && style.backgroundImage && style.backgroundImage !== "none") text = "gradiente";
      out.textContent = text;
    });
  }

  // ---------- Pulsanti di copia ----------
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }

  function addCopyButtons() {
    document.querySelectorAll(".code").forEach(function (block) {
      var code = block.querySelector("pre code");
      if (!code) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.textContent = "Copia";
      btn.setAttribute("aria-label", "Copia il codice");
      btn.addEventListener("click", function () {
        copyText(code.textContent).then(function () {
          btn.textContent = "Copiato";
          btn.setAttribute("data-state", "done");
        }, function () {
          btn.textContent = "Non riuscito";
        }).then(function () {
          setTimeout(function () {
            btn.textContent = "Copia";
            btn.removeAttribute("data-state");
          }, 2000);
        });
      });
      block.appendChild(btn);
    });
  }

  // ---------- Avvio ----------
  document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = current() === "dark" ? "light" : "dark";
      save(next);
      apply(next);
    });
  });

  // Se la persona non ha scelto, il tema segue il sistema anche quando cambia.
  var onSystemChange = function (e) {
    if (!saved()) apply(e.matches ? "dark" : "light");
  };
  if (media.addEventListener) media.addEventListener("change", onSystemChange);
  else if (media.addListener) media.addListener(onSystemChange);

  addCopyButtons();
  apply(current());
})();

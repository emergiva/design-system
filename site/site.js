// Sito del design system Emergiva: cambio tema, valori dei campioni, copia dei valori e del codice.
(function () {
  "use strict";

  var root = document.documentElement;
  var KEY = "emergiva-theme";
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  var still = window.matchMedia("(prefers-reduced-motion: reduce)");
  var announcer = document.querySelector("[data-announce]");

  function announce(text) {
    if (!announcer) return;
    announcer.textContent = "";
    setTimeout(function () { announcer.textContent = text; }, 30);
  }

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
    document.querySelectorAll("[data-theme-name]").forEach(function (el) {
      el.textContent = dark ? "scuro" : "chiaro";
    });
    paintHex();
  }

  // Il nuovo tema si apre come un cerchio dal pulsante premuto, dove il browser lo sa fare.
  function switchTo(theme, from) {
    if (!document.startViewTransition || still.matches || !from) {
      apply(theme);
      return;
    }
    var r = from.getBoundingClientRect();
    var x = r.left + r.width / 2;
    var y = r.top + r.height / 2;
    var far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.style.setProperty("--vt-x", x + "px");
    root.style.setProperty("--vt-y", y + "px");
    root.style.setProperty("--vt-r", far + "px");
    document.startViewTransition(function () { apply(theme); });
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

  function valueOf(sw) {
    var chip = sw.querySelector(".swatch-chip");
    if (!chip) return "";
    var style = getComputedStyle(chip);
    var text = format(style.backgroundColor);
    if (!text && style.backgroundImage && style.backgroundImage !== "none") text = "gradiente";
    return text;
  }

  function paintHex() {
    document.querySelectorAll(".swatch").forEach(function (sw) {
      var out = sw.querySelector("[data-hex]");
      if (!out) return;
      var btn = sw.querySelector(".swatch-btn");
      if (btn && btn.hasAttribute("data-copied")) return;
      out.textContent = valueOf(sw);
    });
  }

  // ---------- Copia ----------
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

  // Ogni campione diventa un pulsante: un clic copia il valore esadecimale (o il nome del token,
  // per i gradienti) e lo conferma al posto del valore per un momento.
  function makeSwatchButtons() {
    document.querySelectorAll(".swatch").forEach(function (sw) {
      if (sw.querySelector(".swatch-btn")) return;
      var name = sw.querySelector("code");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "swatch-btn";
      while (sw.firstChild) btn.appendChild(sw.firstChild);
      sw.appendChild(btn);
      var token = name ? name.textContent.trim() : "";
      btn.setAttribute("aria-label", "Copia il valore di " + token);
      btn.addEventListener("click", function () {
        var value = valueOf(sw);
        var text = !value || value === "gradiente" || value.indexOf(" al ") > -1 ? "var(" + token + ")" : value;
        var out = sw.querySelector("[data-hex]");
        copyText(text).then(function () {
          btn.setAttribute("data-copied", "");
          if (out) out.textContent = "Copiato";
          announce("Copiato " + text);
        }, function () {
          if (out) out.textContent = "Non riuscito";
        }).then(function () {
          setTimeout(function () {
            btn.removeAttribute("data-copied");
            if (out) out.textContent = valueOf(sw);
          }, 1600);
        });
      });
    });
  }

  var ICON_COPY = '<svg class="copy-btn__idle" viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/></svg>';
  var ICON_DONE = '<svg class="copy-btn__done" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>';

  function addCopyButtons() {
    document.querySelectorAll(".code").forEach(function (block) {
      var code = block.querySelector("pre code");
      if (!code || block.querySelector(".copy-btn")) return;
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "copy-btn";
      btn.innerHTML = ICON_COPY + ICON_DONE + '<span data-copy-label>Copia</span>';
      btn.setAttribute("aria-label", "Copia il codice");
      var label = btn.querySelector("[data-copy-label]");
      btn.addEventListener("click", function () {
        copyText(code.textContent).then(function () {
          label.textContent = "Copiato";
          btn.setAttribute("data-state", "done");
          announce("Codice copiato");
        }, function () {
          label.textContent = "Non riuscito";
        }).then(function () {
          setTimeout(function () {
            label.textContent = "Copia";
            btn.removeAttribute("data-state");
          }, 1800);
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
      switchTo(next, btn);
    });
  });

  // Se la persona non ha scelto, il tema segue il sistema anche quando cambia.
  var onSystemChange = function (e) {
    if (!saved()) apply(e.matches ? "dark" : "light");
  };
  if (media.addEventListener) media.addEventListener("change", onSystemChange);
  else if (media.addListener) media.addListener(onSystemChange);

  makeSwatchButtons();
  addCopyButtons();
  apply(current());
})();

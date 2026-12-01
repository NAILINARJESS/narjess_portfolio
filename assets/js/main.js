(function () {
  "use strict";
  var root = document.documentElement;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(s)); };

  /* ---------- Barre du navigateur mobile : suit la couleur de fond du thème ---------- */
  var tc = $("#tc");
  function syncBar() {
    if (!tc) return;
    var c = getComputedStyle(root).getPropertyValue("--bg").trim();
    if (c) tc.setAttribute("content", c);
  }
  try {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", syncBar);
  } catch (e) {}

  /* ---------- Thème clair / sombre ---------- */
  $("#theme").addEventListener("click", function () {
    var cur = root.getAttribute("data-theme");
    var dark = cur === "dark" || (!cur && window.matchMedia("(prefers-color-scheme: dark)").matches);
    var next = dark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    syncBar();
  });
  syncBar();

  /* ---------- Langue FR / EN ----------
     data-en       : texte anglais (remplace le contenu de l'élément)
     data-en-alt   : alt anglais d'une image
     data-en-aria  : aria-label anglais
     data-href-en  : lien anglais (ex. CV)                                   */
  var els = $$("[data-en]"), btn = $("#lang"), lang = "fr";
  var TITLES = { fr: document.title, en: "Narjess Naili – Data & AI Engineer" };

  function swapAttr(sel, enAttr, attr, frAttr, toEn) {
    $$(sel).forEach(function (e) {
      if (!e.hasAttribute(frAttr)) e.setAttribute(frAttr, e.getAttribute(attr) || "");
      e.setAttribute(attr, e.getAttribute(toEn ? enAttr : frAttr));
    });
  }

  function setLang(l) {
    if (l === lang) return;
    lang = l;
    var en = l === "en";
    els.forEach(function (e) {
      if (!e.hasAttribute("data-fr")) e.setAttribute("data-fr", e.innerHTML);
      e.innerHTML = e.getAttribute(en ? "data-en" : "data-fr");
    });
    swapAttr("[data-en-alt]", "data-en-alt", "alt", "data-fr-alt", en);
    swapAttr("[data-en-aria]", "data-en-aria", "aria-label", "data-fr-aria", en);
    swapAttr("[data-href-en]", "data-href-en", "href", "data-fr-href", en);
    root.lang = l;
    document.title = TITLES[l];
    btn.textContent = en ? "FR" : "EN";
    btn.setAttribute("aria-label", en ? "Passer en français" : "Switch to English");
    try { localStorage.setItem("lang", l); } catch (e) {}
  }
  btn.addEventListener("click", function () { setLang(lang === "fr" ? "en" : "fr"); });

  /* ---------- Filtres de projets ---------- */
  var KNOWN = ["llm", "mlops", "vision", "nlp", "data"];
  var filters = $$(".filters button"), projects = $$(".proj");
  function setFilter(f) {
    filters.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-f") === f ? "true" : "false"); });
    projects.forEach(function (p) {
      p.hidden = !(f === "all" || p.getAttribute("data-topics").split(" ").indexOf(f) > -1);
    });
  }
  filters.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-f");
      setFilter(f);
      try { history.replaceState(null, "", f === "all" ? location.pathname + location.search : "#" + f); } catch (e) {}
    });
  });

  /* ---------- Liens : #llm, #vision-en, #en, #p-rag ... ---------- */
  function parseHash() {
    var h = location.hash.slice(1), l = null;
    if (h === "en" || h === "fr") { l = h; h = ""; }
    else if (/-(en|fr)$/.test(h)) { l = h.slice(-2); h = h.slice(0, -3); }
    return { lang: l, filter: h };
  }
  function applyHash() {
    var p = parseHash();
    if (p.lang) setLang(p.lang);
    if (KNOWN.indexOf(p.filter) > -1) {
      setFilter(p.filter);
      var s = document.getElementById("projets");
      if (s && s.scrollIntoView) s.scrollIntoView();
      return;
    }
    /* Lien direct vers un projet (ex. depuis le Parcours) : on réaffiche tout, puis on y va */
    var t = p.filter ? document.getElementById(p.filter) : null;
    if (t && t.classList.contains("proj")) {
      setFilter("all");
      t.scrollIntoView();
    }
  }

  /* ---------- Vidéos : boutons de chapitres ---------- */
  $$(".demo").forEach(function (fig) {
    var v = fig.querySelector("video");
    if (!v) return;
    function go(t) {
      function run() { v.currentTime = t; var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      if (v.readyState < 1) { v.addEventListener("loadedmetadata", run, { once: true }); v.load(); } else { run(); }
    }
    $$(".chap button", fig).forEach(function (b) {
      b.addEventListener("click", function () { go(parseFloat(b.getAttribute("data-seek"))); });
    });
  });

  /* ---------- Menu : rubrique visible soulignée ---------- */
  if ("IntersectionObserver" in window) {
    var links = {};
    $$("header.top nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) {
          if (k === e.target.id) links[k].setAttribute("aria-current", "location");
          else links[k].removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (k) { var el = document.getElementById(k); if (el) io.observe(el); });
  }

  /* ---------- Impression : déplier les détails ---------- */
  window.addEventListener("beforeprint", function () {
    $$("details.more").forEach(function (d) { d.open = true; });
  });

  /* ---------- Démarrage ---------- */
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  if (saved === "en") setLang("en");
  window.addEventListener("hashchange", applyHash);
  applyHash();
})();
// LegibleCity — comportamento do site (i18n, cartões, modal)
(function () {
  "use strict";

  var LANGS = ["pt", "en", "fr", "es", "nl", "de", "it", "sv"];
  var STORAGE_KEY = "lc_lang";

  function getLang() {
    var saved = null;
    try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) {}
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "pt").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) !== -1 ? nav : "pt";
  }

  function setLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    render(lang);
  }

  var TOUR_META = {
    cercavelha: { hero: "assets/img/cerca-velha-hero.jpg", gallery: ["assets/img/cerca-velha-2.jpg"] },
    saborosa:   { hero: "assets/img/saborosa-hero.jpg",   gallery: ["assets/img/saborosa-2.jpg"] },
    africana:   { hero: "assets/img/africana-hero.jpg",   gallery: ["assets/img/africana-2.jpg", "assets/img/africana-3.jpg", "assets/img/africana-4.jpg"] },
    imperio:    { hero: "assets/img/imperio-hero.jpg",    gallery: ["assets/img/imperio-2.jpg"] },
    judiarias:  { hero: "assets/img/judiarias-hero.jpg",  gallery: ["assets/img/judiarias-2.jpg"] },
  };

  function pathPrefix() {
    // tour pages live in /tours/, assets referenced as ../assets/...
    return document.body.getAttribute("data-root") === "tours" ? "../" : "";
  }

  function buildLangMenu(current) {
    var menu = document.getElementById("langMenu");
    if (!menu) return;
    menu.innerHTML = "";
    LANGS.forEach(function (code) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = I18N[code].meta.name;
      btn.setAttribute("aria-current", code === current ? "true" : "false");
      btn.addEventListener("click", function () {
        setLang(code);
        menu.classList.remove("open");
      });
      menu.appendChild(btn);
    });
    var currentLabel = document.getElementById("langCurrentLabel");
    if (currentLabel) currentLabel.textContent = I18N[current].meta.name;
  }

  function renderConditionsModal(t) {
    var titleEl = document.getElementById("condTitle");
    var bodyEl = document.getElementById("condBody");
    if (!titleEl || !bodyEl) return;
    titleEl.textContent = t.conditions.title;
    bodyEl.innerHTML = "";
    t.conditions.sections.forEach(function (sec) {
      var div = document.createElement("div");
      div.className = "cond-section";
      var h3 = document.createElement("h3");
      h3.textContent = sec.heading;
      var p = document.createElement("p");
      p.textContent = sec.body;
      div.appendChild(h3);
      div.appendChild(p);
      bodyEl.appendChild(div);
    });
  }

  function renderIndexCards(t, prefix) {
    var grid = document.getElementById("tourGrid");
    if (!grid) return;
    grid.innerHTML = "";
    TOUR_ORDER.forEach(function (key) {
      var tour = t.tours[key];
      var meta = TOUR_META[key];
      var a = document.createElement("a");
      a.href = prefix + "tours/" + key + ".html";
      a.className = "tour-card";

      var media = document.createElement("div");
      media.className = "tour-card-media";
      var img = document.createElement("img");
      img.src = prefix + meta.hero;
      img.alt = tour.title;
      img.loading = "lazy";
      var tag = document.createElement("span");
      tag.className = "period-tag";
      tag.textContent = tour.period;
      media.appendChild(img);
      media.appendChild(tag);

      var body = document.createElement("div");
      body.className = "tour-card-body";
      var h3 = document.createElement("h3");
      h3.textContent = tour.title;
      var p = document.createElement("p");
      p.textContent = tour.teaser;
      var cta = document.createElement("span");
      cta.className = "tour-card-cta";
      cta.innerHTML = t.common.viewTour + ' <span class="arrow">&rarr;</span>';

      body.appendChild(h3);
      body.appendChild(p);
      body.appendChild(cta);

      a.appendChild(media);
      a.appendChild(body);
      grid.appendChild(a);
    });
  }

  function renderTourPage(t, prefix, tourKey) {
    var tour = t.tours[tourKey];
    var meta = TOUR_META[tourKey];
    if (!tour) return;

    document.title = tour.title + " — " + t.nav.brand;

    var heroEl = document.getElementById("tourHero");
    if (heroEl) heroEl.style.backgroundImage = "url('" + prefix + meta.hero + "')";

    setText("tourTitle", tour.title);
    setText("tourPeriodTag", tour.period);
    setText("backLinkText", t.common.back);

    var introEl = document.getElementById("tourIntro");
    if (introEl) {
      introEl.innerHTML = "";
      tour.intro.forEach(function (para) {
        var p = document.createElement("p");
        p.textContent = para;
        introEl.appendChild(p);
      });
    }

    var descEl = document.getElementById("tourDescription");
    if (descEl) descEl.textContent = tour.description;

    var galleryEl = document.getElementById("tourGallery");
    if (galleryEl) {
      galleryEl.innerHTML = "";
      meta.gallery.forEach(function (src) {
        var img = document.createElement("img");
        img.src = prefix + src;
        img.alt = tour.title;
        img.loading = "lazy";
        galleryEl.appendChild(img);
      });
    }

    setText("lblMeetingPoint", t.common.meetingPoint);
    setText("valMeetingPoint", tour.meetingPoint);
    setText("lblDuration", t.common.duration);
    setText("lblResponsible", t.common.responsible);
    setText("valResponsible", "Cristina Leal");
    setText("guideBio", t.common.bio + " " + t.common.certificate);
    setText("conditionsBtnLabel", t.common.conditionsBtn);
    setText("quoteText", "\u201C" + t.common.quote + "\u201D");
    setText("quoteAuthor", "— " + t.common.quoteAuthor);
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function applyGenericStrings(t) {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var path = el.getAttribute("data-i18n").split(".");
      var val = t;
      for (var i = 0; i < path.length; i++) {
        if (val == null) break;
        val = val[path[i]];
      }
      if (typeof val === "string") el.textContent = val;
    });
  }

  function render(lang) {
    var t = I18N[lang];
    if (!t) { lang = "pt"; t = I18N.pt; }
    document.documentElement.lang = lang;
    var prefix = pathPrefix();

    applyGenericStrings(t);
    buildLangMenu(lang);
    renderConditionsModal(t);

    var page = document.body.getAttribute("data-page");
    if (page === "index") renderIndexCards(t, prefix);
    if (page === "tour") renderTourPage(t, prefix, document.body.getAttribute("data-tour"));
  }

  function initModal() {
    var overlay = document.getElementById("condOverlay");
    if (!overlay) return;
    document.querySelectorAll("[data-open-conditions]").forEach(function (btn) {
      btn.addEventListener("click", function () { overlay.classList.add("open"); });
    });
    overlay.querySelectorAll("[data-close-conditions]").forEach(function (btn) {
      btn.addEventListener("click", function () { overlay.classList.remove("open"); });
    });
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) overlay.classList.remove("open");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") overlay.classList.remove("open");
    });
  }

  function initLangSwitch() {
    var current = document.getElementById("langCurrent");
    var menu = document.getElementById("langMenu");
    if (!current || !menu) return;
    current.addEventListener("click", function (e) {
      e.stopPropagation();
      menu.classList.toggle("open");
    });
    document.addEventListener("click", function () { menu.classList.remove("open"); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initModal();
    initLangSwitch();
    render(getLang());
  });
})();

/* ============================================================
   KINETIC — SHARED UI
   Theme, navigation, overlays, cursor, magnetic buttons, reveals,
   services, horizontal work rail, pricing, testimonials and FAQ.
   Page-specific logic lives in work.js and quote.js.
   ============================================================ */
(function () {
  "use strict";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var esc = function (v) { return window.KS ? window.KS.esc(v) : String(v == null ? "" : v); };
  var money = function (v) { return window.KS ? window.KS.money(v) : "৳" + v; };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var root = document.documentElement;
  var fallback = "/assets/img/fallback.svg";

  /* ---------- scroll lock (shared with work.js) ---------- */
  var locks = 0;
  function lockScroll() {
    locks += 1;
    document.body.style.overflow = "hidden";
  }
  function unlockScroll() {
    locks = Math.max(0, locks - 1);
    if (locks === 0) document.body.style.overflow = "";
  }

  /* ---------- theme ---------- */
  function storedTheme() {
    try {
      var value = localStorage.getItem(CONFIG.storageKeys.theme);
      return value === "dark" || value === "light" ? value : null;
    } catch (err) { return null; }
  }
  function paintTheme(theme) {
    var dark = theme === "dark";
    root.classList.toggle("dark", dark);
    $$("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
      btn.setAttribute("title", dark ? "Switch to light theme" : "Switch to dark theme");
    });
    $$('meta[name="theme-color"]').forEach(function (meta) {
      meta.setAttribute("content", dark ? "#0B0B0B" : "#F2F0EA");
    });
  }
  function setTheme(theme, save) {
    paintTheme(theme);
    if (save) {
      try { localStorage.setItem(CONFIG.storageKeys.theme, theme); } catch (err) {}
    }
    root.classList.add("theme-anim");
    window.setTimeout(function () { root.classList.remove("theme-anim"); }, 320);
    document.dispatchEvent(new CustomEvent("themechange", { detail: { theme: theme } }));
  }
  function initTheme() {
    paintTheme(root.classList.contains("dark") ? "dark" : "light");
    var saved = storedTheme();
    if (!saved) {
      var mq = window.matchMedia("(prefers-color-scheme: dark)");
      var onChange = function (e) {
        if (!storedTheme()) paintTheme(e.matches ? "dark" : "light");
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-theme-toggle]");
      if (!btn) return;
      e.preventDefault();
      setTheme(root.classList.contains("dark") ? "light" : "dark", true);
    });
    window.addEventListener("storage", function (e) {
      if (e.key === CONFIG.storageKeys.theme && e.newValue) paintTheme(e.newValue);
    });
  }

  /* ---------- toast ---------- */
  var toastTimer;
  function toast(message) {
    var el = document.getElementById("toast");
    if (!el) {
      el = document.createElement("div");
      el.id = "toast";
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.innerHTML =
      '<svg class="toast-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>' +
      '<span>' + esc(message) + "</span>";
    el.classList.add("show");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove("show"); }, 3400);
  }

  /* ---------- mobile menu ---------- */
  var lastMenuFocus = null;
  function menuEl() { return document.getElementById("menu-panel"); }
  function menuOpenBtn() { return document.getElementById("menu-open"); }
  function openMenu() {
    var panel = menuEl();
    if (!panel) return;
    lastMenuFocus = document.activeElement;
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    var trigger = menuOpenBtn();
    if (trigger) trigger.setAttribute("aria-expanded", "true");
    lockScroll();
    panel.getBoundingClientRect();
    window.setTimeout(function () {
      var close = document.getElementById("menu-close");
      if (close && panel.classList.contains("is-open")) close.focus({ preventScroll: true });
    }, 60);
  }
  function closeMenu(returnFocus) {
    var panel = menuEl();
    if (!panel || !panel.classList.contains("is-open")) return;
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    var trigger = menuOpenBtn();
    if (trigger) {
      trigger.setAttribute("aria-expanded", "false");
      if (returnFocus !== false) trigger.focus({ preventScroll: true });
    }
    unlockScroll();
    if (returnFocus === false && lastMenuFocus && lastMenuFocus.focus) {
      lastMenuFocus.focus({ preventScroll: true });
    }
  }
  function trapFocus(e, container) {
    if (e.key !== "Tab" || !container) return;
    var items = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', container).filter(function (el) {
      return el.offsetWidth > 0 || el.offsetHeight > 0 || el === document.activeElement;
    });
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault(); last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault(); first.focus();
    }
  }
  function initMenu() {
    var panel = menuEl();
    if (!panel) return;
    document.addEventListener("click", function (e) {
      if (e.target.closest("#menu-open")) { e.preventDefault(); openMenu(); return; }
      if (e.target.closest("#menu-close")) { e.preventDefault(); closeMenu(); return; }
      if (e.target.closest("#menu-panel a")) closeMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (!panel.classList.contains("is-open")) return;
      if (e.key === "Escape") { e.preventDefault(); closeMenu(); }
      trapFocus(e, panel);
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) closeMenu(false);
    });
  }

  /* ---------- shared chrome: toast, WhatsApp bubble, back-to-top ---------- */
  function initChrome() {
    if (!document.getElementById("toast")) {
      var t = document.createElement("div");
      t.id = "toast"; t.className = "toast";
      t.setAttribute("role", "status"); t.setAttribute("aria-live", "polite");
      document.body.appendChild(t);
    }

    if (!document.querySelector(".wa-bubble")) {
      var bubble = document.createElement("a");
      bubble.className = "wa-bubble";
      bubble.href = window.KS.waLink("Hi, I want to discuss a project");
      bubble.target = "_blank";
      bubble.rel = "noopener";
      bubble.setAttribute("aria-label", "Chat with " + CONFIG.agencyName + " on WhatsApp");
      bubble.innerHTML =
        '<span class="wa-tip">Let\'s talk about your project</span>' +
        '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.45 1.33 4.95L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.25c5.5 0 9.96-4.46 9.96-9.96S17.54 2 12.04 2Zm0 18.13c-1.5 0-2.97-.4-4.25-1.16l-.3-.18-3.09.81.83-3.01-.2-.31a8.14 8.14 0 0 1-1.25-4.32c0-4.5 3.66-8.16 8.16-8.16 4.5 0 8.16 3.66 8.16 8.16 0 4.5-3.66 8.17-8.16 8.17Zm4.47-6.11c-.24-.12-1.45-.71-1.67-.79-.22-.08-.39-.12-.55.12-.16.24-.63.79-.77.95-.14.16-.28.18-.52.06-.24-.12-1.03-.38-1.96-1.21-.72-.64-1.21-1.44-1.35-1.68-.14-.24-.02-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.55-1.33-.75-1.82-.2-.48-.4-.41-.55-.42-.14-.01-.3-.01-.46-.01-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2 0 1.18.86 2.32.98 2.48.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.16 1.51.1.46-.07 1.45-.59 1.65-1.17.2-.57.2-1.06.14-1.17-.06-.11-.22-.17-.46-.29Z"/></svg>';
      document.body.appendChild(bubble);

      var tipKey = CONFIG.storageKeys.bubbleTip;
      var seen = false;
      try { seen = localStorage.getItem(tipKey) === "1"; } catch (err) {}
      if (!seen && !reduced) {
        window.setTimeout(function () {
          var tip = bubble.querySelector(".wa-tip");
          if (!tip) return;
          tip.classList.add("is-on");
          try { localStorage.setItem(tipKey, "1"); } catch (err) {}
          window.setTimeout(function () { tip.classList.remove("is-on"); }, 6500);
        }, 4000);
      }
    }

    if (!document.querySelector(".to-top")) {
      var top = document.createElement("button");
      top.type = "button";
      top.className = "to-top";
      top.setAttribute("aria-label", "Back to top");
      top.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
      document.body.appendChild(top);
      top.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      });
    }

    $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- custom cursor + magnetic buttons ---------- */
  function initCursor() {
    if (!finePointer || reduced) return;
    root.classList.add("has-cursor");
    var dot = document.createElement("div");
    dot.className = "cursor-dot";
    var ring = document.createElement("div");
    ring.className = "cursor-ring";
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    var mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    var pos = { x: mouse.x, y: mouse.y };
    var visible = false;
    document.addEventListener("pointermove", function (e) {
      mouse.x = e.clientX; mouse.y = e.clientY;
      if (!visible) { visible = true; dot.style.opacity = "1"; ring.style.opacity = "1"; }
      dot.style.left = mouse.x + "px"; dot.style.top = mouse.y + "px";
      var hit = e.target.closest && e.target.closest("a, button, [data-cursor-grow], input, select, textarea, label");
      ring.classList.toggle("is-active", !!hit);
    }, { passive: true });
    document.addEventListener("pointerleave", function () {
      visible = false; dot.style.opacity = "0"; ring.style.opacity = "0";
    });
    (function loop() {
      pos.x += (mouse.x - pos.x) * 0.18;
      pos.y += (mouse.y - pos.y) * 0.18;
      ring.style.left = pos.x + "px";
      ring.style.top = pos.y + "px";
      window.requestAnimationFrame(loop);
    })();
  }

  function initMagnetic() {
    if (!finePointer || reduced) return;
    $$("[data-magnetic]").forEach(function (el) {
      if (el.dataset.magneticBound) return;
      el.dataset.magneticBound = "1";
      var frame = null;
      el.addEventListener("pointermove", function (e) {
        if (frame) return;
        frame = window.requestAnimationFrame(function () {
          frame = null;
          var r = el.getBoundingClientRect();
          var dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
          var dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
          dx = Math.max(-14, Math.min(14, dx));
          dy = Math.max(-10, Math.min(10, dy));
          el.style.setProperty("--mx", dx.toFixed(1) + "px");
          el.style.setProperty("--my", dy.toFixed(1) + "px");
        });
      });
      el.addEventListener("pointerleave", function () {
        el.style.setProperty("--mx", "0px");
        el.style.setProperty("--my", "0px");
      });
    });
  }

  /* ---------- reveal ---------- */
  var revealObserver = null;
  function observeReveals() {
    if (reduced || !("IntersectionObserver" in window)) {
      $$("[data-reveal]").forEach(function (el) { el.classList.add("is-in"); });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: "0px 0px -6% 0px", threshold: 0.08 });
    }
    $$("[data-reveal]").forEach(function (el) {
      if (!el.classList.contains("is-in") && !el.dataset.observed) {
        el.dataset.observed = "1";
        revealObserver.observe(el);
      }
    });
  }

  /* ---------- hero 3D ---------- */
  function initHero() {
    var scene = document.getElementById("hero-scene");
    var hero = $(".hero");
    if (!scene || !hero || !finePointer || reduced) return;
    var raf = null, next = null;
    hero.addEventListener("pointermove", function (e) {
      next = e;
      if (raf) return;
      raf = window.requestAnimationFrame(function () {
        raf = null;
        if (!next) return;
        var r = hero.getBoundingClientRect();
        var dx = (next.clientX - (r.left + r.width * 0.62)) / r.width;
        var dy = (next.clientY - (r.top + r.height * 0.45)) / r.height;
        scene.style.setProperty("--ry", (-14 + dx * 26).toFixed(2) + "deg");
        scene.style.setProperty("--rx", (-6 - dy * 18).toFixed(2) + "deg");
      });
    }, { passive: true });
    hero.addEventListener("pointerleave", function () {
      scene.style.setProperty("--ry", "-14deg");
      scene.style.setProperty("--rx", "-6deg");
    });
  }

  /* ---------- services ---------- */
  function initServices() {
    var list = document.getElementById("services-list");
    if (!list || !window.AGENCY) return;
    var services = AGENCY.services;

    list.innerHTML = services.map(function (s) {
      var price = money(s.startingPrice) + (s.unit === "month" ? " / mo" : "");
      return '<article class="service-row" data-service-row="' + s.id + '">' +
        '<button type="button" class="service-btn" data-service="' + s.id + '" aria-expanded="false" aria-controls="svc-' + s.id + '">' +
          '<span class="service-num">' + esc(s.no) + "</span>" +
          '<span class="service-name">' + esc(s.name) + "</span>" +
          '<span class="service-meta"><span class="service-price">From ' + price + "</span>" +
          '<span class="service-plus"><i data-lucide="plus" class="h-4 w-4"></i></span></span>' +
        "</button>" +
        '<div class="service-panel" id="svc-' + s.id + '">' +
          '<div class="service-panel-inner">' +
            "<div>" +
              '<p class="prose-copy">' + esc(s.summary) + "</p>" +
              '<ul class="service-deliverables">' + s.deliverables.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>" +
              '<div class="service-panel-foot">' +
                '<a class="btn btn-outline" href="/quote?service=' + encodeURIComponent(s.id) + '">Quote this service <i data-lucide="arrow-up-right" class="h-4 w-4"></i></a>' +
                '<span class="text-[11px] text-muted">Starting at <strong class="text-ink">' + price + "</strong></span>" +
              "</div>" +
            "</div>" +
            '<img src="' + s.image + '" alt="' + esc(s.imageAlt) + '" loading="lazy" width="1200" height="900" onerror="this.onerror=null;this.src=\'' + fallback + '\'">' +
          "</div>" +
        "</div>" +
      "</article>";
    }).join("");

    var count = document.getElementById("service-count");
    if (count) count.textContent = services.length;

    var float = document.createElement("div");
    float.className = "service-float";
    float.setAttribute("aria-hidden", "true");
    float.innerHTML = '<img alt="" src="' + services[0].image + '" width="800" height="600">';
    document.body.appendChild(float);
    var floatImg = float.querySelector("img");

    function showFor(row, e) {
      var item = services.filter(function (s) { return s.id === row.getAttribute("data-service-row"); })[0];
      if (!item) return;
      floatImg.src = item.image;
      floatImg.alt = item.imageAlt;
      float.classList.add("is-on");
      if (e) moveFloat(e);
    }
    function moveFloat(e) {
      var x = Math.max(150, Math.min(window.innerWidth - 160, e.clientX + 34));
      var y = Math.max(160, Math.min(window.innerHeight - 130, e.clientY - 20));
      float.style.left = x + "px";
      float.style.top = y + "px";
    }
    if (finePointer && !reduced) {
      list.addEventListener("pointerover", function (e) {
        var row = e.target.closest(".service-row");
        if (row) showFor(row, e);
      });
      list.addEventListener("pointermove", function (e) {
        if (e.target.closest(".service-row")) moveFloat(e);
      });
      list.addEventListener("pointerleave", function () { float.classList.remove("is-on"); });
    }

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-service]");
      if (!btn) return;
      var row = btn.closest(".service-row");
      var willOpen = !row.classList.contains("is-open");
      $$(".service-row", list).forEach(function (other) {
        if (other !== row) {
          other.classList.remove("is-open");
          var b = $("[data-service]", other);
          if (b) b.setAttribute("aria-expanded", "false");
          var otherPanel = $(".service-panel", other);
          if (otherPanel) otherPanel.style.maxHeight = "0px";
        }
      });
      row.classList.toggle("is-open", willOpen);
      btn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      var panel = $(".service-panel", row);
      if (panel) panel.style.maxHeight = willOpen ? panel.scrollHeight + 40 + "px" : "0px";
      if (willOpen && !finePointer && panel) {
        window.setTimeout(function () { panel.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" }); }, 320);
      }
    });

    window.addEventListener("resize", function () {
      $$(".service-row.is-open .service-panel", list).forEach(function (panel) {
        panel.style.maxHeight = panel.scrollHeight + 40 + "px";
      });
    });
  }

  /* ---------- work rail ---------- */
  var railState = null;
  var workFilter = "all";
  var workRaf = null;

  function workCategories() {
    var list = [{ id: "all", label: "All work" }];
    AGENCY.work.forEach(function (w) {
      if (!list.some(function (c) { return c.id === w.category; })) {
        list.push({ id: w.category, label: w.categoryLabel });
      }
    });
    return list;
  }

  function workCardHTML(w) {
    return '<article class="work-card" data-work-card="' + w.id + '">' +
      '<a class="work-card__inner" href="/work?id=' + encodeURIComponent(w.id) + '" data-tilt aria-label="View case study: ' + esc(w.client) + ", " + esc(w.title) + '">' +
        '<div class="work-card__media">' +
          '<img src="' + w.cover + '" alt="' + esc(w.coverAlt) + '" loading="lazy" width="1600" height="1200" onerror="this.onerror=null;this.src=\'' + fallback + '\'">' +
          '<span class="work-card__wash" style="--card-color:' + w.color + '"></span>' +
          '<span class="work-card__shade"></span>' +
          '<span class="work-card__glare"></span>' +
          '<div class="work-card__top"><span class="work-card__cat">' + esc(w.categoryLabel) + '</span><span class="work-card__year">' + w.year + "</span></div>" +
          '<div class="work-card__body">' +
            "<div><p class=\"work-card__client\">" + esc(w.client) + '</p><h3 class="work-card__title">' + esc(w.title) + "</h3></div>" +
            '<span class="work-card__arrow"><i data-lucide="arrow-up-right" class="h-5 w-5"></i></span>' +
          "</div>" +
        "</div>" +
      "</a>" +
      '<div class="work-card__foot"><span class="tag">' + esc(w.services.slice(0, 2).join(" · ")) + "</span><span>" + esc(w.categoryLabel) + "</span></div>" +
    "</article>";
  }

  function renderWork() {
    var wrap = document.getElementById("work-track");
    if (!wrap) return;
    var filters = document.getElementById("work-filters");
    var cats = workCategories();
    if (filters) {
      filters.innerHTML = cats.map(function (c) {
        var count = c.id === "all" ? AGENCY.work.length : AGENCY.work.filter(function (w) { return w.category === c.id; }).length;
        return '<button type="button" class="chip' + (workFilter === c.id ? " is-active" : "") + '" data-work-filter="' + c.id + '" aria-pressed="' + (workFilter === c.id ? "true" : "false") + '">' +
          esc(c.label) + '<span class="count">' + count + "</span></button>";
      }).join("");
    }

    var items = workFilter === "all" ? AGENCY.work : AGENCY.work.filter(function (w) { return w.category === workFilter; });
    wrap.innerHTML = items.map(workCardHTML).join("");
    wrap.hidden = items.length === 0;
    var empty = document.getElementById("work-empty");
    if (empty) empty.classList.toggle("is-on", items.length === 0);
    var pin = document.getElementById("work-pin");
    if (pin) pin.classList.toggle("is-empty", items.length === 0);

    var countEl = document.getElementById("work-count");
    if (countEl) countEl.textContent = items.length + (items.length === 1 ? " project" : " projects");
    var total = document.getElementById("work-total");
    if (total) total.textContent = AGENCY.work.length;

    bindTilt();
    if (window.lucide) lucide.createIcons();
    layoutRail();
  }

  function bindTilt() {
    if (!finePointer || reduced) return;
    $$("[data-tilt]").forEach(function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width;
        var py = (e.clientY - r.top) / r.height;
        var rx = (0.5 - py) * 7;
        var ry = (px - 0.5) * 9;
        card.style.setProperty("--rx", rx.toFixed(2) + "deg");
        card.style.setProperty("--ry", ry.toFixed(2) + "deg");
        card.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
        card.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
      }, { passive: true });
      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  function layoutRail() {
    var pin = document.getElementById("work-pin");
    var sticky = pin ? $(".work-sticky", pin) : null;
    var viewport = document.getElementById("work-viewport");
    var track = document.getElementById("work-track");
    if (!pin || !sticky || !viewport || !track) return;

    var desktop = window.matchMedia("(min-width: 1024px)").matches && !reduced;
    pin.classList.toggle("rail-native", !desktop);
    if (!desktop) {
      pin.style.height = "";
      track.style.transform = "";
      railState = null;
      return;
    }
    var stickyHeight = sticky.offsetHeight;
    var distance = Math.max(0, track.scrollWidth - viewport.clientWidth);
    if (distance < 30) {
      pin.style.height = "";
      track.style.transform = "";
      railState = null;
      return;
    }
    pin.style.height = stickyHeight + distance + 40 + "px";
    railState = { distance: distance, travel: distance + 40, stickyHeight: stickyHeight };
    updateRail();
  }

  function updateRail() {
    if (!railState) return;
    var pin = document.getElementById("work-pin");
    var track = document.getElementById("work-track");
    var bar = document.getElementById("rail-progress");
    if (!pin || !track) return;
    var rect = pin.getBoundingClientRect();
    var p = (76 - rect.top) / railState.travel;
    p = Math.max(0, Math.min(1, p));
    track.style.transform = "translate3d(" + (-p * railState.distance).toFixed(1) + "px,0,0)";
    if (bar) bar.style.width = (p * 100).toFixed(1) + "%";
    var count = document.getElementById("rail-count");
    if (count) {
      var total = $$(".work-card", track).length;
      var index = Math.min(total, Math.round(p * (total - 1)) + 1);
      count.textContent = String(index).padStart(2, "0") + " / " + String(total).padStart(2, "0");
    }
  }

  function initWork() {
    var track = document.getElementById("work-track");
    if (!track || !window.AGENCY) return;
    renderWork();

    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-work-reset]")) {
        workFilter = "all";
        renderWork();
        return;
      }
      var chip = e.target.closest("[data-work-filter]");
      if (!chip) return;
      workFilter = chip.getAttribute("data-work-filter");
      renderWork();
      var viewport = document.getElementById("work-viewport");
      if (viewport) viewport.scrollLeft = 0;
      var pin = document.getElementById("work-pin");
      if (pin) {
        var top = window.scrollY + pin.getBoundingClientRect().top - 76;
        window.scrollTo({ top: Math.max(0, top), behavior: reduced ? "auto" : "smooth" });
      }
    });

    document.addEventListener("focusin", function (e) {
      var card = e.target.closest(".work-card");
      if (!card || !railState || !finePointer) return;
      var pin = document.getElementById("work-pin");
      if (!pin) return;
      var viewport = document.getElementById("work-viewport");
      var p = Math.max(0, Math.min(1, (card.offsetLeft - 40) / railState.distance));
      var top = window.scrollY + pin.getBoundingClientRect().top - 76 + p * railState.travel;
      window.scrollTo({ top: top, behavior: "auto" });
      window.requestAnimationFrame(function () {
        if (viewport) viewport.scrollLeft = 0;
        window.scrollTo({ top: top, behavior: "auto" });
      });
    });

    var resizeTimer;
    window.addEventListener("resize", function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(layoutRail, 180);
    });
    window.addEventListener("load", layoutRail);
    document.fonts && document.fonts.ready && document.fonts.ready.then(layoutRail);
  }

  /* ---------- clients, stats, culture, awards ---------- */
  function initClients() {
    var marquee = document.getElementById("client-marquee");
    if (!marquee || !window.AGENCY || !AGENCY.clients) return;
    var items = AGENCY.clients.map(function (name) {
      return "<li>" + esc(name) + ' <span class="sep">✦</span></li>';
    }).join("");
    marquee.innerHTML = '<ul class="marquee-list">' + items + '</ul><ul class="marquee-list" aria-hidden="true">' + items + "</ul>";
  }

  function initStats() {
    var box = document.getElementById("studio-stats");
    if (!box || !window.AGENCY || !AGENCY.stats) return;
    box.innerHTML = AGENCY.stats.map(function (s) {
      return "<div>" +
        '<strong class="font-display text-[clamp(24px,3vw,34px)] font-bold leading-none tracking-[-.03em]">' + esc(s.value) + "</strong>" +
        '<span class="mt-2 block text-[10.5px] leading-snug text-muted">' + esc(s.label) + "</span>" +
      "</div>";
    }).join("");

    var hero = document.getElementById("hero-stats");
    if (!hero) return;
    hero.innerHTML = AGENCY.stats.filter(function (s) { return s.hero; }).map(function (s) {
      return '<div class="hero-stat">' +
        "<strong>" + esc(s.value) + (s.star ? '<span class="text-[.55em] align-top text-lime">★</span>' : "") + "</strong>" +
        "<span>" + esc(s.heroLabel || s.label) + "</span>" +
      "</div>";
    }).join("");
  }

  function initFooterServices() {
    var list = document.getElementById("footer-service-list");
    if (!list || !window.AGENCY || !AGENCY.services) return;
    list.innerHTML = AGENCY.services.map(function (s) {
      return '<li><a href="/quote?service=' + encodeURIComponent(s.id) + '">' + esc(s.name) + "</a></li>";
    }).join("");
  }

  function initCulture() {
    var grid = document.getElementById("culture-grid");
    if (!grid || !window.AGENCY || !AGENCY.culture) return;
    grid.innerHTML = AGENCY.culture.map(function (c) {
      return "<figure>" +
        '<img src="' + c.src + '" alt="' + esc(c.alt) + '" loading="lazy" width="1200" height="900" onerror="this.onerror=null;this.src=\'' + fallback + '\'">' +
        "<figcaption>" + esc(c.caption) + "</figcaption>" +
      "</figure>";
    }).join("");
  }

  function initAwards() {
    var box = document.getElementById("awards-list");
    if (!box || !window.AGENCY || !AGENCY.awards) return;
    box.innerHTML = AGENCY.awards.map(function (a, i) {
      return '<div class="award-row" data-reveal style="--d:' + (i % 4) + '">' +
        "<div><strong>" + esc(a.title) + "</strong><span>" + esc(a.org) + "</span></div>" +
        "<em>" + esc(a.year) + "</em>" +
      "</div>";
    }).join("");
  }

  /* ---------- process + team ---------- */
  function initProcess() {
    var grid = document.getElementById("process-grid");
    if (!grid || !window.AGENCY) return;
    grid.innerHTML = AGENCY.process.map(function (p, i) {
      return '<article class="process-step" data-reveal style="--d:' + (i % 5) + '">' +
        '<div class="num">' + esc(p.no) + "</div>" +
        "<h3>" + esc(p.name) + "</h3>" +
        '<span class="length">' + esc(p.length) + "</span>" +
        "<p>" + esc(p.text) + "</p>" +
      "</article>";
    }).join("");
  }

  function initTeam() {
    var grid = document.getElementById("team-grid");
    if (!grid || !window.AGENCY) return;
    grid.innerHTML = AGENCY.team.map(function (m, i) {
      return '<article class="team-card" data-reveal style="--d:' + (i % 3) + '">' +
        '<div class="team-card__media">' +
          '<img src="' + m.photo + '" alt="' + esc(m.photoAlt) + '" loading="lazy" width="600" height="700" onerror="this.onerror=null;this.src=\'' + fallback + '\'">' +
        "</div>" +
        "<h3>" + esc(m.name) + "</h3>" +
        "<p>" + esc(m.role) + "</p>" +
        '<p class="focus">' + esc(m.focus) + "</p>" +
      "</article>";
    }).join("");
  }

  /* ---------- pricing ---------- */
  var billing = "once";
  function renderPricing() {
    var grid = document.getElementById("pricing-grid");
    if (!grid || !window.AGENCY) return;
    grid.innerHTML = AGENCY.packages.map(function (p) {
      var isMonthly = billing === "monthly";
      var value = isMonthly ? p.monthly : p.price;
      var period = isMonthly ? p.monthlyPeriod : p.period;
      var priceLabel = value ? money(value) : "Let's talk";
      var cta = p.id === "custom" ? "Book a call" : "Start with " + esc(p.name);
      return '<article class="price-card' + (p.featured ? " is-featured" : "") + '">' +
        '<h3 class="price-card__name">' + esc(p.name) + "</h3>" +
        '<p class="price-card__blurb">' + esc(p.blurb) + "</p>" +
        '<div class="price-amount"><strong>' + priceLabel + "</strong>" + (value ? "<span>" + esc(period) + "</span>" : "") + "</div>" +
        '<ul class="price-list">' + p.features.map(function (f) {
          return '<li><i data-lucide="check" class="h-4 w-4"></i><span>' + esc(f) + "</span></li>";
        }).join("") + "</ul>" +
        '<a class="btn ' + (p.featured ? "btn-primary" : "btn-outline") + '" href="/quote' + (p.id === "custom" ? "" : "?package=" + p.id) + '" data-magnetic>' + cta + ' <i data-lucide="arrow-up-right" class="h-4 w-4"></i></a>' +
      "</article>";
    }).join("");
    if (window.lucide) lucide.createIcons();
    initMagnetic();
  }

  function initPricing() {
    if (!document.getElementById("pricing-grid")) return;
    renderPricing();
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-billing]");
      if (!btn) return;
      billing = btn.getAttribute("data-billing");
      $$("[data-billing]").forEach(function (b) {
        var on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      renderPricing();
    });
  }

  /* ---------- testimonials ---------- */
  var tIndex = 0;
  function renderTestimonial(index, animate) {
    var panel = document.getElementById("testimonial-panel");
    if (!panel || !window.AGENCY || !AGENCY.testimonials.length) return;
    var list = AGENCY.testimonials;
    tIndex = ((index % list.length) + list.length) % list.length;
    var t = list[tIndex];
    var set = function () {
      panel.innerHTML =
        '<div class="quote-text">“' + esc(t.quote) + "”</div>" +
        '<div class="quote-person">' +
          '<img src="' + t.photo + '" alt="' + esc(t.name) + ', ' + esc(t.company) + '" loading="lazy" width="240" height="240" onerror="this.onerror=null;this.src=\'' + fallback + '\'">' +
          "<div><strong>" + esc(t.name) + '</strong><span>' + esc(t.role) + ", " + esc(t.company) + "</span></div>" +
          '<a class="link-underline ml-auto hidden text-[11px] sm:inline-flex" href="/work?id=' + encodeURIComponent(t.work) + '">Read the case <i data-lucide="arrow-up-right" class="h-3.5 w-3.5"></i></a>' +
        "</div>";
      var dots = document.getElementById("t-dots");
      if (dots) {
        dots.innerHTML = list.map(function (_, i) {
          return '<button type="button" data-t-dot="' + i + '" aria-label="Show testimonial ' + (i + 1) + '" aria-pressed="' + (i === tIndex) + '" class="t-dot"><span></span></button>';
        }).join("");
      }
      if (window.lucide) lucide.createIcons();
      panel.classList.remove("is-swapping");
    };
    if (animate && !reduced) {
      panel.classList.add("is-swapping");
      window.setTimeout(set, 180);
    } else {
      set();
    }
  }

  function initTestimonials() {
    var panel = document.getElementById("testimonial-panel");
    if (!panel) return;
    renderTestimonial(0, false);
    var prev = document.getElementById("t-prev");
    var next = document.getElementById("t-next");
    if (prev) prev.addEventListener("click", function () { renderTestimonial(tIndex - 1, true); });
    if (next) next.addEventListener("click", function () { renderTestimonial(tIndex + 1, true); });
    document.addEventListener("click", function (e) {
      var dot = e.target.closest("[data-t-dot]");
      if (dot) renderTestimonial(Number(dot.getAttribute("data-t-dot")), true);
    });
  }

  /* ---------- faq ---------- */
  function initFaq() {
    var list = document.getElementById("faq-list");
    if (!list || !window.AGENCY) return;
    list.innerHTML = AGENCY.faqs.map(function (f, i) {
      return '<div class="faq-item" data-faq-item>' +
        '<button type="button" class="faq-q" data-faq="' + i + '" aria-expanded="false" aria-controls="faq-a-' + i + '">' +
          "<span>" + esc(f.q) + "</span>" +
          '<span class="faq-icon"><i data-lucide="plus" class="h-4 w-4"></i></span>' +
        "</button>" +
        '<div class="faq-a" id="faq-a-' + i + '" aria-hidden="true"><p>' + esc(f.a) + "</p></div>" +
      "</div>";
    }).join("");

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-faq]");
      if (!btn) return;
      var item = btn.closest("[data-faq-item]");
      var panel = btn.nextElementSibling;
      var open = !item.classList.contains("is-open");
      $$("[data-faq-item]", list).forEach(function (other) {
        if (other === item) return;
        other.classList.remove("is-open");
        var b = $("[data-faq]", other);
        var p = $(".faq-a", other);
        if (b) b.setAttribute("aria-expanded", "false");
        if (p) { p.style.maxHeight = "0px"; p.setAttribute("aria-hidden", "true"); }
      });
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      panel.style.maxHeight = open ? panel.scrollHeight + 40 + "px" : "0px";
      panel.setAttribute("aria-hidden", open ? "false" : "true");
    });

    window.addEventListener("resize", function () {
      $$("[data-faq-item].is-open .faq-a", list).forEach(function (p) {
        p.style.maxHeight = p.scrollHeight + 40 + "px";
      });
    });
  }

  /* ---------- config bindings + structured data ---------- */
  function initConfigBindings() {
    $$("[data-cfg]").forEach(function (el) {
      var key = el.getAttribute("data-cfg");
      var value = CONFIG[key];
      if (value == null) return;
      el.textContent = value;
      if (el.tagName === "A") {
        if (/email/i.test(key)) el.href = "mailto:" + value;
        if (/phone/i.test(key)) el.href = "tel:" + String(value).replace(/[^\d+]/g, "");
      }
    });

    $$("[data-cfg-href]").forEach(function (el) {
      var key = el.getAttribute("data-cfg-href");
      var value = CONFIG[key];
      if (value == null) return;
      if (/email/i.test(key)) el.href = "mailto:" + value;
      else if (/phone/i.test(key)) el.href = "tel:" + String(value).replace(/[^\d+]/g, "");
      else el.href = value;
    });

    $$("[data-wa]").forEach(function (el) {
      var text = el.getAttribute("data-wa") || "Hi, I want to discuss a project";
      el.href = window.KS.waLink(text);
      el.target = "_blank";
      el.rel = "noopener";
    });

    $$("[data-social]").forEach(function (el) {
      var key = el.getAttribute("data-social");
      if (CONFIG.socials && CONFIG.socials[key]) el.href = CONFIG.socials[key];
      el.target = "_blank";
      el.rel = "noopener";
    });

    $$("[data-policy-updated]").forEach(function (el) { el.textContent = CONFIG.policy.updated; });
    $$("[data-deposit]").forEach(function (el) { el.textContent = CONFIG.policy.depositPercent + "%"; });
    $$("[data-revisions]").forEach(function (el) { el.textContent = CONFIG.policy.revisionRounds; });

    if (!document.getElementById("ag-schema")) {
      var business = {
        "@type": "ProfessionalService",
        name: CONFIG.agencyLegalName,
        alternateName: CONFIG.agencyName,
        description: "Independent creative and digital studio in Dhaka: branding, web design, app development, social content, film and SEO.",
        url: "https://kinetic.studio/",
        email: CONFIG.email,
        telephone: CONFIG.phoneDisplay,
        priceRange: "৳৳",
        address: {
          "@type": "PostalAddress",
          streetAddress: CONFIG.address,
          addressLocality: "Dhaka",
          addressCountry: "BD"
        },
        openingHours: CONFIG.hours,
        areaServed: ["Bangladesh", "Singapore", "United Arab Emirates", "United Kingdom"],
        sameAs: Object.keys(CONFIG.socials || {}).map(function (k) { return CONFIG.socials[k]; })
      };
      var data = { "@context": "https://schema.org", "@graph": [business] };
      if (document.getElementById("faq-list") && window.AGENCY) {
        data["@graph"].push({
          "@type": "FAQPage",
          mainEntity: AGENCY.faqs.map(function (f) {
            return {
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a }
            };
          })
        });
      }
      var tag = document.createElement("script");
      tag.type = "application/ld+json";
      tag.id = "ag-schema";
      tag.textContent = JSON.stringify(data);
      document.head.appendChild(tag);
    }
  }

  /* ---------- policy tabs ---------- */
  function initPolicy() {
    var tabs = $$("[data-policy-tab]");
    var panels = $$("[data-policy-panel]");
    if (!tabs.length || !panels.length) return;

    function activate(id, focus) {
      var valid = panels.some(function (p) { return p.getAttribute("data-policy-panel") === id; });
      if (!valid) id = "privacy";
      panels.forEach(function (panel) {
        var on = panel.getAttribute("data-policy-panel") === id;
        panel.classList.toggle("is-active", on);
        panel.hidden = !on;
      });
      tabs.forEach(function (tab) {
        var on = tab.getAttribute("data-policy-tab") === id;
        tab.classList.toggle("is-active", on);
        if (on) tab.setAttribute("aria-current", "page");
        else tab.removeAttribute("aria-current");
      });
      if (focus) {
        var active = panels.filter(function (p) { return p.getAttribute("data-policy-panel") === id; })[0];
        var head = active ? active.querySelector("h2") : null;
        if (head) head.focus({ preventScroll: true });
      }
    }

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function (e) {
        e.preventDefault();
        var id = tab.getAttribute("data-policy-tab");
        try { history.replaceState(null, "", "#" + id); } catch (err) { location.hash = id; }
        activate(id, true);
      });
    });
    window.addEventListener("hashchange", function () {
      activate(location.hash.replace("#", ""), false);
    });
    activate(location.hash.replace("#", "") || "privacy", false);
  }

  /* ---------- header + scroll ---------- */
  function updateScrollUI() {
    var header = document.querySelector(".site-header");
    if (header) header.classList.toggle("is-stuck", window.scrollY > 8);
    var top = document.querySelector(".to-top");
    if (top) top.classList.toggle("is-on", window.scrollY > 700);
    updateRail();
  }

  /* ---------- boot ---------- */
  function boot() {
    initTheme();
    initConfigBindings();
    initMenu();
    initChrome();
    initCursor();
    initMagnetic();
    initHero();
    initClients();
    initStats();
    initServices();
    initFooterServices();
    initWork();
    initCulture();
    initAwards();
    initProcess();
    initTeam();
    initPricing();
    initTestimonials();
    initFaq();
    initPolicy();
    observeReveals();
    updateScrollUI();
    if (window.lucide) lucide.createIcons();
  }

  window.KS.lockScroll = lockScroll;
  window.KS.unlockScroll = unlockScroll;
  window.KS.toast = toast;
  window.KS.setTheme = setTheme;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  var scrollScheduled = false;
  window.addEventListener("scroll", function () {
    if (scrollScheduled) return;
    scrollScheduled = true;
    window.requestAnimationFrame(function () {
      scrollScheduled = false;
      updateScrollUI();
    });
  }, { passive: true });
})();

/* ============================================================
   KINETIC — CASE STUDY
   Reads work.html?id=..., renders the story, gallery, lightbox,
   animated results and the next-project link.
   ============================================================ */
(function () {
  "use strict";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var esc = function (v) { return window.KS.esc(v); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var fallback = "/assets/img/fallback.svg";
  var lastFocus = null;
  var lbIndex = 0;

  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function notFound() {
    var content = document.getElementById("case-content");
    var missing = document.getElementById("case-missing");
    if (content) content.hidden = true;
    if (missing) missing.classList.remove("hidden");
    var heading = document.getElementById("case-missing-title");
    if (heading && heading.tagName === "H2") {
      var h1 = document.createElement("h1");
      h1.id = "case-missing-title";
      h1.className = heading.className;
      h1.textContent = heading.textContent;
      heading.replaceWith(h1);
    }
    var caseTitle = document.getElementById("case-title");
    if (caseTitle && caseTitle.tagName === "H1") {
      var h2 = document.createElement("h2");
      h2.id = "case-title";
      h2.className = caseTitle.className;
      h2.textContent = caseTitle.textContent;
      caseTitle.replaceWith(h2);
    }
    document.title = "Case study not found — Kinetic";
    setMeta('meta[name="description"]', "That case study could not be found. Browse the selected work from Kinetic, a creative and digital studio in Dhaka.");
    setMeta('meta[property="og:title"]', "Case study not found — Kinetic");
    setMeta('meta[property="og:description"]', "Browse selected work from Kinetic.");
  }

  function metaHTML(w) {
    return '<div><dt>Client</dt><dd>' + esc(w.client) + "</dd></div>" +
      '<div><dt>Year</dt><dd>' + esc(w.year) + "</dd></div>" +
      '<div class="sm:col-span-2"><dt>Scope</dt><dd class="flex flex-wrap gap-1.5">' +
        w.services.map(function (s) { return '<span class="chip">' + esc(s) + "</span>"; }).join("") +
      "</dd></div>" +
      '<div><dt>Studio</dt><dd>Kinetic, Dhaka</dd></div>';
  }

  function resultsHTML(w) {
    return w.results.map(function (r) {
      return '<div class="result-card">' +
        '<strong data-count="' + r.value + '" data-prefix="' + esc(r.prefix || "") + '" data-suffix="' + esc(r.suffix || "") + '">' + esc(r.prefix || "") + "0" + esc(r.suffix || "") + "</strong>" +
        "<span>" + esc(r.label) + "</span>" +
      "</div>";
    }).join("");
  }

  function galleryHTML(w) {
    return w.gallery.map(function (g, i) {
      return "<figure>" +
        '<button type="button" data-lightbox="' + i + '" aria-label="Open image ' + (i + 1) + " of " + w.gallery.length + ": " + esc(g.alt) + '">' +
          '<img src="' + g.src + '" alt="' + esc(g.alt) + '" loading="lazy" width="1400" height="1050" onerror="this.onerror=null;this.src=\'' + fallback + '\'">' +
        "</button>" +
        "<figcaption>" + esc(g.caption || g.alt) + "</figcaption>" +
      "</figure>";
    }).join("");
  }

  function testimonialHTML(t) {
    return "<blockquote>“" + esc(t.quote) + "”</blockquote>" +
      "<figcaption>" +
        (t.photo ? '<img src="' + t.photo + '" alt="' + esc(t.name) + '" loading="lazy" width="240" height="240" onerror="this.onerror=null;this.src=\'' + fallback + '\'">' : "") +
        "<div><strong>" + esc(t.name) + "</strong><span>" + esc(t.role) + "</span></div>" +
      "</figcaption>";
  }

  function animateNumber(el) {
    var target = Number(el.getAttribute("data-count")) || 0;
    var prefix = el.getAttribute("data-prefix") || "";
    var suffix = el.getAttribute("data-suffix") || "";
    var decimals = String(el.getAttribute("data-count")).indexOf(".") > -1 ? 1 : 0;
    if (reduced) {
      el.textContent = prefix + target.toFixed(decimals) + suffix;
      return;
    }
    var start = null;
    var duration = 1300;
    function frame(ts) {
      if (start === null) start = ts;
      var p = Math.min(1, (ts - start) / duration);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = prefix + (target * eased).toFixed(decimals) + suffix;
      if (p < 1) window.requestAnimationFrame(frame);
      else el.textContent = prefix + target.toFixed(decimals) + suffix;
    }
    window.requestAnimationFrame(frame);
  }

  function observeResults() {
    var strongs = $$("[data-count]");
    if (!strongs.length) return;
    if (reduced || !("IntersectionObserver" in window)) {
      strongs.forEach(animateNumber);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });
    strongs.forEach(function (el) { io.observe(el); });
  }

  /* ---------- gallery magnifier ---------- */
  function initMagnifier() {
    if (!finePointer || reduced) return;
    var lens = document.createElement("div");
    lens.className = "zoom-lens";
    lens.setAttribute("aria-hidden", "true");
    document.body.appendChild(lens);

    var zoom = 2.2;
    var active = null;

    function hide() {
      lens.classList.remove("is-on");
      active = null;
    }

    function useButton(btn) {
      var img = btn.querySelector("img");
      if (!img) return false;
      lens.style.backgroundImage = 'url("' + (img.currentSrc || img.src) + '")';
      active = btn;
      return true;
    }

    document.addEventListener("pointerover", function (e) {
      var btn = e.target.closest && e.target.closest(".case-gallery button");
      if (!btn || !useButton(btn)) return;
      lens.classList.add("is-on");
    });

    document.addEventListener("pointermove", function (e) {
      var btn = e.target.closest && e.target.closest(".case-gallery button");
      if (!btn) { if (active) hide(); return; }
      if (btn !== active && !useButton(btn)) return;
      var r = btn.getBoundingClientRect();
      var x = Math.max(0, Math.min(r.width, e.clientX - r.left));
      var y = Math.max(0, Math.min(r.height, e.clientY - r.top));
      var size = lens.offsetWidth || 170;
      lens.style.left = e.clientX + "px";
      lens.style.top = e.clientY + "px";
      lens.style.backgroundSize = (r.width * zoom) + "px " + (r.height * zoom) + "px";
      lens.style.backgroundPosition = (size / 2 - x * zoom) + "px " + (size / 2 - y * zoom) + "px";
      lens.classList.add("is-on");
    }, { passive: true });

    document.addEventListener("pointerout", function (e) {
      var btn = e.target.closest && e.target.closest(".case-gallery button");
      if (!btn) return;
      var to = e.relatedTarget;
      if (!to || !to.closest || !to.closest(".case-gallery button")) hide();
    });

    window.addEventListener("scroll", hide, { passive: true });
    document.addEventListener("pointerleave", hide);
  }

  /* ---------- lightbox ---------- */
  var workData = null;
  function buildLightbox() {
    if (document.getElementById("lightbox")) return;
    var el = document.createElement("div");
    el.id = "lightbox";
    el.className = "lightbox";
    el.setAttribute("role", "dialog");
    el.setAttribute("aria-modal", "true");
    el.setAttribute("aria-label", "Case study image viewer");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<div class="lightbox__top">' +
        '<span class="lightbox__count" id="lb-count"></span>' +
        '<button type="button" class="lightbox__close" id="lb-close" aria-label="Close image viewer"><i data-lucide="x" class="h-5 w-5"></i></button>' +
      "</div>" +
      '<div class="lightbox__stage" id="lb-stage">' +
        '<img id="lb-img" src="' + fallback + '" alt="" width="1400" height="1050">' +
        '<button type="button" class="lightbox__nav lightbox__prev" id="lb-prev" aria-label="Previous image"><i data-lucide="arrow-left" class="h-5 w-5"></i></button>' +
        '<button type="button" class="lightbox__nav lightbox__next" id="lb-next" aria-label="Next image"><i data-lucide="arrow-right" class="h-5 w-5"></i></button>' +
      "</div>" +
      '<div class="lightbox__foot" id="lb-caption"></div>';
    document.body.appendChild(el);

    el.addEventListener("click", function (e) {
      if (e.target.closest("#lb-close")) closeLb();
      else if (e.target.closest("#lb-prev")) showLb(lbIndex - 1);
      else if (e.target.closest("#lb-next")) showLb(lbIndex + 1);
      else if (e.target.id === "lb-stage") closeLb();
    });
    document.addEventListener("keydown", function (e) {
      if (!el.classList.contains("is-open")) return;
      if (e.key === "Escape") { e.preventDefault(); closeLb(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); showLb(lbIndex - 1); }
      if (e.key === "ArrowRight") { e.preventDefault(); showLb(lbIndex + 1); }
      if (e.key === "Tab") {
        var f = $$("button", el);
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    var swipeX = null;
    el.addEventListener("pointerdown", function (e) { swipeX = e.clientX; });
    el.addEventListener("pointerup", function (e) {
      if (swipeX === null) return;
      var dx = e.clientX - swipeX;
      swipeX = null;
      if (Math.abs(dx) > 44) showLb(lbIndex + (dx < 0 ? 1 : -1));
    });
    if (window.lucide) lucide.createIcons();
  }

  function showLb(index) {
    if (!workData) return;
    var lens = document.querySelector(".zoom-lens");
    if (lens) lens.classList.remove("is-on");
    var list = workData.gallery;
    lbIndex = ((index % list.length) + list.length) % list.length;
    var item = list[lbIndex];
    var box = document.getElementById("lightbox");
    if (!box) return;
    var img = document.getElementById("lb-img");
    img.src = item.src;
    img.alt = item.alt;
    img.onerror = function () { img.onerror = null; img.src = fallback; };
    document.getElementById("lb-count").textContent = String(lbIndex + 1).padStart(2, "0") + " / " + String(list.length).padStart(2, "0");
    document.getElementById("lb-caption").textContent = item.caption || item.alt;
    if (!box.classList.contains("is-open")) {
      lastFocus = document.activeElement;
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      box.getBoundingClientRect();
      window.KS.lockScroll();
      window.setTimeout(function () {
        var close = document.getElementById("lb-close");
        if (close && box.classList.contains("is-open")) close.focus({ preventScroll: true });
      }, 60);
    }
  }

  function closeLb() {
    var box = document.getElementById("lightbox");
    if (!box) return;
    box.classList.remove("is-open");
    box.setAttribute("aria-hidden", "true");
    window.KS.unlockScroll();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function renderRecent(currentId) {
    var wrap = document.getElementById("recent-wrap");
    var strip = document.getElementById("recent-strip");
    if (!wrap || !strip || !window.AGENCY) return;

    var key = CONFIG.storageKeys.recent;
    var list = window.KS.safeGet(key, []);
    if (!Array.isArray(list)) list = [];
    var seen = [];
    list = list.filter(function (id) {
      if (typeof id !== "string" || seen.indexOf(id) > -1) return false;
      seen.push(id);
      return true;
    });
    list = list.filter(function (id) { return id !== currentId; });
    list.unshift(currentId);
    window.KS.safeSet(key, list.slice(0, 6));

    var items = list.filter(function (id) { return id !== currentId; }).map(function (id) {
      return AGENCY.work.filter(function (w) { return w.id === id; })[0];
    }).filter(Boolean).slice(0, 3);

    if (!items.length) { wrap.hidden = true; return; }
    wrap.hidden = false;
    strip.innerHTML = items.map(function (w) {
      return '<a href="/work?id=' + encodeURIComponent(w.id) + '" class="group block overflow-hidden rounded-token border border-line/15 bg-surface/40 transition hover:border-line/35">' +
        '<img src="' + w.cover + '" alt="' + esc(w.coverAlt) + '" loading="lazy" width="1600" height="1200" class="aspect-[16/10] w-full object-cover transition duration-700 group-hover:scale-[1.03]" onerror="this.onerror=null;this.src=\'' + fallback + '\'">' +
        '<div class="p-4">' +
          '<p class="text-[9.5px] uppercase tracking-[.16em] text-muted">' + esc(w.categoryLabel) + " · " + esc(w.year) + "</p>" +
          '<h3 class="mt-1.5 font-display text-[18px] font-bold leading-tight tracking-[-.02em]">' + esc(w.client) + "</h3>" +
          '<p class="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted">' + esc(w.title) + "</p>" +
        "</div>" +
      "</a>";
    }).join("");
    if (window.lucide) lucide.createIcons();
  }

  /* ---------- render ---------- */
  function render(work) {
    workData = work;

    document.title = work.client + " — " + work.title + " | Kinetic";
    setMeta('meta[name="description"]', work.summary + " A " + work.categoryLabel.toLowerCase() + " case study by Kinetic, Dhaka.");
    setMeta('meta[property="og:title"]', work.client + " — " + work.title + " | Kinetic");
    setMeta('meta[property="og:description"]', work.summary);
    setMeta('meta[property="og:image"]', work.cover);
    setMeta('meta[property="og:url"]', "https://kinetic.studio/work.html?id=" + work.id);
    setMeta('meta[name="twitter:title"]', work.client + " — " + work.title + " | Kinetic");
    setMeta('meta[name="twitter:description"]', work.summary);
    setMeta('meta[name="twitter:image"]', work.cover);
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", "https://kinetic.studio/work.html?id=" + work.id);

    var cover = document.getElementById("case-cover");
    cover.src = work.cover;
    cover.alt = work.coverAlt;
    document.getElementById("case-hero").style.setProperty("--case-color", work.color);
    document.getElementById("case-kicker").innerHTML = esc(work.categoryLabel) + '<span class="dot"></span>' + esc(work.year) + '<span class="dot"></span>Case study';
    document.getElementById("case-title").textContent = work.title;
    document.getElementById("case-summary").textContent = work.summary;
    document.getElementById("case-meta").innerHTML = metaHTML(work);
    document.getElementById("case-challenge").innerHTML = "<h2>The challenge</h2><p>" + esc(work.challenge) + "</p>";
    document.getElementById("case-solution").innerHTML = "<h2>What we did</h2><p>" + esc(work.solution) + "</p>";
    document.getElementById("case-results").innerHTML = resultsHTML(work);
    document.getElementById("case-gallery").innerHTML = galleryHTML(work);
    document.getElementById("case-gallery-caption").textContent = "Photography and mockups from the " + work.client + " project. Click any frame to enlarge.";

    var tWrap = document.getElementById("case-testimonial");
    if (work.testimonial && work.testimonial.quote) {
      tWrap.classList.remove("hidden");
      tWrap.innerHTML = testimonialHTML(work.testimonial);
    } else {
      tWrap.classList.add("hidden");
    }

    var idx = AGENCY.work.map(function (w) { return w.id; }).indexOf(work.id);
    var next = AGENCY.work[(idx + 1) % AGENCY.work.length];
    var nextEl = document.getElementById("case-next");
    nextEl.href = "/work?id=" + encodeURIComponent(next.id);
    nextEl.innerHTML =
      '<img src="' + next.cover + '" alt="' + esc(next.coverAlt) + '" loading="lazy" width="1600" height="1200" onerror="this.onerror=null;this.src=\'' + fallback + '\'">' +
      '<span class="next-shade"></span>' +
      '<div class="next-inner">' +
        '<div><small>Next project — ' + esc(next.categoryLabel) + "</small><h2>" + esc(next.client) + " — " + esc(next.title) + "</h2></div>" +
        '<span class="work-card__arrow"><i data-lucide="arrow-up-right" class="h-5 w-5"></i></span>' +
      "</div>";

    var schema = {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: work.title,
      about: work.summary,
      image: work.cover,
      datePublished: String(work.year),
      keywords: work.services.join(", "),
      creator: { "@type": "Organization", name: "Kinetic Studio", url: "https://kinetic.studio/" },
      subjectOf: { "@type": "WebPage", url: "https://kinetic.studio/work.html?id=" + work.id }
    };
    var tag = document.createElement("script");
    tag.type = "application/ld+json";
    tag.id = "case-schema";
    tag.textContent = JSON.stringify(schema);
    document.head.appendChild(tag);

    observeResults();
    if (window.lucide) lucide.createIcons();
  }

  function init() {
    if (!window.AGENCY) return;
    var id = new URLSearchParams(window.location.search).get("id");
    var work = AGENCY.work.filter(function (w) { return w.id === id; })[0];
    if (!work) { notFound(); return; }

    render(work);
    renderRecent(work.id);
    buildLightbox();
    initMagnifier();

    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-lightbox]");
      if (!btn || !workData) return;
      showLb(Number(btn.getAttribute("data-lightbox")));
    });

    var sticky = document.querySelector(".case-sticky");
    if (sticky) {
      var quote = sticky.querySelector('a[href^="/quote"]');
      if (quote) {
        var serviceIds = AGENCY.services.map(function (s) { return s.id; });
        var categoryService = serviceIds.indexOf(work.category) > -1 ? work.category : "";
        quote.href = categoryService ? "/quote?service=" + encodeURIComponent(categoryService) : "/quote";
      }
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

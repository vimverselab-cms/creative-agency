/* ============================================================
   KINETIC — QUOTE BUILDER
   Five steps, auto-saved draft, rough estimate range, saved client
   details and a formatted WhatsApp handoff with a reference ID.
   ============================================================ */
(function () {
  "use strict";

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); };
  var esc = function (v) { return window.KS.esc(v); };
  var money = function (v) { return window.KS.money(v); };
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var Q = CONFIG.quote;
  var KEYS = CONFIG.storageKeys;
  var STEP_NAMES = ["Services", "Details", "Timeline", "About you", "Review"];
  var SERVICE_ICONS = { branding: "pen-tool", web: "monitor", app: "smartphone", social: "share-2", film: "clapperboard", seo: "trending-up" };
  var TYPE_ICONS = { newbrand: "sparkles", website: "monitor", app: "smartphone", campaign: "megaphone", retainer: "refresh-cw" };
  var TIMELINE_ICONS = { flexible: "calendar", standard: "calendar-check", fast: "zap", asap: "flame" };

  var currentStep = 1;
  var submitted = false;
  var saveTimer = null;
  var savedContacts = [];

  var state = {
    services: [],
    projectType: "",
    pageCount: 8,
    features: [],
    contentReady: "",
    timeline: "",
    budgetMin: Q.budgetMin + Q.budgetStep * 2,
    budgetMax: Q.budgetMin + Q.budgetStep * 8,
    name: "",
    company: "",
    phone: "",
    email: "",
    website: "",
    agree: false
  };

  function findService(id) { return AGENCY.services.filter(function (s) { return s.id === id; })[0]; }
  function findType(id) { return AGENCY.quote.projectTypes.filter(function (t) { return t.id === id; })[0]; }
  function findFeature(id) { return AGENCY.quote.features.filter(function (f) { return f.id === id; })[0]; }
  function findTimeline(id) { return AGENCY.quote.timelines.filter(function (t) { return t.id === id; })[0]; }
  function findContent(id) { return AGENCY.quote.contentReady.filter(function (c) { return c.id === id; })[0]; }

  function clamp(n, min, max) { return Math.max(min, Math.min(max, n)); }

  function moneyRange(low, high) {
    return money(low) + "–" + money(high).replace(CONFIG.currency, "");
  }

  function roundTo(n) {
    var step = Q.roundTo || 5000;
    return Math.round(n / step) * step;
  }

  function estimate() {
    var chosen = state.services.map(findService).filter(Boolean);
    if (!chosen.length) return { low: 0, high: 0, total: 0 };
    var base = chosen.reduce(function (sum, s) {
      return sum + (Number(s.startingPrice) || 0) * (s.unit === "month" ? 3 : 1);
    }, 0);
    var type = findType(state.projectType);
    var perUnit = Q.perUnit[state.projectType] || 0;
    var features = state.features.map(findFeature).filter(Boolean).reduce(function (sum, f) { return sum + (Number(f.price) || 0); }, 0);
    var urgency = findTimeline(state.timeline);
    var contentFactor = (Q.contentSupport && Q.contentSupport[state.contentReady]) || 0;
    var sub = (base * (type ? type.multiplier : 1)) + (state.pageCount * perUnit) + features;
    sub *= urgency ? urgency.multiplier : 1;
    sub *= 1 + contentFactor;
    return {
      low: roundTo(sub * Q.rangeLowFactor),
      high: roundTo(sub * Q.rangeHighFactor),
      total: sub
    };
  }

  function selectedNames() {
    return state.services.map(findService).filter(Boolean).map(function (s) { return s.name; });
  }

  function unitLabel() {
    return state.projectType === "app" ? "screens" : "pages";
  }

  function scopeLabel() {
    return state.projectType === "app" ? "Approximate screens" : "Approximate pages";
  }

  /* ---------- draft + saved client ---------- */
  function validateStoredDraft(d) {
    if (!d || typeof d !== "object") return null;
    var out = {};
    var ids = AGENCY.services.map(function (s) { return s.id; });
    out.services = Array.isArray(d.services) ? d.services.filter(function (id) { return ids.indexOf(id) > -1; }) : [];
    out.projectType = findType(d.projectType) ? d.projectType : "";
    out.pageCount = clamp(Number(d.pageCount) || 8, 1, Q.pageCap);
    var featureIds = AGENCY.quote.features.map(function (f) { return f.id; });
    out.features = Array.isArray(d.features) ? d.features.filter(function (id) { return featureIds.indexOf(id) > -1; }) : [];
    out.contentReady = findContent(d.contentReady) ? d.contentReady : "";
    out.timeline = findTimeline(d.timeline) ? d.timeline : "";
    out.budgetMin = clamp(Number(d.budgetMin) || state.budgetMin, Q.budgetMin, Q.budgetMax - Q.budgetStep);
    out.budgetMax = clamp(Number(d.budgetMax) || state.budgetMax, out.budgetMin + Q.budgetStep, Q.budgetMax);
    out.name = typeof d.name === "string" ? d.name : "";
    out.company = typeof d.company === "string" ? d.company : "";
    out.phone = typeof d.phone === "string" ? d.phone : "";
    out.email = typeof d.email === "string" ? d.email : "";
    out.website = typeof d.website === "string" ? d.website : "";
    out.step = clamp(Number(d.step) || 1, 1, 5);
    return out;
  }

  function loadDraft() {
    var d = window.KS.safeGet(KEYS.quoteDraft, null);
    return validateStoredDraft(d);
  }

  function saveDraft() {
    if (submitted) return;
    state.step = currentStep;
    var stored = {
      services: state.services, projectType: state.projectType, pageCount: state.pageCount,
      features: state.features, contentReady: state.contentReady, timeline: state.timeline,
      budgetMin: state.budgetMin, budgetMax: state.budgetMax,
      name: state.name, company: state.company, phone: state.phone,
      email: state.email, website: state.website, step: currentStep, at: Date.now()
    };
    window.KS.safeSet(KEYS.quoteDraft, stored);
    var label = document.getElementById("draft-state");
    if (label) {
      label.textContent = "Draft saved locally";
      window.clearTimeout(label._timer);
      label._timer = window.setTimeout(function () { label.textContent = "Draft saves as you type"; }, 2200);
    }
  }

  function scheduleSave() {
    window.clearTimeout(saveTimer);
    saveTimer = window.setTimeout(saveDraft, 260);
  }

  function loadContacts() {
    var raw = window.KS.safeGet(KEYS.client, null);
    var list = Array.isArray(raw) ? raw : (raw && raw.name ? [raw] : []);
    return list.filter(function (c) {
      return c && typeof c === "object" && c.name && (c.phone || c.email);
    }).slice(0, 6);
  }

  function contactKey(c) {
    var phone = String(c.phone || "").replace(/\D/g, "");
    var name = String(c.name || "").trim().toLowerCase();
    var email = String(c.email || "").trim().toLowerCase();
    return phone ? phone + "|" + name : "name|" + name + "|" + email;
  }

  function saveContact(contact) {
    savedContacts = loadContacts().filter(function (c) { return contactKey(c) !== contactKey(contact); });
    savedContacts.unshift(contact);
    savedContacts = savedContacts.slice(0, 6);
    window.KS.safeSet(KEYS.client, savedContacts);
    showSavedStrip();
  }

  function removeContact(index) {
    savedContacts = loadContacts().filter(function (_, i) { return i !== index; });
    window.KS.safeSet(KEYS.client, savedContacts);
    showSavedStrip();
  }

  function applyContact(contact, force) {
    if (!contact) return;
    var keys = ["name", "company", "phone", "email", "website"];
    var ids = { name: "q-name", company: "q-company", phone: "q-phone", email: "q-email", website: "q-website" };
    keys.forEach(function (key) {
      if (force || !state[key]) state[key] = contact[key] || "";
      var input = document.getElementById(ids[key]);
      if (input) input.value = state[key] || "";
    });
  }

  /* ---------- option rendering ---------- */
  function renderServices() {
    var box = document.getElementById("service-options");
    if (!box) return;
    box.innerHTML = AGENCY.services.map(function (s) {
      var checked = state.services.indexOf(s.id) > -1;
      return '<label class="option-card' + (checked ? " is-picked" : "") + '">' +
        '<input type="checkbox" name="services" value="' + s.id + '"' + (checked ? " checked" : "") + ">" +
        '<span class="option-icon"><i data-lucide="' + (SERVICE_ICONS[s.id] || "sparkles") + '" class="h-4 w-4"></i></span>' +
        "<span>" +
          '<span class="option-name">' + esc(s.name) + "</span>" +
          '<span class="option-desc">' + esc(s.summary) + "</span>" +
          '<span class="option-price">From ' + money(s.startingPrice) + (s.unit === "month" ? " / month" : "") + "</span>" +
        "</span>" +
        '<span class="tick"><i data-lucide="check" class="h-3 w-3"></i></span>' +
      "</label>";
    }).join("");
  }

  function renderTypes() {
    var box = document.getElementById("project-types");
    if (!box) return;
    box.innerHTML = AGENCY.quote.projectTypes.map(function (t) {
      var checked = state.projectType === t.id;
      return '<label class="option-card' + (checked ? " is-picked" : "") + '">' +
        '<input type="radio" name="projectType" value="' + t.id + '"' + (checked ? " checked" : "") + ">" +
        '<span class="option-icon"><i data-lucide="' + (TYPE_ICONS[t.id] || "layers") + '" class="h-4 w-4"></i></span>' +
        '<span><span class="option-name">' + esc(t.name) + '</span><span class="option-desc">' + esc(t.desc) + "</span></span>" +
        '<span class="tick"><i data-lucide="check" class="h-3 w-3"></i></span>' +
      "</label>";
    }).join("");
  }

  function renderFeatures() {
    var box = document.getElementById("feature-options");
    if (!box) return;
    box.innerHTML = AGENCY.quote.features.map(function (f) {
      var checked = state.features.indexOf(f.id) > -1;
      return '<label class="option-card' + (checked ? " is-picked" : "") + '">' +
        '<input type="checkbox" name="features" value="' + f.id + '"' + (checked ? " checked" : "") + ">" +
        "<span><span class=\"option-name\">" + esc(f.name) + '</span><span class="option-price">+' + money(f.price) + "</span></span>" +
        '<span class="tick"><i data-lucide="check" class="h-3 w-3"></i></span>' +
      "</label>";
    }).join("");
  }

  function renderContent() {
    var box = document.getElementById("content-options");
    if (!box) return;
    box.innerHTML = AGENCY.quote.contentReady.map(function (c) {
      var checked = state.contentReady === c.id;
      return '<label class="option-card' + (checked ? " is-picked" : "") + '">' +
        '<input type="radio" name="contentReady" value="' + c.id + '"' + (checked ? " checked" : "") + ">" +
        '<span><span class="option-name">' + esc(c.name) + '</span><span class="option-desc">' + esc(c.desc) + "</span></span>" +
        '<span class="tick"><i data-lucide="check" class="h-3 w-3"></i></span>' +
      "</label>";
    }).join("");
  }

  function renderTimelines() {
    var box = document.getElementById("timeline-options");
    if (!box) return;
    box.innerHTML = AGENCY.quote.timelines.map(function (t) {
      var checked = state.timeline === t.id;
      return '<label class="option-card' + (checked ? " is-picked" : "") + '">' +
        '<input type="radio" name="timeline" value="' + t.id + '"' + (checked ? " checked" : "") + ">" +
        '<span class="option-icon"><i data-lucide="' + (TIMELINE_ICONS[t.id] || "calendar") + '" class="h-4 w-4"></i></span>' +
        '<span><span class="option-name">' + esc(t.name) + '</span><span class="option-desc">' + esc(t.desc) + "</span></span>" +
        '<span class="tick"><i data-lucide="check" class="h-3 w-3"></i></span>' +
      "</label>";
    }).join("");
  }

  function renderBudgetChips() {
    var box = document.getElementById("budget-chips");
    if (!box) return;
    var c = CONFIG.currency;
    var presets = [
      { label: "Under " + c + "1L", min: Q.budgetMin, max: Math.min(100000, Q.budgetMax) },
      { label: c + "1L – " + c + "2L", min: 100000, max: 200000 },
      { label: c + "2L – " + c + "5L", min: 200000, max: 500000 },
      { label: c + "5L +", min: 500000, max: Q.budgetMax }
    ];
    box.innerHTML = presets.filter(function (p) { return p.max <= Q.budgetMax && p.min >= Q.budgetMin; }).map(function (p) {
      return '<button type="button" class="chip" data-b-min="' + p.min + '" data-b-max="' + p.max + '">' + p.label + "</button>";
    }).join("");
  }

  /* ---------- summary ---------- */
  function updateSummary() {
    var est = estimate();
    var tags = document.getElementById("summary-services");
    if (tags) {
      tags.innerHTML = state.services.length
        ? state.services.map(findService).filter(Boolean).map(function (s) { return '<span class="tag">' + esc(s.name) + "</span>"; }).join("")
        : '<span class="tag">No services selected yet</span>';
    }
    var type = findType(state.projectType);
    var timeline = findTimeline(state.timeline);
    var set = function (id, value) { var el = document.getElementById(id); if (el) el.textContent = value; };
    set("sum-type", type ? type.name : "Not chosen");
    set("sum-scope", state.pageCount + " " + unitLabel() + (state.features.length ? " · " + state.features.length + " add-ons" : ""));
    set("sum-timeline", timeline ? timeline.name + " · " + timeline.desc : "Not chosen");
    set("sum-budget", moneyRange(state.budgetMin, state.budgetMax));
    var estimateEl = document.getElementById("sum-estimate");
    if (estimateEl) estimateEl.textContent = state.services.length ? moneyRange(est.low, est.high) : "Add a service";
    var label = document.getElementById("scope-label");
    if (label) label.textContent = scopeLabel();
  }

  function updateReview() {
    var est = estimate();
    var type = findType(state.projectType);
    var timeline = findTimeline(state.timeline);
    var content = findContent(state.contentReady);
    var chosen = state.services.map(findService).filter(Boolean);
    var features = state.features.map(findFeature).filter(Boolean);
    var set = function (id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; };

    set("review-services", chosen.length ? chosen.map(function (s) { return esc(s.name); }).join("<br>") : '<span class="text-muted">No services selected</span>');
    set("review-details", [
      type ? esc(type.name) : "Project type not chosen",
      state.pageCount + " " + unitLabel(),
      features.length ? features.map(function (f) { return esc(f.name); }).join(", ") : "No add-ons",
      content ? "Content ready: " + esc(content.name.toLowerCase()) : ""
    ].filter(Boolean).join("<br>"));
    set("review-timeline", timeline ? "<strong>" + esc(timeline.name) + "</strong> — " + esc(timeline.desc) : '<span class="text-muted">Not chosen</span>');
    set("review-budget", moneyRange(state.budgetMin, state.budgetMax));
    set("review-you", [
      "<strong>" + esc(state.name || "Name not added") + "</strong>",
      state.company ? esc(state.company) : "",
      state.phone ? esc(state.phone) : "Phone not added",
      state.email ? esc(state.email) : "",
      state.website ? esc(state.website) : ""
    ].filter(Boolean).join("<br>"));

    var box = document.getElementById("review-estimate");
    if (box) {
      if (chosen.length) {
        box.innerHTML = '<span class="k">Estimate only</span><strong>' + moneyRange(est.low, est.high) + "</strong><p>" + esc(Q.estimateNote) + "</p>";
      } else {
        box.innerHTML = '<span class="k">Estimate only</span><strong>Add a service</strong><p>Choose at least one service in step 1 to see a range.</p>';
      }
    }

    var preview = document.getElementById("message-preview");
    if (preview) preview.textContent = buildMessage("QT-YYMMDD-XXXX");
  }

  /* ---------- budget ---------- */
  function updateBudgetUI() {
    var min = document.getElementById("budget-min");
    var max = document.getElementById("budget-max");
    var fill = document.getElementById("budget-fill");
    var out = document.getElementById("budget-value");
    var span = Q.budgetMax - Q.budgetMin;
    if (min) min.value = state.budgetMin;
    if (max) max.value = state.budgetMax;
    if (fill) {
      fill.style.left = ((state.budgetMin - Q.budgetMin) / span * 100) + "%";
      fill.style.right = (100 - ((state.budgetMax - Q.budgetMin) / span * 100)) + "%";
    }
    if (out) out.textContent = moneyRange(state.budgetMin, state.budgetMax);
  }

  function updateAll() {
    updateSummary();
    updateReview();
    updateBudgetUI();
    var label = document.getElementById("page-count");
    if (label) label.value = state.pageCount;
  }

  /* ---------- steps ---------- */
  function showStep(step, focus, keepErrors) {
    currentStep = clamp(step, 1, 5);
    $$(".step-panel").forEach(function (panel) {
      panel.classList.toggle("is-active", Number(panel.getAttribute("data-step")) === currentStep);
    });
    $$("[data-seg]").forEach(function (seg) {
      var n = Number(seg.getAttribute("data-seg"));
      seg.classList.toggle("is-done", n < currentStep);
      seg.classList.toggle("is-active", n === currentStep);
    });
    $$("[data-label]").forEach(function (lab) {
      lab.classList.toggle("is-active", Number(lab.getAttribute("data-label")) === currentStep);
    });
    var back = document.getElementById("step-back");
    var next = document.getElementById("step-next");
    if (back) back.hidden = currentStep === 1;
    if (next) {
      next.hidden = currentStep === 5;
      next.innerHTML = (currentStep === 4 ? "Review quote" : "Continue") + ' <i data-lucide="arrow-right" class="h-4 w-4"></i>';
    }
    var announce = document.getElementById("step-announce");
    if (announce) announce.textContent = "Step " + currentStep + " of 5: " + STEP_NAMES[currentStep - 1];
    if (!keepErrors) clearErrors();
    saveDraft();
    if (focus) {
      var panel = $('.step-panel[data-step="' + currentStep + '"]');
      var head = panel ? $("h2", panel) : null;
      var app = document.getElementById("quote-app");
      if (app) window.scrollTo({ top: window.scrollY + app.getBoundingClientRect().top - 96, behavior: reduced ? "auto" : "smooth" });
      if (head) window.setTimeout(function () { head.focus({ preventScroll: true }); }, 180);
    }
    if (window.lucide) lucide.createIcons();
  }

  function clearErrors() {
    var box = document.getElementById("quote-error");
    if (box) { box.classList.remove("is-on"); box.innerHTML = ""; }
    $$(".field.is-invalid").forEach(function (f) { f.classList.remove("is-invalid"); });
  }

  function showErrors(messages) {
    var box = document.getElementById("quote-error");
    if (!box) return;
    box.innerHTML = "<strong>Please check the following</strong><ul class='mt-1.5 list-disc pl-5'>" +
      messages.map(function (m) { return "<li>" + esc(m) + "</li>"; }).join("") + "</ul>";
    box.classList.add("is-on");
    box.setAttribute("tabindex", "-1");
    box.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "center" });
    box.focus({ preventScroll: true });
  }

  function markField(id) {
    var input = document.getElementById(id);
    if (!input) return;
    var field = input.closest(".field");
    if (field) field.classList.add("is-invalid");
  }

  function validPhone(value) {
    var digits = String(value).replace(/[\s()\-.]/g, "");
    return /^(?:\+?88)?01[3-9]\d{8}$/.test(digits);
  }
  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }
  function validWebsite(value) {
    var v = value.trim();
    if (!v) return true;
    if (!/^https?:\/\//i.test(v)) v = "https://" + v;
    try {
      var u = new URL(v);
      return u.hostname.indexOf(".") > -1 && !/\s/.test(v);
    } catch (err) { return false; }
  }

  function validateStep(step) {
    clearErrors();
    var messages = [];

    if (step === 1) {
      if (!state.services.length) messages.push("Choose at least one service.");
    }

    if (step === 2) {
      if (!findType(state.projectType)) messages.push("Choose the type of project.");
      if (!state.pageCount || state.pageCount < 1) messages.push("Add how many pages or screens you need.");
      if (!findContent(state.contentReady)) messages.push("Tell us whether your content is ready.");
    }

    if (step === 3) {
      if (!findTimeline(state.timeline)) messages.push("Choose a timeline.");
      if (state.budgetMin >= state.budgetMax) messages.push("Choose a valid budget range.");
    }

    if (step === 4) {
      if (!state.name) { messages.push("Add your name."); markField("q-name"); }
      if (!state.phone) { messages.push("Add your phone number."); markField("q-phone"); }
      else if (!validPhone(state.phone)) { messages.push("Add a valid Bangladeshi mobile number, for example 01712 345 678."); markField("q-phone"); }
      if (state.email && !validEmail(state.email)) { messages.push("Add a valid email address, or leave it blank."); markField("q-email"); }
      if (state.website && !validWebsite(state.website)) { messages.push("Add a full website address, for example kinetic.studio."); markField("q-website"); }
    }

    if (step === 5) {
      if (!state.agree) messages.push("Tick the box to agree to the privacy policy and terms before sending.");
    }

    if (messages.length) {
      showErrors(messages);
      return false;
    }
    return true;
  }

  /* ---------- WhatsApp message ---------- */
  function buildMessage(ref) {
    var chosen = state.services.map(findService).filter(Boolean);
    var type = findType(state.projectType);
    var timeline = findTimeline(state.timeline);
    var content = findContent(state.contentReady);
    var features = state.features.map(findFeature).filter(Boolean);
    var est = estimate();
    var lines = [];

    lines.push("✨ PROJECT QUOTE REQUEST — Ref: " + ref);

    var person = state.name || "Website visitor";
    if (state.company) person += " — " + state.company;
    var contact = "👤 " + person;
    if (state.phone) contact += " · 📞 " + state.phone;
    if (state.email) contact += " · ✉️ " + state.email;
    lines.push(contact);

    if (state.website) lines.push("🌐 Website: " + state.website);

    lines.push("🛠️ Services: " + (chosen.length ? chosen.map(function (s) { return s.name; }).join(", ") : "Not selected"));

    var details = [];
    if (type) details.push(type.name);
    details.push(state.pageCount + " " + unitLabel());
    if (features.length) details.push(features.map(function (f) { return f.name; }).join(", "));
    if (content) details.push("content ready: " + content.name.toLowerCase());
    lines.push("📄 Details: " + details.join(", "));

    if (timeline) lines.push("⏱️ Timeline: " + timeline.name + " · " + timeline.desc);
    lines.push("💰 Budget: " + moneyRange(state.budgetMin, state.budgetMax));
    lines.push("📊 Estimate shown: " + moneyRange(est.low, est.high) + " (estimate only)");
    lines.push("Time: " + window.KS.formatDate(new Date()));

    var text = lines.join("\n");
    if (text.length > 1780) text = text.slice(0, 1777) + "…";
    return text;
  }

  function success(ref, url) {
    submitted = true;
    window.KS.safeRemove(KEYS.quoteDraft);
    var layout = document.getElementById("quote-layout");
    var stepper = document.getElementById("quote-stepper");
    var head = document.getElementById("quote-intro");
    var done = document.getElementById("quote-success");
    if (layout) layout.hidden = true;
    if (stepper) stepper.hidden = true;
    if (head) head.hidden = true;
    if (done) done.classList.add("is-on");
    var refEl = document.getElementById("success-ref");
    if (refEl) refEl.textContent = ref;
    var link = document.getElementById("success-wa");
    if (link) link.href = url;
    document.title = "Quote sent — Kinetic";
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
    var title = document.getElementById("success-title");
    if (title) title.focus({ preventScroll: true });
    if (window.lucide) lucide.createIcons();
  }

  /* ---------- submit ---------- */
  function submit() {
    if (!validateStep(4)) { showStep(4, true, true); return; }
    if (!validateStep(5)) return;

    var type = findType(state.projectType);
    var timeline = findTimeline(state.timeline);
    var content = findContent(state.contentReady);
    var est = estimate();
    var chosen = state.services.map(findService).filter(Boolean);
    var features = state.features.map(findFeature).filter(Boolean);
    var ref = window.KS.makeRef();
    var text = buildMessage(ref);
    var url = window.KS.waLink(text);

    var record = {
      id: ref,
      at: new Date().toISOString(),
      name: state.name,
      company: state.company,
      phone: state.phone,
      email: state.email,
      website: state.website,
      services: chosen.map(function (s) { return s.name; }),
      projectType: type ? type.name : "",
      pages: state.pageCount,
      features: features.map(function (f) { return f.name; }),
      timeline: timeline ? timeline.name + " · " + timeline.desc : "",
      contentReady: content ? content.name : "",
      budget: [state.budgetMin, state.budgetMax],
      estimate: [est.low, est.high],
      status: "sent-to-whatsapp"
    };
    var history = window.KS.safeGet(KEYS.history, []);
    if (!Array.isArray(history)) history = [];
    history.unshift(record);
    window.KS.safeSet(KEYS.history, history.slice(0, 20));

    if (document.getElementById("save-details") && document.getElementById("save-details").checked) {
      saveContact({
        name: state.name, company: state.company, phone: state.phone,
        email: state.email, website: state.website, savedAt: record.at
      });
    }

    var btn = document.getElementById("quote-send");
    if (btn) {
      btn.disabled = true;
      btn.classList.add("is-loading");
      btn.setAttribute("aria-busy", "true");
      btn.innerHTML = '<span class="spinner" aria-hidden="true"></span> Opening WhatsApp…';
    }
    var win = null;
    try { win = window.open(url, "_blank"); } catch (err) {}
    if (win) win.opener = null;
    window.setTimeout(function () {
      if (btn) {
        btn.disabled = false;
        btn.classList.remove("is-loading");
        btn.removeAttribute("aria-busy");
        btn.innerHTML = 'Send on WhatsApp <i data-lucide="message-circle" class="h-4 w-4"></i>';
        if (window.lucide) lucide.createIcons();
      }
    }, 900);

    success(ref, url);
    window.KS.toast(win ? "WhatsApp opened with your brief" : "Your brief is ready. Tap Open WhatsApp again.");
  }

  /* ---------- field reading ---------- */
  function readFields() {
    var get = function (id) { var el = document.getElementById(id); return el ? el.value.trim() : ""; };
    state.name = get("q-name");
    state.company = get("q-company");
    state.phone = get("q-phone");
    state.email = get("q-email");
    state.website = get("q-website");
  }

  function readBudget() {
    var min = document.getElementById("budget-min");
    var max = document.getElementById("budget-max");
    if (!min || !max) return;
    var step = Q.budgetStep;
    var a = clamp(Number(min.value), Q.budgetMin, Q.budgetMax);
    var b = clamp(Number(max.value), Q.budgetMin, Q.budgetMax);
    if (a > b - step) a = b - step;
    if (b < a + step) b = a + step;
    state.budgetMin = a;
    state.budgetMax = b;
    updateBudgetUI();
  }

  function syncPicked(target) {
    if (!target || !target.closest) return;
    var label = target.closest(".option-card");
    if (label) label.classList.toggle("is-picked", !!target.checked);
  }

  function showSavedStrip() {
    var strip = document.getElementById("saved-strip");
    var cards = document.getElementById("saved-contacts");
    if (!strip || !cards) return;
    if (!savedContacts.length) {
      strip.hidden = true;
      cards.hidden = true;
      cards.innerHTML = "";
      return;
    }
    strip.hidden = false;
    cards.hidden = false;
    var label = document.getElementById("saved-name");
    if (label) label.textContent = savedContacts.length + (savedContacts.length === 1 ? " saved contact" : " saved contacts");
    cards.innerHTML = savedContacts.map(function (c, i) {
      var meta = [c.phone, c.email].filter(Boolean).map(esc).join(" · ");
      return '<div class="saved-contact">' +
        '<button type="button" class="saved-contact__pick" data-use-contact="' + i + '" aria-label="Use details for ' + esc(c.name) + '">' +
          "<strong>" + esc(c.name) + "</strong>" +
          "<span>" + esc(c.company || "Individual") + "</span>" +
          '<span class="saved-contact__meta">' + (meta || "No phone or email saved") + "</span>" +
          '<em>Use this <i data-lucide="arrow-up-right" class="h-3 w-3"></i></em>' +
        "</button>" +
        '<button type="button" class="saved-contact__drop" data-drop-contact="' + i + '" aria-label="Remove ' + esc(c.name) + ' from saved contacts"><i data-lucide="x" class="h-3.5 w-3.5"></i></button>' +
      "</div>";
    }).join("");
    if (window.lucide) lucide.createIcons();
  }

  /* ---------- init ---------- */
  function init() {
    var draft = loadDraft();
    if (draft) {
      Object.keys(draft).forEach(function (k) { state[k] = draft[k]; });
    }
    savedContacts = loadContacts();
    applyContact(savedContacts[0]);

    var params = new URLSearchParams(window.location.search);
    var serviceParam = params.get("service");
    var packageParam = params.get("package");
    var presetNote = document.getElementById("quote-preset-note");
    var presetText = presetNote ? presetNote.querySelector("[data-preset-text]") : null;
    var presetMessage = "";
    var requestedService = serviceParam ? findService(serviceParam) : null;

    if (requestedService) {
      if (state.services.indexOf(requestedService.id) === -1) state.services.push(requestedService.id);
      presetMessage = "Started with " + requestedService.name + " from the link you clicked. Add or remove anything below.";
    } else if (packageParam) {
      var requestedPackage = AGENCY.packages.filter(function (p) { return p.id === packageParam; })[0];
      var packagePresets = { starter: ["branding"], growth: ["branding", "web"] };
      var presetIds = packagePresets[packageParam];
      if (requestedPackage && presetIds) {
        presetIds.forEach(function (id) {
          if (state.services.indexOf(id) === -1) state.services.push(id);
        });
        var presetNames = presetIds.map(function (id) { var s = findService(id); return s ? s.name : id; });
        presetMessage = "You came from the " + requestedPackage.name + " package. We added " + presetNames.join(" and ") + ". Adjust anything below.";
      }
    }

    if (presetMessage && presetNote && presetText) {
      presetText.textContent = presetMessage;
      presetNote.hidden = false;
    }
    if (presetNote) {
      presetNote.addEventListener("click", function (e) {
        if (e.target.closest("[data-preset-dismiss]")) presetNote.hidden = true;
      });
    }

    renderServices();
    renderTypes();
    renderFeatures();
    renderContent();
    renderTimelines();
    renderBudgetChips();

    var fields = { "q-name": "name", "q-company": "company", "q-phone": "phone", "q-email": "email", "q-website": "website" };
    Object.keys(fields).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.value = state[fields[id]] || "";
    });
    var count = document.getElementById("page-count");
    if (count) { count.value = state.pageCount; count.max = String(Q.pageCap); }
    var min = document.getElementById("budget-min");
    var max = document.getElementById("budget-max");
    [min, max].forEach(function (input) {
      if (!input) return;
      input.min = String(Q.budgetMin);
      input.max = String(Q.budgetMax);
      input.step = String(Q.budgetStep);
    });
    if (min) min.value = state.budgetMin;
    if (max) max.value = state.budgetMax;
    var save = document.getElementById("save-details");
    if (save) save.checked = true;

    showSavedStrip();
    updateAll();
    showStep(draft ? draft.step : 1, false);

    if (draft && (draft.services.length || draft.projectType || draft.name)) {
      window.setTimeout(function () { window.KS.toast("Draft restored. Pick up where you left off."); }, 450);
    }

    var form = document.getElementById("quote-form");
    form.addEventListener("change", function (e) {
      var t = e.target;
      if (t.name === "services") {
        state.services = $$('input[name="services"]:checked', form).map(function (i) { return i.value; });
        syncPicked(t);
      } else if (t.name === "features") {
        state.features = $$('input[name="features"]:checked', form).map(function (i) { return i.value; });
        syncPicked(t);
      } else if (t.name === "projectType") {
        state.projectType = t.value;
        $$('input[name="projectType"]', form).forEach(syncPicked);
      } else if (t.name === "contentReady") {
        state.contentReady = t.value;
        $$('input[name="contentReady"]', form).forEach(syncPicked);
      } else if (t.name === "timeline") {
        state.timeline = t.value;
        $$('input[name="timeline"]', form).forEach(syncPicked);
      } else if (t.id === "agree") {
        state.agree = t.checked;
      }
      updateAll();
      scheduleSave();
    });

    form.addEventListener("input", function (e) {
      var t = e.target;
      if (t.id === "page-count") {
        state.pageCount = clamp(Number(t.value) || 1, 1, Q.pageCap);
        t.value = state.pageCount;
      } else if (t.id === "budget-min" || t.id === "budget-max") {
        readBudget();
      } else if (t.matches && t.matches("input[type=text], input[type=tel], input[type=email], input[type=url]")) {
        readFields();
      }
      updateAll();
      scheduleSave();
    });

    document.getElementById("page-dec").addEventListener("click", function () {
      state.pageCount = clamp(state.pageCount - 1, 1, Q.pageCap);
      updateAll();
      scheduleSave();
    });
    document.getElementById("page-inc").addEventListener("click", function () {
      state.pageCount = clamp(state.pageCount + 1, 1, Q.pageCap);
      updateAll();
      scheduleSave();
    });

    document.getElementById("budget-chips").addEventListener("click", function (e) {
      var chip = e.target.closest("[data-b-min]");
      if (!chip) return;
      state.budgetMin = Number(chip.getAttribute("data-b-min"));
      state.budgetMax = Number(chip.getAttribute("data-b-max"));
      updateAll();
      scheduleSave();
    });

    document.getElementById("step-next").addEventListener("click", function () {
      if (!validateStep(currentStep)) return;
      showStep(currentStep + 1, true);
    });
    document.getElementById("step-back").addEventListener("click", function () {
      showStep(currentStep - 1, true);
    });

    document.addEventListener("click", function (e) {
      var edit = e.target.closest("[data-edit-step]");
      if (edit) showStep(Number(edit.getAttribute("data-edit-step")), true);
    });

    var clearBtn = document.getElementById("clear-saved");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        window.KS.safeRemove(KEYS.client);
        savedContacts = [];
        state.name = ""; state.company = ""; state.phone = ""; state.email = ""; state.website = "";
        ["q-name", "q-company", "q-phone", "q-email", "q-website"].forEach(function (id) {
          var el = document.getElementById(id);
          if (el) el.value = "";
        });
        showSavedStrip();
        updateAll();
        saveDraft();
        window.KS.toast("Saved details cleared from this browser.");
      });
    }

    document.addEventListener("click", function (e) {
      var use = e.target.closest("[data-use-contact]");
      if (use) {
        var contact = savedContacts[Number(use.getAttribute("data-use-contact"))];
        if (contact) {
          applyContact(contact, true);
          updateAll();
          saveDraft();
          window.KS.toast("Contact filled.");
          var name = document.getElementById("q-name");
          if (name) name.focus({ preventScroll: true });
        }
        return;
      }
      var drop = e.target.closest("[data-drop-contact]");
      if (drop) {
        removeContact(Number(drop.getAttribute("data-drop-contact")));
        window.KS.toast("Saved contact removed.");
      }
    });

    var send = document.getElementById("quote-send");
    if (send) {
      send.addEventListener("click", function () {
        readFields();
        if (currentStep !== 5) { showStep(5, true); return; }
        submit();
      });
    }

    var continueBtn = document.getElementById("success-continue");
    if (continueBtn) {
      continueBtn.addEventListener("click", function (e) {
        e.preventDefault();
        window.location.href = "/";
      });
    }

    if (window.lucide) lucide.createIcons();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

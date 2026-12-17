/* ============================================================
   KINETIC — OWNER CONFIG
   Edit only this file to rebrand the theme.
   Everything else reads from CONFIG: name, WhatsApp number,
   contact details, reference prefix, currency, storage keys,
   quote pricing rules and policy dates.
   ============================================================ */

const CONFIG = {
  agencyName: "Kinetic",
  agencyLegalName: "Kinetic Studio Ltd.",
  refPrefix: "QT",

  // International format, no plus sign and no spaces.
  whatsappNumber: "8801817807594",
  phoneDisplay: "+880 1817 807594",
  email: "hello@kinetic.studio",
  careersEmail: "careers@kinetic.studio",
  address: "House 18, Road 7, Block C, Banani, Dhaka 1213",
  hours: "Sunday to Thursday, 10am–7pm",
  currency: "৳",

  socials: {
    facebook: "https://www.facebook.com/",
    instagram: "https://www.instagram.com/",
    youtube: "https://www.youtube.com/",
    tiktok: "https://www.tiktok.com/",
    whatsapp: "https://wa.me/8801817807594"
  },

  // Keep these in sync with the tiny inline theme script in each page.
  storageKeys: {
    theme: "ag.theme.v1",
    quoteDraft: "ag.quoteDraft.v1",
    client: "ag.client.v1",
    history: "ag.history.v1",
    recent: "ag.recent.v1",
    bubbleTip: "ag.bubbleTip.v1"
  },

  /* Quote estimate rules. The estimate is a range only; the studio
     confirms the final price after a call. */
  quote: {
    budgetMin: 50000,
    budgetMax: 1000000,
    budgetStep: 25000,
    rangeLowFactor: 0.9,
    rangeHighFactor: 1.15,
    roundTo: 5000,
    contentSupport: { yes: 0, partly: 0.08, no: 0.15 },
    perUnit: { newbrand: 5000, website: 9000, app: 16000, campaign: 6000, retainer: 4000 },
    pageCap: 200,
    estimateNote: "This is an indicative range, not a fixed quotation. Scope, content and timeline are confirmed on a 30-minute call."
  },

  policy: {
    updated: "12 November 2026",
    depositPercent: 40,
    revisionRounds: 3
  }
};

// Keep the WhatsApp social link in step with the number above.
CONFIG.socials.whatsapp = "https://wa.me/" + CONFIG.whatsappNumber;

window.CONFIG = CONFIG;

/* ---------- shared helpers (no need to edit below) ---------- */
window.KS = (function () {
  "use strict";

  function money(value) {
    var n = Math.round(Number(value) || 0);
    if (n === 0) return CONFIG.currency + "0";
    var sign = n < 0 ? "−" : "";
    var s = String(Math.abs(n));
    if (s.length <= 3) return sign + CONFIG.currency + s;
    var last3 = s.slice(-3);
    var rest = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    return sign + CONFIG.currency + rest + "," + last3;
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function pad(n) { return String(n).padStart(2, "0"); }

  function makeRef() {
    var d = new Date();
    var stamp = String(d.getFullYear()).slice(-2) + pad(d.getMonth() + 1) + pad(d.getDate());
    var alphabet = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";
    var tail = "";
    for (var i = 0; i < 4; i += 1) {
      tail += alphabet.charAt(Math.floor(Math.random() * alphabet.length));
    }
    return CONFIG.refPrefix + "-" + stamp + "-" + tail;
  }

  function formatDate(date) {
    var d = date instanceof Date ? date : new Date(date);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-GB", {
      day: "2-digit", month: "short", year: "numeric",
      hour: "numeric", minute: "2-digit", hour12: true
    });
  }

  function waLink(text) {
    return "https://wa.me/" + CONFIG.whatsappNumber + "?text=" + encodeURIComponent(text || "");
  }

  function waHello() {
    return waLink("Hi " + CONFIG.agencyName + ", I want to discuss a project.");
  }

  function safeGet(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function safeSet(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (err) { return false; }
  }

  function safeRemove(key) {
    try { localStorage.removeItem(key); } catch (err) {}
  }

  return {
    money: money,
    esc: esc,
    pad: pad,
    makeRef: makeRef,
    formatDate: formatDate,
    waLink: waLink,
    waHello: waHello,
    safeGet: safeGet,
    safeSet: safeSet,
    safeRemove: safeRemove
  };
})();

/* ------------------------------------------------------------------
   Catholic Student Games — lightweight page-view + presence beacon.
   Loaded by nav.js on every page. No cookies, no personal data:
   only an anonymous random id kept in localStorage.
   ------------------------------------------------------------------ */
(function () {
  "use strict";

  var API_BASE = "https://catholic-game-students.njoy-9a7.workers.dev";
  var STORAGE_KEY = "csg_vid";
  var HEARTBEAT_MS = 30000;
  var VISIBLE_MS = 60000;

  function getVisitorId() {
    try {
      var id = localStorage.getItem(STORAGE_KEY);
      if (!id) {
        id = (window.crypto && crypto.randomUUID)
          ? crypto.randomUUID()
          : "v-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(STORAGE_KEY, id);
      }
      return id;
    } catch (e) {
      return "anon";
    }
  }

  var visitorId = getVisitorId();

  function post(path, body, keepalive) {
    try {
      return fetch(API_BASE + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        keepalive: !!keepalive,
        mode: "cors"
      }).catch(function () { /* offline / blocked — silently ignore */ });
    } catch (e) { /* ignore */ }
  }

  // ---- 1. page view ------------------------------------------------
  post("/api/track", {
    visitorId: visitorId,
    path: location.pathname,
    host: location.hostname,
    referrer: document.referrer || "",
    screen: (window.screen && window.screen.width) ? screen.width + "x" + screen.height : ""
  });

  // ---- 2. presence heartbeat ---------------------------------------
  var lastBeat = 0;
  function beat() {
    var now = Date.now();
    if (now - lastBeat < HEARTBEAT_MS - 5000) return;
    lastBeat = now;
    post("/api/presence", { visitorId: visitorId, path: location.pathname, host: location.hostname }, true);
  }
  beat();
  setInterval(function () { if (document.visibilityState !== "hidden") beat(); }, HEARTBEAT_MS);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") beat();
  });

  // ---- 3. stats pill (index.html only) ------------------------------
  function fmt(n) { return Number(n).toLocaleString("en-US"); }

  function fillStats(d) {
    var views = document.getElementById("viewCount");
    var online = document.getElementById("onlineCount");
    if (views && typeof d.totalViews === "number") views.textContent = fmt(d.totalViews);
    if (online && typeof d.onlineNow === "number") online.textContent = fmt(d.onlineNow);
  }

  function renderStats() {
    var el = document.getElementById("visitorStats");
    if (!el) return;
    fetch(API_BASE + "/api/stats", { mode: "cors" })
      .then(function (r) { return r.json(); })
      .then(fillStats)
      .catch(function () { /* leave the placeholder values */ });
  }

  // nav.js may inject track.js after the DOM is parsed, so wait for the pill.
  function startStatsPill() {
    if (!document.getElementById("visitorStats")) return;
    renderStats();
    setInterval(renderStats, VISIBLE_MS);
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startStatsPill);
  } else {
    startStatsPill();
  }

  window.__csgTrack = { visitorId: visitorId, beat: beat };
})();

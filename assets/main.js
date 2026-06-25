/* ============================================================
   LINK-HUB TEMPLATE — Interactions (vanilla JS, no build step)
   ------------------------------------------------------------
   1. Floating background particles
   2. Before / After drag-to-compare sliders
   3. Modal open/close (e.g. contact / mailing address)
   4. Copy-to-clipboard buttons
   ============================================================ */
(function () {
  "use strict";

  /* ---------- 1. PARTICLES -------------------------------- */
  function initParticles() {
    var host = document.getElementById("particles");
    if (!host) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    var COUNT = 26;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < COUNT; i++) {
      var s = document.createElement("span");
      var size = (1 + Math.random() * 2.5).toFixed(2);
      s.style.left = (Math.random() * 100).toFixed(2) + "%";
      s.style.width = size + "px";
      s.style.height = size + "px";
      s.style.animationDuration = (12 + Math.random() * 18).toFixed(1) + "s";
      s.style.animationDelay = (-Math.random() * 20).toFixed(1) + "s";
      s.style.setProperty("--po", (0.2 + Math.random() * 0.3).toFixed(2));
      frag.appendChild(s);
    }
    host.appendChild(frag);
  }

  /* ---------- 2. BEFORE / AFTER SLIDERS ------------------- */
  function initBeforeAfter() {
    var sliders = document.querySelectorAll(".ba");
    sliders.forEach(function (ba) {
      var before = ba.querySelector(".ba-before");
      var line = ba.querySelector(".ba-line");
      if (!before || !line) return;
      var dragging = false;

      function setPosition(clientX) {
        var rect = ba.getBoundingClientRect();
        var pct = ((clientX - rect.left) / rect.width) * 100;
        pct = Math.max(0, Math.min(100, pct));
        before.style.clipPath = "inset(0 " + (100 - pct) + "% 0 0)";
        line.style.left = pct + "%";
      }

      ba.addEventListener("pointerdown", function (e) {
        dragging = true;
        ba.setPointerCapture && ba.setPointerCapture(e.pointerId);
        setPosition(e.clientX);
      });
      ba.addEventListener("pointermove", function (e) {
        if (dragging) setPosition(e.clientX);
      });
      window.addEventListener("pointerup", function () {
        dragging = false;
      });
    });
  }

  /* ---------- 3. MODALS ----------------------------------- */
  /* Trigger:  <button data-modal-open="contact"> ... </button>
     Modal:    <div class="modal-overlay" id="contact" hidden> ... </div>
     Close:    any element with [data-modal-close] inside, or click on overlay, or Esc */
  function initModals() {
    var openEls = document.querySelectorAll("[data-modal-open]");
    var lastOpen = null;

    function open(id) {
      var m = document.getElementById(id);
      if (!m) return;
      m.hidden = false;
      lastOpen = m;
    }
    function close(m) {
      if (m) m.hidden = true;
      lastOpen = null;
    }

    openEls.forEach(function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        open(el.getAttribute("data-modal-open"));
      });
    });

    document.querySelectorAll(".modal-overlay").forEach(function (overlay) {
      overlay.addEventListener("click", function (e) {
        // close when clicking the dim backdrop or an explicit close control
        if (e.target === overlay || e.target.closest("[data-modal-close]")) {
          close(overlay);
        }
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lastOpen) close(lastOpen);
    });
  }

  /* ---------- 4. COPY TO CLIPBOARD ------------------------ */
  /* <button class="copy-btn" data-copy="text to copy">Copy</button> */
  function initCopy() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy");
        var done = function () {
          var original = btn.textContent;
          btn.textContent = "COPIED ✓";
          btn.classList.add("copied");
          setTimeout(function () {
            btn.textContent = original;
            btn.classList.remove("copied");
          }, 1600);
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, done);
        } else {
          done();
        }
      });
    });
  }

  /* ---------- INIT ---------------------------------------- */
  function init() {
    initParticles();
    initBeforeAfter();
    initModals();
    initCopy();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

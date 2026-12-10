/* =========================================================
   PORTFOLIO INTERACTIVITY (Vanilla JavaScript)
   - Mobile navigation toggle
   - Accessible project detail modal
   - Dynamic footer year
   No trackers, cookies, or external dependencies.
   ========================================================= */

(function () {
  "use strict";

  // 1. Update footer copyright year automatically
  var yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Mobile Navigation Toggle
  var navToggle = document.querySelector(".nav-toggle");
  var primaryNav = document.getElementById("primary-nav");

  function closeMobileNav() {
    if (!navToggle || !primaryNav) return;
    primaryNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", function () {
      var isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    // Close mobile menu when a navigation link is selected
    primaryNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMobileNav);
    });
  }

  // 3. Accessible Project Detail Modal
  var modal = document.getElementById("project-modal");
  var modalTitle = document.getElementById("modal-title");
  var modalBody = document.getElementById("modal-body");
  var modalCloseBtn = document.getElementById("modal-close-btn");
  var lastFocusedTrigger = null;

  function openProjectModal(sourceId, titleText, triggerEl) {
    if (!modal || !modalTitle || !modalBody) return;

    var sourceContainer = document.getElementById(sourceId);
    if (!sourceContainer) return;

    lastFocusedTrigger = triggerEl || document.activeElement;

    // Clear previous modal content and clone verified HTML nodes
    modalBody.innerHTML = "";
    Array.prototype.forEach.call(sourceContainer.childNodes, function (node) {
      modalBody.appendChild(node.cloneNode(true));
    });

    modalTitle.textContent = titleText || "Project Details";
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (modalBody) {
      modalBody.innerHTML = "";
    }
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  // Open modal on "View Project" button click
  document.querySelectorAll("[data-modal-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var targetId = btn.getAttribute("data-modal-open");
      var title = btn.getAttribute("data-modal-title");
      openProjectModal(targetId, title, btn);
    });
  });

  // Close modal via close button or backdrop click
  document.querySelectorAll("[data-modal-close]").forEach(function (el) {
    el.addEventListener("click", closeProjectModal);
  });

  // Close modal or mobile nav on Escape key
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (modal && !modal.hidden) {
        closeProjectModal();
      } else if (primaryNav && primaryNav.classList.contains("is-open")) {
        closeMobileNav();
        if (navToggle) navToggle.focus();
      }
    }
  });
})();
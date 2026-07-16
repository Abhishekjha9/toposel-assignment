/**
 * Bolly — landing page interactions
 * Vanilla JS only: the mobile nav toggle, and a hover-driven
 * camera-orbit nudge on the 3D product stage.
 */

(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ==========================================================================
     MOBILE NAV TOGGLE
     ========================================================================== */
  function initNavToggle() {
    const toggle = document.getElementById("navToggle");
    const pill = document.getElementById("navPill");
    if (!toggle || !pill) return;

    const closeNav = () => {
      toggle.setAttribute("aria-expanded", "false");
      pill.classList.remove("is-open");
    };

    const openNav = () => {
      toggle.setAttribute("aria-expanded", "true");
      pill.classList.add("is-open");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      isOpen ? closeNav() : openNav();
    });

    pill.addEventListener("click", (event) => {
      if (event.target.closest(".nav-pill__link")) closeNav();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeNav();
    });

    document.addEventListener("click", (event) => {
      const isInsideNav = event.target.closest(".navbar__nav");
      if (!isInsideNav) closeNav();
    });
  }

  /* ==========================================================================
     PRODUCT STAGE
     Nudges the 3D bottle's camera a few degrees on hover, on top of
     <model-viewer>'s own built-in drag-to-orbit camera-controls.
     ========================================================================== */
  function initProductStage() {
    const stage = document.getElementById("productStage");
    const bottle = document.getElementById("productBottle");
    if (!stage || !bottle || prefersReducedMotion) return;

    const handleEnter = () => {
      bottle.cameraOrbit = "18deg auto auto";
    };
    const handleLeave = () => {
      bottle.cameraOrbit = "0deg auto auto";
    };

    stage.addEventListener("pointerenter", handleEnter);
    stage.addEventListener("pointerleave", handleLeave);
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNavToggle();
    initProductStage();
  });
})();

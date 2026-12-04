/**
 * DeployPro – Modern Web Solutions
 * Vanilla JavaScript for navigation, animations, dynamic copyright,
 * smooth scrolling, and frontend-only contact form validation.
 */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initDynamicCopyrightYear();
    initNavbarScrollState();
    initMobileNavigation();
    initSmoothScrolling();
    initScrollReveal();
    initStatsCounter();
    initContactFormValidation();
  });

  /**
   * 1. Dynamically updates the copyright year in the footer.
   */
  function initDynamicCopyrightYear() {
    var yearElements = document.querySelectorAll("#current-year, [data-current-year]");
    var currentYear = new Date().getFullYear();

    yearElements.forEach(function (el) {
      el.textContent = String(currentYear);
    });
  }

  /**
   * 2. Adds elevated styling to the sticky navbar when scrolled.
   */
  function initNavbarScrollState() {
    var navbar = document.querySelector(".navbar");
    if (!navbar) return;

    function updateNavbar() {
      if (window.scrollY > 16) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }

    updateNavbar();
    window.addEventListener("scroll", updateNavbar, { passive: true });
  }

  /**
   * 3. Accessible mobile hamburger menu toggle & keyboard handling.
   */
  function initMobileNavigation() {
    var toggleBtn = document.getElementById("nav-toggle");
    var navMenu = document.getElementById("nav-menu");
    if (!toggleBtn || !navMenu) return;

    function setMenuOpen(isOpen) {
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
      navMenu.classList.toggle("is-open", isOpen);
    }

    toggleBtn.addEventListener("click", function () {
      var isCurrentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isCurrentlyOpen);
    });

    // Close menu when a navigation link or CTA button inside menu is clicked
    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    // Close menu on Escape key
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });

    // Reset menu state if resized back to desktop width
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768 && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  /**
   * 4. Smooth scrolling for same-page hash links with sticky header offset.
   */
  function initSmoothScrolling() {
    var anchors = document.querySelectorAll('a[href^="#"]');
    anchors.forEach(function (anchor) {
      anchor.addEventListener("click", function (event) {
        var targetId = anchor.getAttribute("href");
        if (!targetId || targetId === "#") return;

        var targetEl = document.querySelector(targetId);
        if (!targetEl) return;

        event.preventDefault();
        var navbar = document.querySelector(".navbar");
        var offset = navbar ? navbar.offsetHeight + 16 : 80;
        var targetTop = targetEl.getBoundingClientRect().top + window.pageYOffset - offset;

        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: "smooth"
        });
      });
    });
  }

  /**
   * 5. Scroll-triggered reveal animations using IntersectionObserver.
   */
  function initScrollReveal() {
    var revealEls = document.querySelectorAll(".reveal");
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px"
      }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * 6. Animated count-up for statistics (50+, 30+, 5+).
   */
  function initStatsCounter() {
    var statEls = document.querySelectorAll("[data-count-target]");
    if (!statEls.length) return;

    function animateValue(el) {
      var target = parseInt(el.getAttribute("data-count-target"), 10);
      var suffix = el.getAttribute("data-count-suffix") || "";
      if (isNaN(target)) return;

      var prefersReducedMotion =
        window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) {
        el.textContent = target + suffix;
        return;
      }

      var duration = 1200;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        var current = Math.round(eased * target);
        el.textContent = current + suffix;

        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = target + suffix;
        }
      }

      window.requestAnimationFrame(step);
    }

    if (!("IntersectionObserver" in window)) {
      statEls.forEach(animateValue);
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateValue(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    statEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /**
   * 7. Frontend-only Contact Form Validation & Demo Submission Handler.
   */
  function initContactFormValidation() {
    var form = document.getElementById("contact-form");
    if (!form) return;

    var nameInput = document.getElementById("contact-name");
    var emailInput = document.getElementById("contact-email");
    var subjectInput = document.getElementById("contact-subject");
    var messageInput = document.getElementById("contact-message");
    var successBanner = document.getElementById("form-success-banner");
    var submitterNameSpan = document.getElementById("submitted-user-name");

    var fields = [
      {
        input: nameInput,
        errorEl: document.getElementById("error-name"),
        validate: function (val) {
          if (!val.trim()) return "Please enter your full name.";
          if (val.trim().length < 2) return "Name must be at least 2 characters.";
          return "";
        }
      },
      {
        input: emailInput,
        errorEl: document.getElementById("error-email"),
        validate: function (val) {
          var trimmed = val.trim();
          if (!trimmed) return "Please enter your email address.";
          var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
          if (!emailRegex.test(trimmed)) return "Please enter a valid email address (e.g., name@company.com).";
          return "";
        }
      },
      {
        input: subjectInput,
        errorEl: document.getElementById("error-subject"),
        validate: function (val) {
          if (!val.trim()) return "Please enter a project or inquiry subject.";
          if (val.trim().length < 3) return "Subject must be at least 3 characters.";
          return "";
        }
      },
      {
        input: messageInput,
        errorEl: document.getElementById("error-message"),
        validate: function (val) {
          if (!val.trim()) return "Please describe your project or message.";
          if (val.trim().length < 10) return "Message should be at least 10 characters long.";
          return "";
        }
      }
    ];

    function validateField(fieldObj) {
      if (!fieldObj.input || !fieldObj.errorEl) return true;
      var errorMessage = fieldObj.validate(fieldObj.input.value);

      if (errorMessage) {
        fieldObj.input.classList.add("is-invalid");
        fieldObj.input.classList.remove("is-valid");
        fieldObj.input.setAttribute("aria-invalid", "true");
        fieldObj.errorEl.textContent = errorMessage;
        return false;
      } else {
        fieldObj.input.classList.remove("is-invalid");
        fieldObj.input.classList.add("is-valid");
        fieldObj.input.setAttribute("aria-invalid", "false");
        fieldObj.errorEl.textContent = "";
        return true;
      }
    }

    fields.forEach(function (fieldObj) {
      if (!fieldObj.input) return;

      fieldObj.input.addEventListener("blur", function () {
        validateField(fieldObj);
      });

      fieldObj.input.addEventListener("input", function () {
        if (fieldObj.input.classList.contains("is-invalid")) {
          validateField(fieldObj);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (successBanner) {
        successBanner.classList.remove("visible");
      }

      var isFormValid = true;
      var firstInvalidInput = null;

      fields.forEach(function (fieldObj) {
        var valid = validateField(fieldObj);
        if (!valid) {
          isFormValid = false;
          if (!firstInvalidInput) {
            firstInvalidInput = fieldObj.input;
          }
        }
      });

      if (!isFormValid) {
        if (firstInvalidInput) firstInvalidInput.focus();
        return;
      }

      // Frontend-only demonstration: display confirmation without network call
      if (submitterNameSpan && nameInput) {
        submitterNameSpan.textContent = nameInput.value.trim();
      }

      form.reset();
      fields.forEach(function (fieldObj) {
        if (fieldObj.input) {
          fieldObj.input.classList.remove("is-valid", "is-invalid");
          fieldObj.input.removeAttribute("aria-invalid");
        }
        if (fieldObj.errorEl) {
          fieldObj.errorEl.textContent = "";
        }
      });

      if (successBanner) {
        successBanner.classList.add("visible");
        successBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }
})();

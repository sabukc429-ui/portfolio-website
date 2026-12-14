/* ==========================================================================
   Sabu Khadka — portfolio behaviour
   Plain vanilla JavaScript. No dependencies.
   --------------------------------------------------------------------------
   EDIT YOUR DETAILS HERE — this is the single source of truth for the site.
   ========================================================================== */

const SITE = {
  // Replace with your real email address before launch.
  email: "sabukc429@gmail.com",

  // Replace each placeholder with your real profile URL.
  socials: {
    github: "https://github.com/sabukc429-ui",
    linkedin: "https://www.linkedin.com/in/your-username",
    instagram: "https://www.instagram.com/your-username",
  },
};

(function () {
  "use strict";

  var $ = function (selector, context) {
    return (context || document).querySelector(selector);
  };

  var $$ = function (selector, context) {
    return Array.prototype.slice.call((context || document).querySelectorAll(selector));
  };

  /* ------------------------------------------------------------------------
     Site details: email, social links, current year
     ------------------------------------------------------------------------ */

  function hydrateSiteDetails() {
    $$("[data-email-link]").forEach(function (link) {
      link.href = "mailto:" + SITE.email;
    });

    $$("[data-email-text]").forEach(function (element) {
      element.textContent = SITE.email;
    });

    $$("[data-social]").forEach(function (link) {
      var url = SITE.socials[link.getAttribute("data-social")];
      if (url) {
        link.href = url;
      } else {
        link.hidden = true;
      }
    });

    $$("[data-year]").forEach(function (element) {
      element.textContent = String(new Date().getFullYear());
    });
  }

  /* ------------------------------------------------------------------------
     Header state
     ------------------------------------------------------------------------ */

  function initHeader() {
    var header = $("[data-header]");
    if (!header) return;

    var update = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  /* ------------------------------------------------------------------------
     Mobile menu
     ------------------------------------------------------------------------ */

  function initMobileMenu() {
    var toggle = $(".menu-toggle");
    var menu = $("#mobile-menu");
    if (!toggle || !menu) return;

    var label = $(".menu-toggle-label", toggle);
    var isOpen = false;
    var menuLinks = $$("a[href]", menu);
    var pageRegions = $$("main, .site-footer, .skip-link");
    // DOM order: the close button comes before the links, so the focus trap
    // wraps from the last link back to the button and vice versa.
    var focusableItems = function () {
      return [toggle].concat(menuLinks);
    };

    function onKeydown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
        return;
      }

      if (event.key !== "Tab") return;

      var items = focusableItems();
      if (!items.length) return;

      var first = items[0];
      var last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    function openMenu() {
      isOpen = true;
      menu.inert = false;
      menu.classList.add("is-open");
      document.body.classList.add("menu-open");
      pageRegions.forEach(function (region) {
        region.inert = true;
      });
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
      if (label) label.textContent = "Close";

      // Wait one frame so the newly visible menu (visibility transition) can
      // accept focus, then move focus to the first link.
      window.requestAnimationFrame(function () {
        if (isOpen && menuLinks[0]) menuLinks[0].focus();
      });

      document.addEventListener("keydown", onKeydown);
    }

    function closeMenu(restoreFocus) {
      if (!isOpen) return;
      isOpen = false;
      menu.classList.remove("is-open");
      menu.inert = true;
      document.body.classList.remove("menu-open");
      pageRegions.forEach(function (region) {
        region.inert = false;
      });
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      if (label) label.textContent = "Menu";

      document.removeEventListener("keydown", onKeydown);

      if (restoreFocus !== false) {
        toggle.focus();
      }
    }

    toggle.addEventListener("click", function () {
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    $$("a", menu).forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu(false);
      });
    });

    var desktopQuery = window.matchMedia("(min-width: 901px)");
    var handleDesktop = function (event) {
      if (event.matches && isOpen) closeMenu(false);
    };

    if (desktopQuery.addEventListener) {
      desktopQuery.addEventListener("change", handleDesktop);
    } else if (desktopQuery.addListener) {
      desktopQuery.addListener(handleDesktop);
    }
  }

  /* ------------------------------------------------------------------------
     Scroll reveals
     ------------------------------------------------------------------------ */

  function initReveals() {
    var items = $$("[data-reveal]");
    if (!items.length) return;

    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    items.forEach(function (item) {
      var parent = item.parentElement;
      if (!parent) return;

      var siblings = Array.prototype.filter.call(parent.children, function (child) {
        return child.hasAttribute("data-reveal");
      });

      var index = siblings.indexOf(item);
      var delay = Math.min(index, 5) * 70;
      item.style.setProperty("--reveal-delay", delay + "ms");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    items.forEach(function (item) {
      observer.observe(item);
    });
  }

  /* ------------------------------------------------------------------------
     Project filters
     ------------------------------------------------------------------------ */

  function initProjectFilters() {
    var buttons = $$(".filter");
    var projects = $$(".project");
    var status = $("[data-filter-status]");

    if (!buttons.length || !projects.length) return;

    buttons.forEach(function (button) {
      button.addEventListener("click", function () {
        var filter = button.getAttribute("data-filter") || "all";
        var visibleCount = 0;

        buttons.forEach(function (other) {
          var active = other === button;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-pressed", active ? "true" : "false");
        });

        projects.forEach(function (project) {
          var show = filter === "all" || project.getAttribute("data-category") === filter;
          project.classList.remove("is-entering");

          if (show) {
            project.hidden = false;
            visibleCount += 1;
            // Restart the small entrance animation.
            void project.offsetWidth;
            project.classList.add("is-entering");
          } else {
            project.hidden = true;
          }
        });

        if (status) {
          var label = filter === "all" ? "" : filter + " ";
          status.textContent =
            "Showing " + visibleCount + " " + label + (visibleCount === 1 ? "project." : "projects.");
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact form validation
     ------------------------------------------------------------------------ */

  function initContactForm() {
    var form = $("[data-contact-form]");
    if (!form) return;

    // With JavaScript available we show our own messages; without it the
    // browser's native validation still protects the form.
    form.setAttribute("novalidate", "");

    var status = $("[data-form-status]");
    var submit = $("[data-submit]");
    var message = $("#message");
    var counter = $("[data-message-count]");

    var rules = {
      name: function (value) {
        if (!value) return "Please enter your name.";
        if (value.length < 2) return "Your name needs at least 2 characters.";
        return "";
      },
      email: function (value) {
        if (!value) return "Please enter your email address.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
          return "That email address doesn't look quite right.";
        }
        return "";
      },
      subject: function (value) {
        if (!value) return "Please add a subject.";
        if (value.length < 3) return "A slightly longer subject helps me reply well.";
        return "";
      },
      message: function (value) {
        if (!value) return "Please write a short message.";
        if (value.length < 20) return "A few more words, please — at least 20 characters.";
        return "";
      },
    };

    var fields = ["name", "email", "subject", "message"].map(function (name) {
      var input = form.elements[name];
      if (!input) return null;
      return {
        name: name,
        input: input,
        field: input.closest(".field"),
        error: $('[data-error-for="' + name + '"]', form),
        touched: false,
      };
    }).filter(Boolean);

    function validateField(field, markTouched) {
      var value = field.input.value.trim();
      var messageText = rules[field.name](value);

      if (messageText) {
        field.input.setAttribute("aria-invalid", "true");
        if (field.field) {
          field.field.classList.add("has-error");
          field.field.classList.remove("is-valid");
        }
        if (field.error) field.error.textContent = messageText;
        return false;
      }

      field.input.removeAttribute("aria-invalid");
      if (field.field) {
        field.field.classList.remove("has-error");
        if (markTouched || value) field.field.classList.add("is-valid");
      }
      if (field.error) field.error.textContent = "";
      return true;
    }

    fields.forEach(function (field) {
      field.input.addEventListener("blur", function () {
        field.touched = true;
        validateField(field, true);
      });

      field.input.addEventListener("input", function () {
        if (field.field && field.field.classList.contains("has-error")) {
          validateField(field, false);
        }
        if (status && status.textContent) {
          status.textContent = "";
          status.classList.remove("is-success");
        }
      });
    });

    if (message && counter) {
      var updateCounter = function () {
        var max = message.getAttribute("maxlength") || "2000";
        counter.textContent = message.value.length + " / " + max;
      };
      updateCounter();
      message.addEventListener("input", updateCounter);
    }

    form.addEventListener("submit", function (event) {
      var firstInvalid = null;

      fields.forEach(function (field) {
        field.touched = true;
        var valid = validateField(field, true);
        if (!valid && !firstInvalid) firstInvalid = field.input;
      });

      if (firstInvalid) {
        event.preventDefault();

        if (status) {
          status.textContent = "Please check the highlighted fields and try again.";
          status.classList.remove("is-success");
        }

        firstInvalid.focus({ preventScroll: true });
        firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      // Valid: let the browser POST normally so Netlify receives the form data.
      if (status) {
        status.textContent = "Sending your message…";
        status.classList.remove("is-success");
      }
      if (submit) {
        submit.setAttribute("aria-busy", "true");
      }
    });
  }

  /* ------------------------------------------------------------------------
     Copy email address
     ------------------------------------------------------------------------ */

  function initCopyEmail() {
    var button = $("[data-copy-email]");
    if (!button) return;

    var status = $("[data-copy-status]");
    var timer = null;

    function announce(text) {
      if (status) status.textContent = text;
    }

    function resetButton() {
      timer = window.setTimeout(function () {
        button.textContent = "Copy";
        announce("");
      }, 2500);
    }

    function fallbackCopy(text) {
      var area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.top = "-9999px";
      document.body.appendChild(area);
      area.select();

      var copied = false;
      try {
        copied = document.execCommand("copy");
      } catch (error) {
        copied = false;
      }

      document.body.removeChild(area);
      return copied;
    }

    button.addEventListener("click", function () {
      if (timer) window.clearTimeout(timer);

      function done(success) {
        if (success) {
          button.textContent = "Copied";
          announce("Email address copied to clipboard.");
        } else {
          button.textContent = "Copy failed";
          announce("Could not copy automatically. Email: " + SITE.email);
        }
        resetButton();
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(SITE.email).then(
          function () {
            done(true);
          },
          function () {
            done(fallbackCopy(SITE.email));
          }
        );
      } else {
        done(fallbackCopy(SITE.email));
      }
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */

  function boot() {
    hydrateSiteDetails();
    initHeader();
    initMobileMenu();
    initReveals();
    initProjectFilters();
    initContactForm();
    initCopyEmail();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

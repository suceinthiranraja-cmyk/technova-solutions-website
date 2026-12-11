/**
 * TechNova Solutions — Core Frontend Scripts
 * Handles navigation, mobile menu, reveal animations, statistics counters,
 * service detail modals, project filtering, and contact form validation.
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     1. Sticky Navbar & Mobile Hamburger Menu
     -------------------------------------------------------------------------- */
  function initNavigation() {
    var navbar = document.querySelector('.tn-navbar');
    var toggleBtn = document.querySelector('.tn-nav-toggle');
    var mobileDrawer = document.querySelector('.tn-mobile-drawer');

    if (navbar) {
      var updateScrollState = function () {
        if (window.scrollY > 12) {
          navbar.classList.add('is-scrolled');
        } else {
          navbar.classList.remove('is-scrolled');
        }
      };
      updateScrollState();
      window.addEventListener('scroll', updateScrollState, { passive: true });
    }

    if (toggleBtn && mobileDrawer) {
      var closeMenu = function () {
        toggleBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.classList.remove('is-open');
      };

      var openMenu = function () {
        toggleBtn.setAttribute('aria-expanded', 'true');
        mobileDrawer.classList.add('is-open');
      };

      toggleBtn.addEventListener('click', function () {
        var isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
        if (isExpanded) {
          closeMenu();
        } else {
          openMenu();
        }
      });

      // Close drawer when clicking a navigation link inside it
      var mobileLinks = mobileDrawer.querySelectorAll('a');
      mobileLinks.forEach(function (link) {
        link.addEventListener('click', closeMenu);
      });

      // Close drawer on Escape key
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
          closeMenu();
          toggleBtn.focus();
        }
      });

      // Close drawer on outside click
      document.addEventListener('click', function (event) {
        if (
          mobileDrawer.classList.contains('is-open') &&
          !navbar.contains(event.target)
        ) {
          closeMenu();
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     2. Subtle Scroll Reveal
     -------------------------------------------------------------------------- */
  function initScrollReveal() {
    var items = document.querySelectorAll('.tn-reveal');
    if (!items.length) return;

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -32px 0px' }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     3. Company Statistics Counter Animation
     -------------------------------------------------------------------------- */
  function initStatsCounters() {
    var counters = document.querySelectorAll('[data-count-target]');
    if (!counters.length) return;

    var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var formatValue = function (val, suffix) {
      return Math.round(val) + (suffix || '');
    };

    var animateCounter = function (el) {
      var target = parseFloat(el.getAttribute('data-count-target'));
      var suffix = el.getAttribute('data-count-suffix') || '';

      if (isNaN(target)) return;

      if (prefersReduced) {
        el.textContent = formatValue(target, suffix);
        return;
      }

      var duration = 1200;
      var startTime = null;

      function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        // Ease-out cubic
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = formatValue(target * eased, suffix);
        if (progress < 1) {
          window.requestAnimationFrame(step);
        } else {
          el.textContent = formatValue(target, suffix);
        }
      }

      window.requestAnimationFrame(step);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    var statsObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach(function (el) {
      statsObserver.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     4. Services Page — "Learn More" Detail Modal
     -------------------------------------------------------------------------- */
  var SERVICE_CATALOG = {
    'web-development': {
      title: 'Web Development',
      badge: 'Full-Stack Web Engineering',
      summary:
        'High-performance corporate websites, customer portals, and scalable web applications engineered for speed, accessibility, and search visibility.',
      deliverables: [
        'Responsive frontend architecture with semantic HTML5 & modern CSS/JS',
        'Custom backend APIs, CMS integrations, and secure authentication',
        'Core Web Vitals optimization, technical SEO, and WCAG accessibility',
        'Automated CI/CD deployment and post-launch maintenance'
      ],
      stack: 'React, Next.js, TypeScript, Node.js, PostgreSQL, Bootstrap 5'
    },
    'mobile-app-development': {
      title: 'Mobile App Development',
      badge: 'iOS, Android & Cross-Platform',
      summary:
        'Intuitive, reliable mobile applications crafted for startups and enterprises to engage customers and streamline field operations.',
      deliverables: [
        'Cross-platform iOS & Android apps or native mobile builds',
        'Offline-first synchronization, push notifications, and secure payments',
        'Biometric login, real-time GPS tracking, and analytics telemetry',
        'App Store & Google Play release management'
      ],
      stack: 'Flutter, React Native, Swift, Kotlin, Firebase, REST & GraphQL'
    },
    'software-development': {
      title: 'Software Development',
      badge: 'Custom Enterprise & SaaS Systems',
      summary:
        'Tailored business software, ERP modules, and cloud-native SaaS platforms built around your exact operational workflows.',
      deliverables: [
        'Domain-driven system architecture and database modeling',
        'Multi-tenant SaaS platforms, CRM/ERP integrations, and billing workflows',
        'Role-based access control, audit logging, and security hardening',
        'Cloud migration and container orchestration on AWS or Azure'
      ],
      stack: 'Java, Python, .NET, Node.js, Docker, AWS, Azure, PostgreSQL'
    },
    'ui-ux-design': {
      title: 'UI/UX Design',
      badge: 'Product Strategy & Design Systems',
      summary:
        'Research-backed interfaces and reusable design systems that turn complex workflows into clear, delightful user experiences.',
      deliverables: [
        'Stakeholder discovery, user journey mapping, and information architecture',
        'Interactive wireframes, clickable prototypes, and usability testing',
        'Scalable Figma component libraries and developer handoff specs',
        'Conversion-focused landing page and dashboard redesigns'
      ],
      stack: 'Figma, Design Tokens, Interactive Prototyping, Accessibility Audits'
    },
    'digital-marketing': {
      title: 'Digital Marketing',
      badge: 'Growth, SEO & Performance',
      summary:
        'Data-driven digital growth campaigns designed to elevate brand authority, capture qualified leads, and improve conversion rates.',
      deliverables: [
        'Technical & on-page SEO audits with keyword architecture',
        'Search engine marketing (Google Ads) and LinkedIn B2B lead generation',
        'Conversion rate optimization (CRO) and landing page A/B testing',
        'Monthly analytics reporting tied to pipeline metrics'
      ],
      stack: 'Google Analytics 4, Search Console, SEMrush, Google Ads, Meta & LinkedIn'
    },
    'ai-chatbot-development': {
      title: 'AI & Chatbot Development',
      badge: 'Intelligent Automation & Assistants',
      summary:
        'Custom conversational AI assistants, RAG knowledge bots, and workflow automation that reduce support overhead and accelerate response times.',
      deliverables: [
        '24/7 website and WhatsApp customer support chatbots with human handoff',
        'Retrieval-Augmented Generation (RAG) over internal docs & catalogs',
        'Lead qualification assistants integrated with CRM pipelines',
        'Guardrails, evaluation benchmarks, and usage cost monitoring'
      ],
      stack: 'Python, OpenAI / LLM APIs, LangChain, Vector Databases, FastAPI'
    }
  };

  function initServiceModal() {
    var modalBackdrop = document.getElementById('serviceModal');
    if (!modalBackdrop) return;

    var titleEl = document.getElementById('serviceModalTitle');
    var badgeEl = document.getElementById('serviceModalBadge');
    var descEl = document.getElementById('serviceModalDesc');
    var listEl = document.getElementById('serviceModalDeliverables');
    var stackEl = document.getElementById('serviceModalStack');
    var ctaLink = document.getElementById('serviceModalCta');
    var closeBtn = modalBackdrop.querySelector('.tn-modal-close');
    var lastFocusedElement = null;

    var openServiceModal = function (serviceKey, triggerEl) {
      var data = SERVICE_CATALOG[serviceKey];
      if (!data) return;

      lastFocusedElement = triggerEl || document.activeElement;
      titleEl.textContent = data.title;
      badgeEl.textContent = data.badge;
      descEl.textContent = data.summary;
      stackEl.textContent = data.stack;

      listEl.innerHTML = '';
      data.deliverables.forEach(function (item) {
        var li = document.createElement('li');
        li.textContent = item;
        listEl.appendChild(li);
      });

      ctaLink.href = 'contact.html?service=' + encodeURIComponent(data.title);

      modalBackdrop.classList.add('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    };

    var closeServiceModal = function () {
      modalBackdrop.classList.remove('is-open');
      modalBackdrop.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    };

    var triggers = document.querySelectorAll('[data-service-trigger]');
    triggers.forEach(function (btn) {
      btn.addEventListener('click', function () {
        openServiceModal(btn.getAttribute('data-service-trigger'), btn);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeServiceModal);
    }

    modalBackdrop.addEventListener('click', function (event) {
      if (event.target === modalBackdrop) {
        closeServiceModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
        closeServiceModal();
      }
    });
  }

  /* --------------------------------------------------------------------------
     5. Projects Page — Category Filtering
     -------------------------------------------------------------------------- */
  function initProjectFilters() {
    var filterButtons = document.querySelectorAll('.tn-filter-btn[data-filter]');
    var projectItems = document.querySelectorAll('.tn-project-item[data-category]');
    var statusEl = document.getElementById('projectFilterStatus');

    if (!filterButtons.length || !projectItems.length) return;

    var applyFilter = function (category) {
      var visibleCount = 0;

      projectItems.forEach(function (item) {
        var itemCategories = (item.getAttribute('data-category') || '').split(',');
        var matches = category === 'all' || itemCategories.indexOf(category) !== -1;

        if (matches) {
          item.classList.remove('is-hidden');
          visibleCount += 1;
        } else {
          item.classList.add('is-hidden');
        }
      });

      if (statusEl) {
        var label = category === 'all' ? 'all categories' : category.replace(/-/g, ' ');
        statusEl.textContent =
          'Showing ' +
          visibleCount +
          (visibleCount === 1 ? ' project' : ' projects') +
          ' in ' +
          label +
          '.';
      }
    };

    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var selected = btn.getAttribute('data-filter');

        filterButtons.forEach(function (otherBtn) {
          var isSelected = otherBtn === btn;
          otherBtn.classList.toggle('is-active', isSelected);
          otherBtn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
        });

        applyFilter(selected);
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. Contact Page — Validation & Backend-Ready Submission Handler
     -------------------------------------------------------------------------- */
  function initContactForm() {
    var form = document.getElementById('contactForm');
    if (!form) return;

    var fullNameInput = document.getElementById('fullName');
    var emailInput = document.getElementById('emailAddress');
    var phoneInput = document.getElementById('phoneNumber');
    var serviceSelect = document.getElementById('serviceRequired');
    var messageInput = document.getElementById('projectMessage');
    var successBanner = document.getElementById('contactSuccessAlert');
    var successText = document.getElementById('contactSuccessText');

    // Pre-select service if passed via URL query (?service=Web%20Development)
    var params = new URLSearchParams(window.location.search);
    var requestedService = params.get('service');
    if (requestedService && serviceSelect) {
      Array.prototype.forEach.call(serviceSelect.options, function (opt) {
        if (opt.value.toLowerCase() === requestedService.toLowerCase()) {
          serviceSelect.value = opt.value;
        }
      });
    }

    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    var phoneRegex = /^[+]?[\d\s().-]{7,20}$/;

    var setFieldState = function (input, errorMessage) {
      var errorEl = document.getElementById(input.id + 'Error');
      if (errorMessage) {
        input.classList.add('is-invalid');
        input.classList.remove('is-valid');
        input.setAttribute('aria-invalid', 'true');
        if (errorEl) {
          errorEl.textContent = errorMessage;
          errorEl.classList.add('is-visible');
        }
        return false;
      }

      input.classList.remove('is-invalid');
      input.classList.add('is-valid');
      input.setAttribute('aria-invalid', 'false');
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.classList.remove('is-visible');
      }
      return true;
    };

    var validateField = function (input) {
      var val = (input.value || '').trim();

      switch (input.id) {
        case 'fullName':
          if (!val) return setFieldState(input, 'Please enter your full name.');
          if (val.length < 2) return setFieldState(input, 'Full name must be at least 2 characters.');
          return setFieldState(input, '');

        case 'emailAddress':
          if (!val) return setFieldState(input, 'Please enter your email address.');
          if (!emailRegex.test(val)) return setFieldState(input, 'Please enter a valid email address (e.g., name@company.com).');
          return setFieldState(input, '');

        case 'phoneNumber':
          if (!val) return setFieldState(input, 'Please enter your phone number.');
          var digitsOnly = val.replace(/\D/g, '');
          if (!phoneRegex.test(val) || digitsOnly.length < 7 || digitsOnly.length > 15) {
            return setFieldState(input, 'Please enter a valid phone number (7 to 15 digits).');
          }
          return setFieldState(input, '');

        case 'serviceRequired':
          if (!val) return setFieldState(input, 'Please select the service you require.');
          return setFieldState(input, '');

        case 'projectMessage':
          if (!val) return setFieldState(input, 'Please tell us briefly about your project or inquiry.');
          if (val.length < 10) return setFieldState(input, 'Please provide at least 10 characters so our team can assist you better.');
          return setFieldState(input, '');

        default:
          return true;
      }
    };

    var fields = [fullNameInput, emailInput, phoneInput, serviceSelect, messageInput];
    var hasAttemptedSubmit = false;

    fields.forEach(function (field) {
      if (!field) return;
      var eventName = field.tagName === 'SELECT' ? 'change' : 'input';
      field.addEventListener(eventName, function () {
        if (hasAttemptedSubmit || field.classList.contains('is-invalid')) {
          validateField(field);
        }
      });
      field.addEventListener('blur', function () {
        if (field.value.trim() !== '' || hasAttemptedSubmit) {
          validateField(field);
        }
      });
    });

    /**
     * Builds a clean payload ready for future backend API integration
     * (e.g., REST endpoint, serverless function, or CRM webhook).
     */
    var prepareContactPayload = function () {
      return {
        fullName: fullNameInput.value.trim(),
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim(),
        serviceRequired: serviceSelect.value,
        message: messageInput.value.trim(),
        submittedAt: new Date().toISOString(),
        source: window.location.pathname
      };
    };

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      hasAttemptedSubmit = true;

      if (successBanner) {
        successBanner.classList.remove('is-visible');
      }

      var firstInvalid = null;
      var allValid = true;

      fields.forEach(function (field) {
        if (!field) return;
        var isValid = validateField(field);
        if (!isValid) {
          allValid = false;
          if (!firstInvalid) {
            firstInvalid = field;
          }
        }
      });

      if (!allValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var payload = prepareContactPayload();
      var configuredEndpoint = (form.getAttribute('data-api-endpoint') || '').trim();

      // Future backend integration hook:
      // Set data-api-endpoint="https://api.example.com/contact" on #contactForm when a backend is ready.
      if (configuredEndpoint) {
        fetch(configuredEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        })
          .then(function (response) {
            if (!response.ok) {
              throw new Error('Server responded with status ' + response.status);
            }
            return response.json();
          })
          .then(function () {
            showSuccessState(payload, true);
          })
          .catch(function () {
            showSuccessState(payload, false);
          });
      } else {
        showSuccessState(payload, false);
      }
    });

    function showSuccessState(payload, sentToBackend) {
      if (successBanner && successText) {
        if (sentToBackend) {
          successText.textContent =
            'Thank you, ' +
            payload.fullName +
            '. Your inquiry for ' +
            payload.serviceRequired +
            ' has been sent to our Chennai team.';
        } else {
          successText.textContent =
            'Thank you, ' +
            payload.fullName +
            '. Your details for ' +
            payload.serviceRequired +
            ' passed validation. Note: This is a frontend-only site with no backend server connected yet—configure data-api-endpoint on the form to store or email submissions.';
        }
        successBanner.classList.add('is-visible');
        successBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }

      form.reset();
      hasAttemptedSubmit = false;
      fields.forEach(function (field) {
        if (!field) return;
        field.classList.remove('is-valid', 'is-invalid');
        field.removeAttribute('aria-invalid');
      });
    }
  }

  /* --------------------------------------------------------------------------
     7. Dynamic Copyright Year
     -------------------------------------------------------------------------- */
  function initFooterYear() {
    var yearEls = document.querySelectorAll('[data-current-year]');
    var currentYear = new Date().getFullYear();
    yearEls.forEach(function (el) {
      el.textContent = String(currentYear);
    });
  }

  /* --------------------------------------------------------------------------
     Initialize Modules on DOMContentLoaded
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initNavigation();
    initScrollReveal();
    initStatsCounters();
    initServiceModal();
    initProjectFilters();
    initContactForm();
    initFooterYear();
  });
})();

/**
 * Main JavaScript for Mohamed Nizam Mohamed Ajmeer Portfolio
 * Handles theme switching, navigation, scroll animations, contact form, and modal interactions
 */

(function() {
  'use strict';

  // ==========================================================================
  // State Management
  // ==========================================================================
  const state = {
    theme: 'dark',
    isMenuOpen: false,
    activeSection: 'home',
    scrollY: 0
  };

  // ==========================================================================
  // DOM Elements Cache
  // ==========================================================================
  const elements = {
    // Theme
    themeToggle: null,
    themeTransition: null,

    // Navigation
    navbar: null,
    navMenu: null,
    mobileMenuBtn: null,
    navLinks: null,
    navCta: null,

    // Hero
    hero: null,

    // Sections
    sections: null,

    // Contact Form
    contactForm: null,
    formFields: null,

    // Back to Top
    backToTop: null
  };
    },
    gasbygas: {
      title: 'GasByGas – LP Gas Distribution Management System',
      tech: ['PHP', 'HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MySQL'],
      description: 'A web-based system designed to support LP gas distribution management operations. Includes order management, delivery tracking, customer database, inventory control, and billing system built with PHP and MySQL.',
      github: '#',
      live: '#'
    }
  };

  // ==========================================================================
  // Utility Functions
  // ==========================================================================
  const $ = (selector, context = document) => context.querySelector(selector);
  const $$ = (selector, context = document) => [...context.querySelectorAll(selector)];

  const debounce = (fn, delay) => {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => fn(...args), delay);
    };
  };

  const throttle = (fn, limit) => {
    let inThrottle;
    return (...args) => {
      if (!inThrottle) {
        fn(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  };

  // ==========================================================================
  // Theme Management
  // ==========================================================================
  const themeManager = {
    init() {
      elements.themeToggle = $('#themeToggle');
      elements.themeTransition = $('#themeTransition');

      // Load saved theme
      const savedTheme = localStorage.getItem('portfolio-theme');
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      state.theme = savedTheme || (prefersDark ? 'dark' : 'light');

      this.applyTheme(state.theme);
      this.bindEvents();
    },

    applyTheme(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      state.theme = theme;
      localStorage.setItem('portfolio-theme', theme);

      // Update toggle button aria-label
      if (elements.themeToggle) {
        elements.themeToggle.setAttribute('aria-label',
          theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      }
    },

    toggle() {
      const newTheme = state.theme === 'dark' ? 'light' : 'dark';
      this.transitionTheme(newTheme);
    },

    transitionTheme(newTheme) {
      // Show transition overlay
      elements.themeTransition.classList.add('active');

      // Apply theme after short delay
      setTimeout(() => {
        this.applyTheme(newTheme);
        elements.themeTransition.classList.remove('active');
      }, 150);
    },

    bindEvents() {
      if (elements.themeToggle) {
        elements.themeToggle.addEventListener('click', () => this.toggle());
      }

      // Listen for system theme changes
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('portfolio-theme')) {
          this.applyTheme(e.matches ? 'dark' : 'light');
        }
      });
    }
  };

  // ==========================================================================
  // Navigation Management
  // ==========================================================================
  const navigationManager = {
    init() {
      elements.navbar = $('#navbar');
      elements.navMenu = $('#navMenu');
      elements.mobileMenuBtn = $('#mobileMenuBtn');
      elements.navLinks = $$('.nav-link');
      elements.navCta = $('.nav-cta');

      this.bindEvents();
      this.handleScroll();
    },

    bindEvents() {
      // Mobile menu toggle
      if (elements.mobileMenuBtn) {
        elements.mobileMenuBtn.addEventListener('click', () => this.toggleMenu());
      }

      // Nav link clicks
      elements.navLinks.forEach(link => {
        link.addEventListener('click', (e) => this.handleNavClick(e, link));
      });

      // Close menu on overlay click
      if (elements.navMenu) {
        elements.navMenu.addEventListener('click', (e) => {
          if (e.target === elements.navMenu) this.closeMenu();
        });
      }

      // Close menu on escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && state.isMenuOpen) this.closeMenu();
      });

      // Scroll handler
      window.addEventListener('scroll', throttle(() => this.handleScroll(), 16), { passive: true });

      // Smooth scroll for CTA
      if (elements.navCta) {
        elements.navCta.addEventListener('click', (e) => {
          if (elements.navCta.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            this.scrollToSection(elements.navCta.getAttribute('href'));
          }
        });
      }
    },

    toggleMenu() {
      state.isMenuOpen = !state.isMenuOpen;
      elements.navMenu.classList.toggle('open', state.isMenuOpen);
      elements.mobileMenuBtn.setAttribute('aria-expanded', state.isMenuOpen);
      elements.mobileMenuBtn.setAttribute('aria-label',
        state.isMenuOpen ? 'Close navigation menu' : 'Open navigation menu');
      document.body.style.overflow = state.isMenuOpen ? 'hidden' : '';
    },

    closeMenu() {
      state.isMenuOpen = false;
      elements.navMenu.classList.remove('open');
      elements.mobileMenuBtn.setAttribute('aria-expanded', 'false');
      elements.mobileMenuBtn.setAttribute('aria-label', 'Open navigation menu');
      document.body.style.overflow = '';
    },

    handleNavClick(e, link) {
      const href = link.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        this.scrollToSection(href);
        this.closeMenu();
        this.setActiveLink(link);
      }
    },

    scrollToSection(href) {
      const target = $(href);
      if (target) {
        const headerHeight = elements.navbar.offsetHeight;
        const targetPosition = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top: targetPosition, behavior: 'smooth' });
      }
    },

    setActiveLink(activeLink) {
      elements.navLinks.forEach(link => link.classList.remove('active'));
      activeLink.classList.add('active');
    },

    handleScroll() {
      const scrollY = window.scrollY;
      state.scrollY = scrollY;

      // Navbar background
      if (scrollY > 50) {
        elements.navbar.style.background = getComputedStyle(document.documentElement)
          .getPropertyValue('--color-bg').trim() + 'CC';
      } else {
        elements.navbar.style.background = '';
      }

      // Active section detection
      this.updateActiveSection();

      // Back to top button
      this.toggleBackToTop(scrollY);
    },

    updateActiveSection() {
      const headerHeight = elements.navbar.offsetHeight;
      const scrollPosition = window.scrollY + headerHeight + 100;

      elements.navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href.startsWith('#')) {
          const section = $(href);
          if (section) {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
              this.setActiveLink(link);
              state.activeSection = href.slice(1);
            }
          }
        }
      });
    },

    toggleBackToTop(scrollY) {
      if (elements.backToTop) {
        if (scrollY > 300) {
          elements.backToTop.classList.add('visible');
        } else {
          elements.backToTop.classList.remove('visible');
        }
      }
    }
  };

  // ==========================================================================
  // Scroll Animations
  // ==========================================================================
  const scrollAnimationManager = {
    init() {
      this.observeElements();
    },

    observeElements() {
      // Add reveal classes to elements
      const revealElements = $$(
        '.section-header, .about-text, .highlight-card, .skill-category, ' +
        '.project-card, .education-item, .contact-info, .contact-form, ' +
        '.footer-brand, .footer-links'
      );

      revealElements.forEach((el, index) => {
        el.classList.add('reveal');
        // Add staggered delay
        const delayClass = `reveal-delay-${Math.min((index % 6) + 1, 6)}`;
        el.classList.add(delayClass);
      });

      // Intersection Observer
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      });

      revealElements.forEach(el => observer.observe(el));
    }
  };

  // ==========================================================================
  // Contact Form
  // ==========================================================================
  const contactFormManager = {
    init() {
      elements.contactForm = $('#contactForm');
      elements.formFields = $$('#contactForm .form-group');

      if (elements.contactForm) {
        this.bindEvents();
      }
    },

    bindEvents() {
      elements.contactForm.addEventListener('submit', (e) => this.handleSubmit(e));

      // Real-time validation
      elements.formFields.forEach(group => {
        const input = group.querySelector('input, textarea');
        if (input) {
          input.addEventListener('blur', () => this.validateField(input));
          input.addEventListener('input', () => this.clearError(input));
        }
      });
    },

    validateField(field) {
      const group = field.closest('.form-group');
      const errorEl = group.querySelector('.form-error');
      let isValid = true;
      let message = '';

      // Required check
      if (field.hasAttribute('required') && !field.value.trim()) {
        isValid = false;
        message = `${this.getFieldLabel(field)} is required`;
      }

      // Email format check
      if (field.type === 'email' && field.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value.trim())) {
          isValid = false;
          message = 'Please enter a valid email address';
        }
      }

      // Min length check
      if (field.value.trim() && field.hasAttribute('minlength')) {
        const minLength = parseInt(field.getAttribute('minlength'), 10);
        if (field.value.trim().length < minLength) {
          isValid = false;
          message = `${this.getFieldLabel(field)} must be at least ${minLength} characters`;
        }
      }

      this.showFieldError(group, errorEl, isValid, message);
      return isValid;
    },

    getFieldLabel(field) {
      const label = field.closest('.form-group').querySelector('label');
      return label ? label.textContent.replace('*', '').trim() : 'This field';
    },

    showFieldError(group, errorEl, isValid, message) {
      if (isValid) {
        group.classList.remove('error');
        errorEl.textContent = '';
        errorEl.classList.remove('visible');
      } else {
        group.classList.add('error');
        errorEl.textContent = message;
        errorEl.classList.add('visible');
      }
    },

    clearError(field) {
      const group = field.closest('.form-group');
      const errorEl = group.querySelector('.form-error');
      group.classList.remove('error');
      errorEl.textContent = '';
      errorEl.classList.remove('visible');
    },

    validateForm() {
      let isValid = true;
      elements.formFields.forEach(group => {
        const input = group.querySelector('input, textarea');
        if (input && !this.validateField(input)) {
          isValid = false;
        }
      });
      return isValid;
    },

    handleSubmit(e) {
      e.preventDefault();

      if (!this.validateForm()) {
        // Focus first invalid field
        const firstInvalid = elements.contactForm.querySelector('.form-group.error input, .form-group.error textarea');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Collect form data
      const formData = new FormData(elements.contactForm);
      const data = Object.fromEntries(formData.entries());

      // Show loading state
      const submitBtn = elements.contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';

      // Use mailto fallback (since no backend)
      this.sendViaMailto(data);

      // Reset after delay
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        elements.contactForm.reset();
        this.showSuccessMessage();
      }, 1000);
    },

    sendViaMailto(data) {
      const subject = encodeURIComponent(data.subject || 'Portfolio Contact');
      const body = encodeURIComponent(
        `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
      );
      const mailtoLink = `mailto:mnmajmeer.it@gmail.com?subject=${subject}&body=${body}`;

      // Open mailto
      window.location.href = mailtoLink;
    },

    showSuccessMessage() {
      // Create temporary success toast
      const toast = document.createElement('div');
      toast.className = 'toast toast-success';
      toast.setAttribute('role', 'alert');
      toast.innerHTML = `
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
          <polyline points="22 4 12 14.01 9 11.01"></polyline>
        </svg>
        <span>Opening your email client...</span>
      `;

      // Add toast styles if not present
      if (!document.getElementById('toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `
          .toast {
            position: fixed;
            bottom: 24px;
            right: 24px;
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 16px 20px;
            background: var(--color-bg-card);
            border: 1px solid var(--color-border);
            border-radius: var(--radius-lg);
            box-shadow: var(--shadow-xl);
            z-index: var(--z-toast);
            animation: slideInRight 0.3s ease;
          }
          .toast-success {
            border-color: var(--color-success);
          }
          .toast-success svg {
            color: var(--color-success);
          }
          @keyframes slideInRight {
            from { opacity: 0; transform: translateX(100px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @media (max-width: 480px) {
            .toast { left: 16px; right: 16px; bottom: 16px; }
          }
        `;
        document.head.appendChild(style);
      }

      document.body.appendChild(toast);

      setTimeout(() => {
        toast.style.animation = 'slideInRight 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
      }, 4000);
    }
  };

  // ==========================================================================
  // Back to Top
  // ==========================================================================
  const backToTopManager = {
    init() {
      elements.backToTop = $('#backToTop');
      if (elements.backToTop) {
        elements.backToTop.addEventListener('click', () => {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      }
    }
  };

  // ==========================================================================
  // Profile Image Placeholder
  // ==========================================================================
  const profileImageManager = {
    init() {
      const profileImage = $('#profileImage');
      if (profileImage) {
        // Add click handler to show placeholder message
        profileImage.style.cursor = 'pointer';
        profileImage.title = 'Replace with your profile image';
      }
    }
  };

  // ==========================================================================
  // Initialize Everything
  // ==========================================================================
  function init() {
    // Wait for DOM
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    // Initialize all managers
    themeManager.init();
    navigationManager.init();
    scrollAnimationManager.init();
    contactFormManager.init();
    backToTopManager.init();
    profileImageManager.init();

    // Add loaded class to body for CSS transitions
    document.body.classList.add('loaded');

    console.log('Portfolio initialized successfully');
  }

  // Start initialization
  init();

  // ==========================================================================
  // Public API (for debugging)
  // ==========================================================================
  window.Portfolio = {
    theme: themeManager,
    navigation: navigationManager,
    state
  };
})();
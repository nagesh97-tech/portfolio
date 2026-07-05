/**
 * Nagesh K Portfolio — Main JavaScript
 * Handles: loader, theme, navigation, typing, particles, animations, EmailJS
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     Configuration
     -------------------------------------------------------------------------- */
  const CONFIG = {
    // EmailJS — replace with your credentials from https://www.emailjs.com/
    emailjs: {
      publicKey: 'YOUR_PUBLIC_KEY',
      serviceId: 'YOUR_SERVICE_ID',
      templateId: 'YOUR_TEMPLATE_ID'
    },
    typing: {
      strings: [
        'Python Developer',
        'Software Engineer',
        'Web Developer',
        'Data Enthusiast',
        'Problem Solver'
      ],
      typeSpeed: 80,
      deleteSpeed: 40,
      pauseDuration: 2000
    }
  };

  /* --------------------------------------------------------------------------
     DOM Elements
     -------------------------------------------------------------------------- */
  const DOM = {
    loader: document.getElementById('loader'),
    scrollProgress: document.getElementById('scroll-progress'),
    navbar: document.getElementById('mainNav'),
    navLinks: document.querySelectorAll('.navbar-nav .nav-link'),
    themeToggle: document.getElementById('themeToggle'),
    themeIcon: document.getElementById('themeIcon'),
    backToTop: document.getElementById('backToTop'),
    typedText: document.getElementById('typed-text'),
    contactForm: document.getElementById('contactForm'),
    formAlert: document.getElementById('formAlert'),
    submitBtn: document.getElementById('submitBtn'),
    currentYear: document.getElementById('currentYear'),
    statNumbers: document.querySelectorAll('.stat-number'),
    skillBars: document.querySelectorAll('.skill-progress')
  };

  /* --------------------------------------------------------------------------
     Loading Screen
     -------------------------------------------------------------------------- */
  function initLoader() {
    document.body.classList.add('loading');

    window.addEventListener('load', () => {
      setTimeout(() => {
        DOM.loader.classList.add('hidden');
        document.body.classList.remove('loading');
        document.body.classList.add('page-transition');
      }, 1800);
    });
  }

  /* --------------------------------------------------------------------------
     Theme Toggle (Dark / Light)
     -------------------------------------------------------------------------- */
  function initTheme() {
    const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
    setTheme(savedTheme);

    DOM.themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      setTheme(next);
      localStorage.setItem('portfolio-theme', next);
    });
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    DOM.themeIcon.className = theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-fill';
    updateParticlesTheme(theme);
  }

  /* --------------------------------------------------------------------------
     Scroll Progress Bar
     -------------------------------------------------------------------------- */
  function initScrollProgress() {
    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      DOM.scrollProgress.style.width = progress + '%';
      DOM.scrollProgress.setAttribute('aria-valuenow', Math.round(progress));
    }, { passive: true });
  }

  /* --------------------------------------------------------------------------
     Sticky Navbar & Active Link
     -------------------------------------------------------------------------- */
  function initNavigation() {
    const sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', () => {
      // Navbar scroll effect
      if (window.scrollY > 50) {
        DOM.navbar.classList.add('scrolled');
      } else {
        DOM.navbar.classList.remove('scrolled');
      }

      // Back to top visibility
      if (window.scrollY > 400) {
        DOM.backToTop.classList.add('visible');
        DOM.backToTop.removeAttribute('hidden');
      } else {
        DOM.backToTop.classList.remove('visible');
        DOM.backToTop.setAttribute('hidden', '');
      }

      // Active nav link
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
          current = section.getAttribute('id');
        }
      });

      DOM.navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
          link.classList.add('active');
        }
      });
    }, { passive: true });

    // Close mobile menu on link click
    DOM.navLinks.forEach(link => {
      link.addEventListener('click', () => {
        const collapse = document.getElementById('navbarNav');
        if (collapse.classList.contains('show')) {
          bootstrap.Collapse.getInstance(collapse)?.hide();
        }
      });
    });

    // Back to top
    DOM.backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* --------------------------------------------------------------------------
     Typing Animation
     -------------------------------------------------------------------------- */
  function initTyping() {
    const { strings, typeSpeed, deleteSpeed, pauseDuration } = CONFIG.typing;
    let stringIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const current = strings[stringIndex];

      if (isDeleting) {
        DOM.typedText.textContent = current.substring(0, charIndex - 1);
        charIndex--;
      } else {
        DOM.typedText.textContent = current.substring(0, charIndex + 1);
        charIndex++;
      }

      let delay = isDeleting ? deleteSpeed : typeSpeed;

      if (!isDeleting && charIndex === current.length) {
        delay = pauseDuration;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        stringIndex = (stringIndex + 1) % strings.length;
        delay = 500;
      }

      setTimeout(type, delay);
    }

    type();
  }

  /* --------------------------------------------------------------------------
     Particle.js Hero Background
     -------------------------------------------------------------------------- */
  let particlesInitialized = false;

  function initParticles() {
    if (typeof particlesJS === 'undefined' || particlesInitialized) return;

    const theme = document.documentElement.getAttribute('data-theme');
    const particleColor = theme === 'dark' ? '#6366F1' : '#4F46E5';

    particlesJS('particles-js', {
      particles: {
        number: { value: 60, density: { enable: true, value_area: 800 } },
        color: { value: particleColor },
        shape: { type: 'circle' },
        opacity: { value: 0.4, random: true },
        size: { value: 3, random: true },
        line_linked: {
          enable: true,
          distance: 150,
          color: particleColor,
          opacity: 0.2,
          width: 1
        },
        move: {
          enable: true,
          speed: 1.5,
          direction: 'none',
          random: true,
          out_mode: 'out'
        }
      },
      interactivity: {
        detect_on: 'canvas',
        events: {
          onhover: { enable: true, mode: 'grab' },
          onclick: { enable: true, mode: 'push' },
          resize: true
        },
        modes: {
          grab: { distance: 140, line_linked: { opacity: 0.5 } },
          push: { particles_nb: 3 }
        }
      },
      retina_detect: true
    });

    particlesInitialized = true;
  }

  function updateParticlesTheme(theme) {
    if (!particlesInitialized || typeof pJSDom === 'undefined') return;
    const color = theme === 'dark' ? '#6366F1' : '#4F46E5';
    if (pJSDom[0]?.pJS?.particles) {
      pJSDom[0].pJS.particles.color.value = color;
      pJSDom[0].pJS.particles.line_linked.color = color;
      pJSDom[0].pJS.fn.particlesRefresh();
    }
  }

  /* --------------------------------------------------------------------------
     AOS Animations
     -------------------------------------------------------------------------- */
  function initAOS() {
    if (typeof AOS !== 'undefined') {
      AOS.init({
        duration: 700,
        easing: 'ease-out-cubic',
        once: true,
        offset: 80,
        disable: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      });
    }
  }

  /* --------------------------------------------------------------------------
     Counter Animation (Statistics)
     -------------------------------------------------------------------------- */
  function initCounters() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    DOM.statNumbers.forEach(el => observer.observe(el));
  }

  function animateCounter(el) {
    const target = parseFloat(el.dataset.count);
    const isDecimal = el.dataset.decimal === 'true';
    const duration = 2000;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = isDecimal ? target.toFixed(1) : target;
      }
    }

    requestAnimationFrame(update);
  }

  /* --------------------------------------------------------------------------
     Skill Progress Bars
     -------------------------------------------------------------------------- */
  function initSkillBars() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;
          const width = bar.dataset.width;
          setTimeout(() => {
            bar.style.width = width + '%';
          }, 200);
          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.3 });

    DOM.skillBars.forEach(bar => observer.observe(bar));
  }

  /* --------------------------------------------------------------------------
     EmailJS Contact Form
     -------------------------------------------------------------------------- */
  function initContactForm() {
    if (typeof emailjs !== 'undefined' && CONFIG.emailjs.publicKey !== 'YOUR_PUBLIC_KEY') {
      emailjs.init(CONFIG.emailjs.publicKey);
    }

    DOM.contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!DOM.contactForm.checkValidity()) {
        DOM.contactForm.classList.add('was-validated');
        return;
      }

      // Check if EmailJS is configured
      if (CONFIG.emailjs.publicKey === 'YOUR_PUBLIC_KEY') {
        showFormAlert('EmailJS is not configured yet. Please update credentials in js/script.js', 'error');
        return;
      }

      const originalText = DOM.submitBtn.innerHTML;
      DOM.submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';
      DOM.submitBtn.disabled = true;

      try {
        await emailjs.sendForm(
          CONFIG.emailjs.serviceId,
          CONFIG.emailjs.templateId,
          DOM.contactForm
        );
        showFormAlert('Message sent successfully! I\'ll get back to you soon.', 'success');
        DOM.contactForm.reset();
      } catch (error) {
        console.error('EmailJS Error:', error);
        showFormAlert('Failed to send message. Please try again or email directly.', 'error');
      } finally {
        DOM.submitBtn.innerHTML = originalText;
        DOM.submitBtn.disabled = false;
      }
    });
  }

  function showFormAlert(message, type) {
    DOM.formAlert.textContent = message;
    DOM.formAlert.className = 'form-alert mt-3 ' + type;
    DOM.formAlert.hidden = false;

    setTimeout(() => {
      DOM.formAlert.hidden = true;
    }, 5000);
  }

  /* --------------------------------------------------------------------------
     Lazy Loading Images
     -------------------------------------------------------------------------- */
  function initLazyLoad() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            if (img.dataset.src) {
              img.src = img.dataset.src;
            }
            img.classList.add('loaded');
            observer.unobserve(img);
          }
        });
      });

      images.forEach(img => observer.observe(img));
    }
  }

  /* --------------------------------------------------------------------------
     Smooth Scroll for Anchor Links
     -------------------------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* --------------------------------------------------------------------------
     Footer Year
     -------------------------------------------------------------------------- */
  function initFooter() {
    if (DOM.currentYear) {
      DOM.currentYear.textContent = new Date().getFullYear();
    }
  }

  /* --------------------------------------------------------------------------
     Initialize All
     -------------------------------------------------------------------------- */
  function init() {
    initLoader();
    initTheme();
    initScrollProgress();
    initNavigation();
    initTyping();
    initAOS();
    initCounters();
    initSkillBars();
    initContactForm();
    initLazyLoad();
    initSmoothScroll();
    initFooter();

    // Initialize particles after loader
    setTimeout(initParticles, 1900);
  }

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

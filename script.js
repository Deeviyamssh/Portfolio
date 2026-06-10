/**
 * Portfolio — Deeviyamssh Kasala
 * Vanilla JS: typing animation, smooth scroll, active nav, fade-in on scroll
 */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     Typing animation on hero role line
     Types forward, pauses, backspaces, then repeats
     -------------------------------------------------------------------------- */
  function initTypeWriter() {
    const el = document.getElementById('typing-text');
    if (!el) return;

    const TEXT = 'Turning ideas into working software.';
    const TYPE_MS = 55;
    const DELETE_MS = 30;
    const PAUSE_TYPED_MS = 2200;
    const PAUSE_EMPTY_MS = 800;

    let index = 0;
    let deleting = false;
    let timerId = null;

    function setDisplay(value) {
      el.textContent = value;
    }

    function schedule(fn, delay) {
      if (timerId) clearTimeout(timerId);
      timerId = setTimeout(fn, delay);
    }

    function step() {
      if (deleting) {
        index -= 1;
        setDisplay(TEXT.slice(0, index));

        if (index <= 0) {
          index = 0;
          setDisplay('');
          deleting = false;
          schedule(step, PAUSE_EMPTY_MS);
          return;
        }

        schedule(step, DELETE_MS);
        return;
      }

      index += 1;
      setDisplay(TEXT.slice(0, index));

      if (index >= TEXT.length) {
        index = TEXT.length;
        deleting = true;
        schedule(step, PAUSE_TYPED_MS);
        return;
      }

      schedule(step, TYPE_MS);
    }

    setDisplay('');
    schedule(step, TYPE_MS);
  }

  /* --------------------------------------------------------------------------
     Smooth scroll for anchor links
     -------------------------------------------------------------------------- */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (!target) return;

        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });

        // Close mobile nav if open
        closeMobileNav();
      });
    });
  }

  /* --------------------------------------------------------------------------
     Active nav highlight on scroll
     -------------------------------------------------------------------------- */
  function initActiveNav() {
    const navLinks = document.querySelectorAll('.nav__link');
    const header = document.querySelector('.site-header');

    const sectionIds = ['hero', 'skills', 'projects', 'certifications', 'education', 'contact'];

    function onScroll() {
      const scrollY = window.scrollY + header.offsetHeight + 40;

      header.classList.toggle('is-scrolled', window.scrollY > 10);

      let current = 'hero';

      sectionIds.forEach(function (id) {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= scrollY) {
          current = id;
        }
      });

      navLinks.forEach(function (link) {
        const href = link.getAttribute('href').slice(1);
        link.classList.toggle('is-active', href === current);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* --------------------------------------------------------------------------
     Fade-in on section entry (IntersectionObserver)
     -------------------------------------------------------------------------- */
  function initFadeIn() {
    const fadeElements = document.querySelectorAll('.fade-in');

    if (!('IntersectionObserver' in window)) {
      fadeElements.forEach(function (el) {
        el.classList.add('is-visible');
      });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    fadeElements.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* --------------------------------------------------------------------------
     Mobile navigation toggle
     -------------------------------------------------------------------------- */
  const navToggle = document.querySelector('.nav__toggle');
  const navLinksEl = document.querySelector('.nav__links');

  function closeMobileNav() {
    if (navToggle && navLinksEl) {
      navToggle.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navLinksEl.classList.remove('is-open');
    }
  }

  function initMobileNav() {
    if (!navToggle || !navLinksEl) return;

    navToggle.addEventListener('click', function () {
      const isOpen = navLinksEl.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  /* --------------------------------------------------------------------------
     Contact form — basic client-side handling
     -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const name = form.querySelector('#name').value.trim();
      const email = form.querySelector('#email').value.trim();
      const message = form.querySelector('#message').value.trim();

      if (!name || !email || !message) return;

      // Opens default mail client with pre-filled content
      const subject = encodeURIComponent('Portfolio Contact from ' + name);
      const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
      window.location.href = 'mailto:deeviyamsshkasala@gmail.com?subject=' + subject + '&body=' + body;

      form.reset();
    });
  }

  /* --------------------------------------------------------------------------
     Initialize
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initTypeWriter();
    initSmoothScroll();
    initActiveNav();
    initFadeIn();
    initMobileNav();
    initContactForm();
  });
})();

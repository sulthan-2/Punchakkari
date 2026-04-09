/* === JS === */
(function () {
  "use strict";

  /* ---------- NAVBAR SCROLL ---------- */
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }, { passive: true });

  /* ---------- MOBILE NAV TOGGLE ---------- */
  const navToggle = document.getElementById("navToggle");
  const navLinks  = document.getElementById("navLinks");

  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const spans = navToggle.querySelectorAll("span");
    const isOpen = navLinks.classList.contains("open");
    if (isOpen) {
      spans[0].style.transform = "rotate(45deg) translate(5px,5px)";
      spans[1].style.opacity   = "0";
      spans[2].style.transform = "rotate(-45deg) translate(5px,-5px)";
    } else {
      spans[0].style.transform = "";
      spans[1].style.opacity   = "";
      spans[2].style.transform = "";
    }
  });

  // Close nav on link click
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      navToggle.querySelectorAll("span").forEach(s => {
        s.style.transform = "";
        s.style.opacity   = "";
      });
    });
  });

  /* ---------- HERO PARALLAX ---------- */
  const heroBg = document.getElementById("heroBg");
  window.addEventListener("scroll", () => {
    if (heroBg) {
      const scrolled = window.scrollY;
      heroBg.style.transform = `scale(1.03) translateY(${scrolled * 0.3}px)`;
    }
  }, { passive: true });

  /* ---------- HERO PARTICLES ---------- */
  const particleContainer = document.getElementById("heroParticles");
  const PARTICLE_COUNT = 18;
  const PARTICLE_CHARS = ["🌿", "🍃", "✦", "◆", "•"];

  function createParticle() {
    const el = document.createElement("span");
    el.classList.add("particle");
    const isEmoji = Math.random() < 0.3;
    if (isEmoji) {
      el.textContent = PARTICLE_CHARS[Math.floor(Math.random() * 2)];
      el.style.fontSize = `${Math.random() * 12 + 10}px`;
      el.style.background = "none";
      el.style.width = "auto";
      el.style.height = "auto";
    } else {
      const size = Math.random() * 5 + 2;
      el.style.width  = `${size}px`;
      el.style.height = `${size}px`;
      el.style.background = `hsl(${Math.random() * 40 + 40}, 80%, 65%)`;
    }
    el.style.left     = `${Math.random() * 100}%`;
    el.style.animationDuration  = `${Math.random() * 12 + 8}s`;
    el.style.animationDelay     = `${Math.random() * 8}s`;
    return el;
  }

  if (particleContainer) {
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      particleContainer.appendChild(createParticle());
    }
  }

  /* ---------- INTERSECTION OBSERVER (animate on scroll) ---------- */
  const animateEls = document.querySelectorAll(
    ".section-label, .section-title, .section-subtitle, " +
    ".about-lead, .about-text p, .highlight-item, " +
    ".rating-card, .about-badge, " +
    ".dish-card, .menu-cta, " +
    ".exp-feature, .exp-image-wrap, .exp-quote, .service-chip, " +
    ".review-card, .reviews-summary, " +
    ".info-card, .map-embed-wrap, " +
    ".cta-icon, .cta-title, .cta-subtitle, .cta-tagline, .cta-actions"
  );

  animateEls.forEach(el => el.classList.add("animate-in"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, 60 * idx);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });

  animateEls.forEach(el => observer.observe(el));

  /* ---------- RATING BAR ANIMATION ---------- */
  const ratingFills = document.querySelectorAll(".rating-fill");
  const ratingObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill = entry.target;
        const target = fill.style.width;
        fill.style.width = "0%";
        setTimeout(() => { fill.style.width = target; }, 200);
        ratingObserver.unobserve(fill);
      }
    });
  }, { threshold: 0.5 });

  ratingFills.forEach(el => {
    const originalWidth = el.style.width;
    el.dataset.targetWidth = originalWidth;
    el.style.width = "0%";
    ratingObserver.observe(el);
  });

  /* ---------- OPEN/CLOSED STATUS ---------- */
  function updateOpenStatus() {
    const badge = document.querySelector(".open-badge");
    if (!badge) return;
    const now   = new Date();
    const hours = now.getHours();
    const mins  = now.getMinutes();
    const total = hours * 60 + mins;
    const open  = 0;   // 12:00 AM (open all day effectively from morning)
    const close = 21 * 60; // 9 PM

    if (total >= open && total < close) {
      badge.textContent = "🟢 Open Now";
      badge.style.background = "#d1f7e0";
      badge.style.borderColor = "#52c27a";
      badge.style.color       = "#1a6b3a";
    } else {
      badge.textContent = "🔴 Closed · Opens 9 AM";
      badge.style.background = "#fde8e8";
      badge.style.borderColor = "#e57373";
      badge.style.color       = "#b71c1c";
    }
  }
  updateOpenStatus();

  /* ---------- FLOATING ACTIONS SHOW/HIDE ---------- */
  const floatingActions = document.getElementById("floatingActions");
  let lastScrollY = 0;
  window.addEventListener("scroll", () => {
    const currentY = window.scrollY;
    if (currentY > 300) {
      floatingActions.style.opacity = "1";
      floatingActions.style.pointerEvents = "auto";
    } else {
      floatingActions.style.opacity = "0";
      floatingActions.style.pointerEvents = "none";
    }
    lastScrollY = currentY;
  }, { passive: true });

  // Initial state
  floatingActions.style.opacity = "0";
  floatingActions.style.pointerEvents = "none";
  floatingActions.style.transition = "opacity 0.4s ease";

  /* ---------- HERO BG INITIAL ZOOM IN ---------- */
  if (heroBg) {
    setTimeout(() => {
      heroBg.style.transform = "scale(1) translateY(0)";
    }, 100);
  }

  /* ---------- ACTIVE NAV LINK ---------- */
  const sections = document.querySelectorAll("section[id]");
  const navLinkEls = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(sec => {
      const top = sec.offsetTop - 120;
      if (window.scrollY >= top) current = sec.id;
    });
    navLinkEls.forEach(link => {
      link.style.color = "";
      if (link.getAttribute("href") === `#${current}`) {
        link.style.color = "var(--gold-bright)";
      }
    });
  }, { passive: true });

  /* ---------- SMOOTH SCROLL POLYFILL ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").slice(1);
      const target   = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

})();

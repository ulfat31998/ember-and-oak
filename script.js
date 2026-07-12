(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ============================================================
     PRELOADER
     ============================================================ */
  window.addEventListener("load", () => {
    const preloader = document.getElementById("preloader");
    if (preloader) {
      setTimeout(() => preloader.classList.add("hidden"), 350);
    }
  });

  /* ============================================================
     STICKY NAVBAR
     ============================================================ */
  const navbar = document.getElementById("navbar");
  const onScrollNav = () => {
    if (window.scrollY > 40) navbar.classList.add("scrolled");
    else navbar.classList.remove("scrolled");
  };
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  /* ============================================================
     MOBILE MENU
     ============================================================ */
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");

  function closeMobileMenu() {
    menuToggle.classList.remove("open");
    mobileMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  document.querySelectorAll(".mobile-link, .mobile-reserve").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });

  /* ============================================================
     SMOOTH SCROLL for in-page anchors (with sticky nav offset)
     ============================================================ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const offset = 84;
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  });

  /* ============================================================
     ACTIVE NAV LINK ON SCROLL
     ============================================================ */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active-link", link.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );
  sections.forEach((s) => navObserver.observe(s));

  /* ============================================================
     SCROLL REVEAL ANIMATIONS
     ============================================================ */
  const revealEls = document.querySelectorAll(".reveal-up");
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          const delay = Math.min(i * 60, 240);
          entry.target.style.transitionDelay = prefersReducedMotion ? "0ms" : `${delay}ms`;
          entry.target.classList.add("in-view");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  /* ============================================================
     EMBER PARTICLE FIELD (hero)
     ============================================================ */
  const emberField = document.getElementById("emberField");
  if (emberField && !prefersReducedMotion) {
    const count = window.innerWidth < 640 ? 18 : 34;
    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      const left = Math.random() * 100;
      const duration = 7 + Math.random() * 9;
      const delay = Math.random() * 10;
      const drift = (Math.random() * 80 - 40) + "px";
      const size = 2 + Math.random() * 2.5;
      span.style.left = left + "%";
      span.style.width = size + "px";
      span.style.height = size + "px";
      span.style.animationDuration = duration + "s";
      span.style.animationDelay = delay + "s";
      span.style.setProperty("--drift", drift);
      emberField.appendChild(span);
    }
  }

  /* ============================================================
     CUSTOM EMBER CURSOR
     ============================================================ */
  const cursor = document.getElementById("emberCursor");
  if (cursor && window.matchMedia("(hover:hover) and (pointer:fine)").matches) {
    let mouseX = 0, mouseY = 0, curX = 0, curY = 0;
    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.opacity = "1";
    });
    function loop() {
      curX += (mouseX - curX) * 0.18;
      curY += (mouseY - curY) * 0.18;
      cursor.style.left = curX + "px";
      cursor.style.top = curY + "px";
      requestAnimationFrame(loop);
    }
    loop();
    document.querySelectorAll("a, button, .dish-card, .gallery-item").forEach((el) => {
      el.addEventListener("mouseenter", () => cursor.classList.add("active"));
      el.addEventListener("mouseleave", () => cursor.classList.remove("active"));
    });
  }

  /* ============================================================
     GALLERY LIGHTBOX
     ============================================================ */
  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let currentIndex = 0;

  function openLightbox(index) {
    currentIndex = index;
    const item = galleryItems[index];
    lightboxImg.src = item.dataset.full;
    lightboxImg.alt = item.querySelector("img").alt;
    lightboxCaption.textContent = item.dataset.caption || "";
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }
  function showRelative(delta) {
    currentIndex = (currentIndex + delta + galleryItems.length) % galleryItems.length;
    openLightbox(currentIndex);
  }

  galleryItems.forEach((item, i) => {
    item.addEventListener("click", () => openLightbox(i));
  });
  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => showRelative(-1));
  lightboxNext.addEventListener("click", () => showRelative(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") showRelative(1);
    if (e.key === "ArrowLeft") showRelative(-1);
  });

  /* ============================================================
     TESTIMONIAL SLIDER
     ============================================================ */
  const slides = Array.from(document.querySelectorAll(".testimonial-slide"));
  const dotsWrap = document.getElementById("testimonialDots");
  let activeSlide = 0;
  let slideTimer = null;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `Show testimonial ${i + 1}`);
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function goToSlide(index) {
    slides[activeSlide].classList.remove("active");
    dots[activeSlide].classList.remove("active");
    activeSlide = index;
    slides[activeSlide].classList.add("active");
    dots[activeSlide].classList.add("active");
    resetAutoplay();
  }
  function nextSlide() {
    goToSlide((activeSlide + 1) % slides.length);
  }
  function resetAutoplay() {
    if (slideTimer) clearInterval(slideTimer);
    if (!prefersReducedMotion) slideTimer = setInterval(nextSlide, 6000);
  }
  resetAutoplay();

  /* ============================================================
     BACK TO TOP
     ============================================================ */
  const backToTop = document.getElementById("backToTop");
  window.addEventListener(
    "scroll",
    () => {
      backToTop.classList.toggle("show", window.scrollY > 600);
    },
    { passive: true }
  );
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ============================================================
     CONTACT FORM VALIDATION
     ============================================================ */
  const form = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  const validators = {
    name: (v) => v.trim().length >= 2 || "Please enter your full name.",
    email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Please enter a valid email address.",
    phone: (v) => v.trim() === "" || /^[0-9()+\-.\s]{7,}$/.test(v.trim()) || "Please enter a valid phone number.",
    message: (v) => v.trim().length >= 10 || "Message should be at least 10 characters.",
  };

  function validateField(fieldName) {
    const input = document.getElementById(fieldName);
    const fieldWrap = input.closest(".field");
    const errorEl = document.getElementById(fieldName + "Error");
    const result = validators[fieldName](input.value);
    if (result === true) {
      fieldWrap.classList.remove("error");
      errorEl.textContent = "";
      return true;
    } else {
      fieldWrap.classList.add("error");
      errorEl.textContent = result;
      return false;
    }
  }

  if (form) {
    ["name", "email", "phone", "message"].forEach((fieldName) => {
      const input = document.getElementById(fieldName);
      input.addEventListener("blur", () => validateField(fieldName));
      input.addEventListener("input", () => {
        if (input.closest(".field").classList.contains("error")) validateField(fieldName);
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = ["name", "email", "phone", "message"];
      const results = fields.map(validateField);
      const allValid = results.every(Boolean);

      if (allValid) {
        formSuccess.classList.add("show");
        form.reset();
        // reset floating labels after programmatic reset
        document.querySelectorAll(".field input, .field textarea").forEach((el) => el.blur());
        setTimeout(() => formSuccess.classList.remove("show"), 6000);
      } else {
        const firstError = form.querySelector(".field.error input, .field.error textarea");
        if (firstError) firstError.focus();
      }
    });
  }

  /* ============================================================
     NEWSLETTER FORM (footer) — lightweight inline feedback
     ============================================================ */
  const newsletterForm = document.getElementById("newsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector("input");
      if (input.checkValidity() && input.value.trim() !== "") {
        input.value = "Thank you — subscribed!";
        input.disabled = true;
      }
    });
  }
})();

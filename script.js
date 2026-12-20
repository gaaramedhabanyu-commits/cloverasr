(() => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const revealItems = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const delay = Number(el.dataset.delay || 0);
          setTimeout(() => el.classList.add("is-visible"), delay);
          obs.unobserve(el);
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -32px 0px",
      }
    );

    revealItems.forEach((el, index) => {
      el.dataset.delay = (index % 3) * 75;
      observer.observe(el);
    });
  }

  const hero = document.querySelector(".hero");
  const stickyBar = document.getElementById("stickyMobileCta");

  if (hero && stickyBar && "IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(
      (entries) => {
        const heroVisible = entries[0].isIntersecting;
        stickyBar.classList.toggle("is-visible", !heroVisible);
        stickyBar.setAttribute("aria-hidden", String(heroVisible));
      },
      { threshold: 0.05 }
    );
    heroObserver.observe(hero);
  }

  if (prefersReducedMotion) return;

  const heroTitle = document.querySelector("[data-parallax]");
  if (heroTitle) {
    const maxShift = Number(heroTitle.dataset.parallax) || 24;
    let ticking = false;

    const updateParallax = () => {
      const shift = Math.min((window.scrollY || 0) * 0.1, maxShift);
      heroTitle.style.transform = `translate3d(0, ${shift}px, 0)`;
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }
})();

/* MAHEVISH PATHAN PORTFOLIO — JAVASCRIPT */

document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const header = document.querySelector(".site-header");
  const backToTop = document.getElementById("backToTop");
  const year = document.getElementById("year");

  // Set the current year in the footer.
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // MOBILE NAVIGATION MENU

  if (menuToggle && navLinks) {

    const closeMenu = () => {
      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
      );
    };

    menuToggle.addEventListener("click", () => {

      const open = navLinks.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(open)
      );

      menuToggle.setAttribute(
        "aria-label",
        open
          ? "Close navigation menu"
          : "Open navigation menu"
      );

    });

    // Close menu after clicking a navigation link.
    navItems.forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    // Close menu when clicking outside it.
    document.addEventListener("click", event => {

      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }

    });

    // Close menu with Escape key.
    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

  }

  // HEADER SHADOW AND BACK-TO-TOP BUTTON

  const onScroll = () => {

    const y = window.scrollY;

    if (header) {
      header.classList.toggle("scrolled", y > 20);
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", y > 450);
    }

  };

  window.addEventListener("scroll", onScroll, {
    passive: true
  });

  onScroll();

  // BACK TO TOP BUTTON

  if (backToTop) {

    backToTop.addEventListener("click", () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  }

  // ACTIVE NAVIGATION HIGHLIGHT

  const sections = document.querySelectorAll(
    "main section[id]"
  );

  if ("IntersectionObserver" in window) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          const activeHref = `#${entry.target.id}`;

          navItems.forEach(link => {

            link.classList.toggle(
              "active",
              link.getAttribute("href") === activeHref
            );

          });

        });

      },
      {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }

  // SCROLL REVEAL ANIMATIONS

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach(item => {
      revealObserver.observe(item);
    });

  } else {

    // Show all elements if IntersectionObserver is unsupported.
    revealItems.forEach(item => {
      item.classList.add("show");
    });

  }

});
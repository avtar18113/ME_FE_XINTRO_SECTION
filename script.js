document.addEventListener("DOMContentLoaded", () => {
  const openMenuButton = document.querySelector(".open-menu");
  const closeMenuButton = document.querySelector(".close-menu");
  const overlay = document.querySelector(".overlay");
  const mobileMenu = document.querySelector(".mobile-menu");
  const navLinks = document.querySelectorAll(".nav-link");

  /**
   * Open mobile navigation menu.
   */
  const openMobileMenu = () => {
    overlay.classList.add("menu-active");
    document.body.classList.add("menu-open");

    overlay.setAttribute("aria-hidden", "false");
    openMenuButton.setAttribute("aria-expanded", "true");
  };

  /**
   * Close mobile navigation menu.
   */
  const closeMobileMenu = () => {
    overlay.classList.remove("menu-active");
    document.body.classList.remove("menu-open");

    overlay.setAttribute("aria-hidden", "true");
    openMenuButton.setAttribute("aria-expanded", "false");

    closeAllDropdowns();
  };

  /**
   * Close all dropdown navigation menus.
   *
   * @param {HTMLElement|null} excludedLink
   */
  const closeAllDropdowns = (excludedLink = null) => {
    navLinks.forEach((link) => {
      if (link !== excludedLink) {
        link.classList.remove("link-open");
        link.setAttribute("aria-expanded", "false");
      }
    });
  };

  /**
   * Toggle an individual dropdown.
   *
   * @param {HTMLElement} link
   */
  const toggleDropdown = (link) => {
    const isOpen = link.classList.contains("link-open");

    closeAllDropdowns(link);

    if (isOpen) {
      link.classList.remove("link-open");
      link.setAttribute("aria-expanded", "false");
    } else {
      link.classList.add("link-open");
      link.setAttribute("aria-expanded", "true");
    }
  };

  openMenuButton.addEventListener("click", openMobileMenu);
  closeMenuButton.addEventListener("click", closeMobileMenu);

  navLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleDropdown(link);
    });
  });

  /**
   * Close mobile menu when clicking the dark overlay area.
   */
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) {
      closeMobileMenu();
    }
  });

  /**
   * Prevent clicks inside the menu panel from closing it.
   */
  mobileMenu.addEventListener("click", (event) => {
    event.stopPropagation();
  });

  /**
   * Close desktop dropdown when clicking elsewhere.
   */
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".dropdown")) {
      closeAllDropdowns();
    }
  });

  /**
   * Close menu with Escape key.
   */
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }

    if (overlay.classList.contains("menu-active")) {
      closeMobileMenu();
    } else {
      closeAllDropdowns();
    }
  });

  /**
   * Reset the mobile menu when returning to desktop size.
   */
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      overlay.classList.remove("menu-active");
      document.body.classList.remove("menu-open");

      overlay.setAttribute("aria-hidden", "true");
      openMenuButton.setAttribute("aria-expanded", "false");
    }
  });

  /**
   * Close mobile navigation after selecting a regular link.
   */
  const mobileLinks = document.querySelectorAll(
    ".mobile-menu a"
  );

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
    });
  });
});
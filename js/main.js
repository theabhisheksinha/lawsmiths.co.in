/* ==========================================================================
   LawSmiths - Core JavaScript Logic (js/main.js)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Initialize all modular scripts
  initStickyHeader();
  initMobileMenu();
  initScrollReveal();
  initHeroSlider();
  initDisclaimerModal();
  initContactForm();
  initServicesTabs();
});

/**
 * 1. Sticky Navigation Header
 * Adds scrolled class to main header when window is scrolled past 50px
 */
function initStickyHeader() {
  const header = document.getElementById("main-header");
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll);
  // Trigger once on load in case page is refreshed halfway down
  handleScroll();
}

/**
 * 2. Mobile Navigation Overlay Toggle
 */
function initMobileMenu() {
  const menuToggle = document.getElementById("mobile-nav-toggle");
  const mainNav = document.getElementById("main-nav");
  if (!menuToggle || !mainNav) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.classList.toggle("open");
    
    // Toggle body scroll to prevent background scrolling when menu is open
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  });

  // Close menu on link click (useful for single-page links)
  const navLinks = mainNav.querySelectorAll(".nav-link");
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.classList.remove("open");
      document.body.style.overflow = "";
    });
  });
}

/**
 * 3. Scroll Reveal System using Intersection Observer
 * Automatically reveals elements with `.reveal-on-scroll` class
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal-on-scroll");
  if (revealElements.length === 0) return;

  const observerOptions = {
    root: null, // viewport
    rootMargin: "0px 0px -8% 0px", // triggers slightly before elements enter view
    threshold: 0.1 // 10% of element visible
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        // Stop observing once revealed
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => revealObserver.observe(el));
}

/**
 * 4. Hero Slider Controller
 * Controls background image crossfades, typography transitions, and linear progress bar
 */
function initHeroSlider() {
  const slider = document.querySelector(".hero-slider");
  if (!slider) return;

  const slidesData = [
    {
      imageUrl: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1920&auto=format&fit=crop",
      title: "Precision Counsel.<br>Unwavering <span>Advocacy</span>.",
      number: "01",
      links: [
        { text: "Practice Areas", url: "services.html" },
        { text: "About The Firm", url: "about.html" }
      ],
      description: "LawSmiths delivers elite legal advisory and litigation services across India."
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1920&auto=format&fit=crop",
      title: "Protecting Your Commercial<br><span>Innovations</span> & Assets.",
      number: "02",
      links: [
        { text: "Intellectual Property", url: "services.html#ip" },
        { text: "Corporate Advisory", url: "services.html#corporate" }
      ],
      description: "Comprehensive legal shields for patents, trademarks, and corporate governance."
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1453728246353-60b1de979e8c?q=80&w=1920&auto=format&fit=crop",
      title: "Navigating High-Stakes<br><span>Litigation</span> With Strategy.",
      number: "03",
      links: [
        { text: "Dispute Resolution", url: "services.html#litigation" },
        { text: "Meet Our Partners", url: "team.html" }
      ],
      description: "Formidable representation in the Supreme Court, High Courts, and Tribunals."
    },
    {
      imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1920&auto=format&fit=crop",
      title: "Strategic Resolution For<br>Real Estate & <span>Ventures</span>.",
      number: "04",
      links: [
        { text: "Real Estate Law", url: "services.html#realestate" },
        { text: "Schedule Consultation", url: "contact.html" }
      ],
      description: "Trusted transaction advisory, due diligence, and regulatory compliance."
    }
  ];

  const slideElements = document.querySelectorAll(".slide");
  const slideContentEl = document.querySelector(".slide-content");
  const slideBottomInfoEl = document.querySelector(".slide-bottom-info");
  const slideTitleEl = document.getElementById("slide-title");
  const slideNumberEl = document.getElementById("slide-number-display");
  const progressBarEl = document.getElementById("progress-bar");
  const bottomLinksEl = document.getElementById("bottom-links");
  const slideDescriptionEl = document.getElementById("slide-description");
  const slideMainLinkEl = document.getElementById("slide-main-link");

  let currentSlideIndex = 0;
  const slideDuration = 6000; // 6 seconds per slide
  let sliderInterval;

  // Preload backgrounds and set initial slide image
  const setupSlider = () => {
    slideElements.forEach((slide, i) => {
      if (slidesData[i]) {
        slide.style.backgroundImage = `url(${slidesData[i].imageUrl})`;
      }
    });
    // Trigger progress bar animation on first slide
    progressBarEl.classList.add("active");
  };

  const showSlide = (index) => {
    const data = slidesData[index];
    if (!data) return;

    // Transition background images
    slideElements.forEach(slide => slide.classList.remove("active"));
    const activeSlide = document.getElementById(`slide-${index + 1}`);
    if (activeSlide) activeSlide.classList.add("active");

    // Hide texts for smooth entry transition
    slideContentEl.classList.remove("is-visible");
    slideBottomInfoEl.classList.remove("is-visible");
    
    // Reset linear progress bar
    progressBarEl.classList.remove("active");
    void progressBarEl.offsetWidth; // Trigger reflow to restart animation
    progressBarEl.classList.add("active");

    // Swap contents during text transition delay
    setTimeout(() => {
      slideTitleEl.innerHTML = data.title;
      slideNumberEl.textContent = data.number;
      slideDescriptionEl.textContent = data.description;
      
      // Update quick navigation links
      bottomLinksEl.innerHTML = "";
      data.links.forEach(link => {
        const a = document.createElement("a");
        a.href = link.url;
        a.innerHTML = `${link.text} <i class="ri-arrow-right-up-line"></i>`;
        bottomLinksEl.appendChild(a);
      });

      // Update main icon arrow link target
      if (slideMainLinkEl) {
        // Point main arrow link to the first service link of the slide
        slideMainLinkEl.href = data.links[0].url;
      }

      // Re-reveal texts
      slideContentEl.classList.add("is-visible");
      slideBottomInfoEl.classList.add("is-visible");
    }, 600);
  };

  const handleNextSlide = () => {
    currentSlideIndex = (currentSlideIndex + 1) % slidesData.length;
    showSlide(currentSlideIndex);
  };

  setupSlider();
  sliderInterval = setInterval(handleNextSlide, slideDuration);

  // Pause slider auto-play on hover to allow reading
  slider.addEventListener("mouseenter", () => {
    clearInterval(sliderInterval);
    progressBarEl.style.animationPlayState = "paused";
  });

  slider.addEventListener("mouseleave", () => {
    progressBarEl.style.animationPlayState = "running";
    // Calculate remaining time on progress bar and resume
    sliderInterval = setInterval(handleNextSlide, slideDuration);
  });
}

/**
 * 5. Bar Council of India Disclaimer Banner
 * Persists user agreement in sessionStorage and controls layout scrolls/blurs
 */
function initDisclaimerModal() {
  const modal = document.getElementById("disclaimer-modal");
  const backdrop = document.getElementById("disclaimer-backdrop");
  const proceedBtn = document.getElementById("proceed-btn");
  const readMoreBtn = document.getElementById("read-more-btn");
  const disclaimerText = document.getElementById("disclaimer-text");

  if (!modal || !backdrop || !proceedBtn) return;

  // Check if disclaimer was already approved in this session
  if (!sessionStorage.getItem("lawsmithsDisclaimerAccepted")) {
    setTimeout(() => {
      modal.classList.add("show");
      backdrop.classList.add("show");
      document.body.style.overflow = "hidden"; // Freeze background scroll
    }, 500);
  } else {
    modal.style.display = "none";
    backdrop.style.display = "none";
  }

  // Handle "Read More" collapse toggle
  if (readMoreBtn && disclaimerText) {
    readMoreBtn.addEventListener("click", () => {
      const isExpanded = disclaimerText.classList.toggle("expanded");
      if (isExpanded) {
        readMoreBtn.textContent = "Read Less";
      } else {
        readMoreBtn.textContent = "Read More";
        disclaimerText.scrollTop = 0;
      }
    });

    // Automatically hide "Read More" button if user scrolls to the bottom of the container
    disclaimerText.addEventListener("scroll", () => {
      if (disclaimerText.classList.contains("expanded")) return;
      
      const isScrollBottom = disclaimerText.scrollHeight - disclaimerText.scrollTop <= disclaimerText.clientHeight + 8;
      if (isScrollBottom) {
        readMoreBtn.classList.add("hidden");
      } else {
        readMoreBtn.classList.remove("hidden");
      }
    });
  }

  // Handle "I Agree & Proceed" click
  proceedBtn.addEventListener("click", () => {
    sessionStorage.setItem("lawsmithsDisclaimerAccepted", "true");
    modal.classList.remove("show");
    backdrop.classList.remove("show");
    document.body.style.overflow = ""; // Re-enable scroll

    // Clean up DOM nodes after animations end
    setTimeout(() => {
      modal.style.display = "none";
      backdrop.style.display = "none";
    }, 600);
  });
}

/**
 * 6. Interactive Consultation Request Form
 * Performs frontend validations and handles success overlays
 */
function initContactForm() {
  const form = document.getElementById("consultation-form");
  const successOverlay = document.getElementById("form-success-overlay");
  const successCloseBtn = document.getElementById("success-close-btn");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // Prevent standard browser redirect

    // Simple validation flag
    let isValid = true;
    const inputs = form.querySelectorAll(".form-input");

    inputs.forEach(input => {
      // Basic empty check for required inputs
      if (input.hasAttribute("required") && !input.value.trim()) {
        isValid = false;
        input.style.borderColor = "red";
      } else {
        input.style.borderColor = "";
      }

      // Email format check
      if (input.type === "email" && input.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value.trim())) {
          isValid = false;
          input.style.borderColor = "red";
        }
      }
    });

    if (isValid) {
      // Show elegant glassmorphic success modal
      if (successOverlay) {
        successOverlay.classList.add("show");
        document.body.style.overflow = "hidden"; // Freeze scroll
      }
      form.reset(); // Reset form values
    }
  });

  // Handle success card closing
  if (successCloseBtn && successOverlay) {
    successCloseBtn.addEventListener("click", () => {
      successOverlay.classList.remove("show");
      document.body.style.overflow = ""; // Restore scroll
    });
  }
}

/**
 * 7. Services Page Interactive Tab Filters
 * Filters detailed rows in services.html based on category
 */
function initServicesTabs() {
  const tabButtons = document.querySelectorAll(".services-tab-btn");
  const serviceRows = document.querySelectorAll(".service-detail-row");

  if (tabButtons.length === 0 || serviceRows.length === 0) return;

  // Check URL hash on page load to set active tab (e.g. services.html#ip)
  const setTabFromHash = () => {
    const hash = window.location.hash.substring(1);
    if (!hash) return;

    let targetBtn = document.querySelector(`.services-tab-btn[data-target="${hash}"]`);
    if (targetBtn) {
      triggerTabFilter(targetBtn);
    }
  };

  const triggerTabFilter = (btn) => {
    const targetCategory = btn.getAttribute("data-target");

    // Toggle active tab button styling
    tabButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    // Filter service details content
    serviceRows.forEach(row => {
      const category = row.getAttribute("data-category");
      if (targetCategory === "all" || category === targetCategory) {
        row.style.display = "grid";
        // Reset scroll reveal opacity on active rows
        row.classList.add("is-visible");
      } else {
        row.style.display = "none";
      }
    });
  };

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      triggerTabFilter(btn);
      // Update hash without scrolling page
      const target = btn.getAttribute("data-target");
      history.pushState(null, null, target === "all" ? "services.html" : `#${target}`);
    });
  });

  // Listen to hashchanges (in case user clicks links inside footer / slider)
  window.addEventListener("hashchange", setTabFromHash);
  setTabFromHash();
}

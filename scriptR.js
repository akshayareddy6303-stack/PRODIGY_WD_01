// ============ UPGRADED JAVASCRIPT CODE ============

document.addEventListener("DOMContentLoaded", function () {
  // Get navigation elements
  const navbar = document.querySelector(".navbar");
  const logo = document.querySelector(".logo");
  const navLinks = document.querySelectorAll(".nav-link");
  
  // Support both class names from your HTML and old script
  const mobileMenuBtn = document.querySelector(".hamburger") || document.querySelector(".mobile-menu-btn");
  const navMenu = document.querySelector(".nav-menu");

  let lastScrollTop = 0;

  // Combined scroll controller for better performance
  function handleScrollEffects() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // 1. Basic navbar background change on initial scroll
    if (scrollTop > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // 2. Hide navbar when scrolling down, show when scrolling up
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      navbar.style.transform = "translateY(-100%)";
    } else {
      navbar.style.transform = "translateY(0)";
    }

    // 3. Dynamic background color transition based on scroll depth
    const colors = [
      "rgba(15, 23, 42, 0.95)",
      "rgba(30, 41, 59, 0.95)",
      "rgba(51, 65, 85, 0.95)",
      "rgba(71, 85, 105, 0.95)",
    ];
    
    if (scrollTop > 100) {
      const colorIndex = Math.min(Math.floor(scrollTop / 200), colors.length - 1);
      navbar.style.background = colors[colorIndex];
    } else {
      navbar.style.background = ""; // Reset to CSS default when at top
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }

  // Smooth scrolling for navigation links
  function smoothScroll(e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    if (!targetId || targetId === "#") return;
    
    const targetElement = document.querySelector(targetId);

    if (targetElement) {
      const offsetTop = targetElement.offsetTop - 80; // Account for fixed navbar height

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }

    // Close mobile menu gracefully if user clicks a link
    closeMobileMenu();
  }

  // Mobile menu functions
  function toggleMobileMenu() {
    navMenu.classList.toggle("active");
    mobileMenuBtn.classList.toggle("active");
  }

  function closeMobileMenu() {
    if (navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
      mobileMenuBtn.classList.remove("active");
    }
  }

  // Add click ripple effect to navigation items
   Cahing element metrics dynamically avoids layout thrashing
  function createRipple(e) {
    const button = e.currentTarget;
    const ripple = document.createElement("span");
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = `${size}px`;
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.classList.add("ripple");

    button.appendChild(ripple);

    setTimeout(() => {
      ripple.remove();
    }, 600);
  }

  // Highlighting active nav link based on viewport section
  function highlightActiveSection() {
    const sections = document.querySelectorAll("section[id]");
    const options = {
      threshold: 0.2,
      rootMargin: "-80px 0px -40% 0px",
    };

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const navLink = document.querySelector(`a[href="#${entry.target.id}"]`);
          if (navLink) {
            navLinks.forEach((link) => link.classList.remove("active"));
            navLink.classList.add("active");
          }
        }
      });
    }, options);

    sections.forEach((section) => observer.observe(section));
  }

  // Parallax background element movement
  function parallaxEffect() {
    const heroBg = document.querySelector(".hero-background");
    const scrolled = window.pageYOffset;
    
    if (heroBg) {
      heroBg.style.transform = `translateY(${scrolled * 0.4}px)`;
    }
  }

  // Animation layout triggers on scroll
  function animateOnScroll() {
    const animatedElements = document.querySelectorAll(".animate-on-scroll");

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animated");
          }
        });
      },
      { threshold: 0.1 }
    );

    animatedElements.forEach((element) => observer.observe(element));
  }

  // Throttle performance optimizer helper
  function throttle(func, limit) {
    let inThrottle;
    return function () {
      const args = arguments;
      const context = this;
      if (!inThrottle) {
        func.apply(context, args);
        inThrottle = true;
        setTimeout(() => (inThrottle = false), limit);
      }
    };
  }

  // --- Event Listeners Initialization ---

  // Unified Single-Route Scroll Listener
  window.addEventListener(
    "scroll",
    throttle(function () {
      handleScrollEffects();
      parallaxEffect();
    }, 12)
  );

  // Link bindings
  navLinks.forEach((link) => {
    link.addEventListener("click", smoothScroll);
    link.addEventListener("click", createRipple);
  });

  // Mobile navigation button tap event
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", toggleMobileMenu);
  }

  // Close menu on clicks outside the main nav bar area
  document.addEventListener("click", function (e) {
    if (navbar && !navbar.contains(e.target)) {
      closeMobileMenu();
    }
  });

  // Structural runtime layouts
  highlightActiveSection();
  animateOnScroll();

  // Reset desktop views on orientation flips or resolution resizing
  window.addEventListener("resize", function () {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });

  // CSS Document Entry Loading triggers
  window.addEventListener("load", function () {
    document.body.classList.add("loaded");

    navLinks.forEach((link, index) => {
      setTimeout(() => {
        link.style.opacity = "1";
        link.style.transform = "translateY(0)";
      }, index * 80);
    });
  });

  // Universal accessibility close key escape routing
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMobileMenu();
    }
  });

  // Smooth CSS interaction properties for the logo identity
  if (logo) {
    logo.style.transition = "transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    
    logo.addEventListener("mouseenter", function () {
      this.style.transform = "scale(1.08) rotate(3deg)";
    });

    logo.addEventListener("mouseleave", function () {
      this.style.transform = "scale(1) rotate(0deg)";
    });
  }
});

// Inject custom clean UI styles safely for ripple effect assets
const rippleStyles = `
.nav-link {
    position: relative;
    overflow: hidden;
}
.ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.25);
    transform: scale(0);
    animation: ripple-animation 0.55s ease-out;
    pointer-events: none;
}
@keyframes ripple-animation {
    to {
        transform: scale(4);
        opacity: 0;
    }
}
`;

const styleSheet = document.createElement("style");
styleSheet.textContent = rippleStyles;
document.head.appendChild(styleSheet);
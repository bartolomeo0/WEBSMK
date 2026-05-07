// Mobile Navigation
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

if (hamburger && navMenu) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
  });
}

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((n) => {
  n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  });
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (header && window.scrollY > 100) {
    header.style.background = "rgba(30, 58, 138, 0.98)";
  } else if (header) {
    header.style.background = "rgba(30, 58, 138, 0.95)";
  }
});

// Active nav link on scroll
window.addEventListener("scroll", () => {
  let current = "";
  const sections = document.querySelectorAll("section");

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Card hover animation
document.querySelectorAll(".jurusan-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-12px) scale(1.02)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0) scale(1)";
  });
});

// Floating shapes animation
function animateShapes() {
  const shapes = document.querySelectorAll(".shape");
  shapes.forEach((shape, index) => {
    shape.style.animationDelay = `${index * 2}s`;
  });
}

if (document.querySelector(".floating-shapes")) {
  animateShapes();
}
// ========================================
// SMK PONOROGO - INTERACTIVE SCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", function () {
  // 🔥 LOADING OVERLAY & PAGE TRANSITION
  const loader = document.getElementById("loader");

  // Hide loader setelah page load
  window.addEventListener("load", () => {
    setTimeout(() => {
      if (loader) loader.classList.add("hidden");
    }, 500);
  });

  // TRANSISI HALUS KE JURUSAN
  document.querySelectorAll(".card-btn").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      if (loader) loader.classList.remove("hidden");

      setTimeout(() => {
        window.location.href = this.getAttribute("href");
      }, 400);
    });
  });

  // 📱 MOBILE MENU
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger) {
    hamburger.onclick = function () {
      hamburger.classList.toggle("active");
      navMenu.classList.toggle("active");
    };
  }

  // Close mobile menu on link click
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.onclick = () => {
      if (hamburger) {
        hamburger.classList.remove("active");
        navMenu.classList.remove("active");
      }
    };
  });

  // 🎨 SMOOTH SCROLL
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.onclick = function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };
  });

  // 🌙 NAVBAR SCROLL EFFECT
  window.onscroll = function () {
    const header = document.querySelector(".header");
    if (header) {
      if (window.scrollY > 100) {
        header.style.background = "rgba(30, 58, 138, 0.98)";
      } else {
        header.style.background = "rgba(30, 58, 138, 0.95)";
      }
    }
  };

  // ✨ CARD HOVER ANIMATION
  document.querySelectorAll(".jurusan-card").forEach((card) => {
    card.onmouseenter = () => {
      card.style.transform = "translateY(-12px) scale(1.02)";
    };
    card.onmouseleave = () => {
      card.style.transform = "translateY(0) scale(1)";
    };
  });

  // 🎪 PAGE ANIMATION
  document.body.classList.add("page-transition");

  console.log("🚀 SMK Ponorogo Script Loaded!");
});

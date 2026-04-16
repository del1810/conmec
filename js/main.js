/* ============================================
   ICONMEQ - Main JavaScript
   Scroll animations, navbar, interactions
   ============================================ */

/* ---- Navbar scroll effect ---- */
function initNavbar() {
  const nav = document.getElementById("mainNav");
  if (!nav) return;
  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      nav.classList.add("scrolled");
    } else {
      nav.classList.remove("scrolled");
    }
  });
}

/* ---- Mobile menu toggle ---- */
function toggleMenu() {
  const menu = document.getElementById("mobileMenu");
  if (menu) menu.classList.toggle("open");
}
window.toggleMenu = toggleMenu;

/* ---- Scroll-triggered fade-up ---- */
function initScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(el => {
        if (el.isIntersecting) {
          el.target.classList.add("visible");
          observer.unobserve(el.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );
  document.querySelectorAll(".fade-up").forEach(el => observer.observe(el));
}

/* ---- Counter animation ---- */
function animateCounter(el, target, duration = 1800) {
  const isDecimal = target.toString().includes(".");
  const numericTarget = parseFloat(target.toString().replace(/[^0-9.]/g, ""));
  const suffix = target.toString().replace(/[0-9.]/g, "");
  let start = null;
  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = eased * numericTarget;
    el.textContent = isDecimal
      ? current.toFixed(1) + suffix
      : Math.floor(current) + suffix;
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = target;
  }
  requestAnimationFrame(step);
}

function initCounters() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = el.dataset.count;
          if (target) animateCounter(el, target);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.3 }
  );
  document.querySelectorAll("[data-count]").forEach(el => observer.observe(el));
}

/* ---- Form submit handler ---- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = form.querySelector("button[type='submit']");
    const origText = btn.innerHTML;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = '<i class="fa-solid fa-check"></i> Sent Successfully!';
      btn.style.background = "linear-gradient(135deg, #16a34a, #22c55e)";
      form.reset();
      setTimeout(() => {
        btn.innerHTML = origText;
        btn.style.background = "";
        btn.disabled = false;
      }, 3000);
    }, 1800);
  });
}

/* ---- Smooth scroll for anchor links ---- */
function initSmoothScroll() {
  document.querySelectorAll("a[href^='#']").forEach(a => {
    a.addEventListener("click", (e) => {
      const target = document.querySelector(a.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

/* ---- Hero parallax subtle ---- */
function initParallax() {
  const heroBg = document.querySelector(".hero-bg");
  if (!heroBg) return;
  window.addEventListener("scroll", () => {
    const offset = window.scrollY;
    heroBg.style.transform = `translateY(${offset * 0.3}px)`;
  }, { passive: true });
}

/* ---- Tab functionality ---- */
function initTabs() {
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const parent = btn.closest("[data-tabs]");
      const target = btn.dataset.tab;
      parent.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      parent.querySelectorAll(".tab-panel").forEach(p => {
        p.style.display = p.dataset.panel === target ? "block" : "none";
      });
      btn.classList.add("active");
    });
  });
}

/* ---- Stagger card animations ---- */
function staggerCards() {
  document.querySelectorAll(".cards-grid > *, .profile-grid > *, .visitor-grid > *, .why-grid > *").forEach((card, i) => {
    card.style.transitionDelay = `${(i % 3) * 0.1}s`;
  });
}

/* ---- Init all ---- */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initScrollAnimations();
  initCounters();
  initContactForm();
  initSmoothScroll();
  initParallax();
  initTabs();
  staggerCards();
});

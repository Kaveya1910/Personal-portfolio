const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Subtle editorial role cross-fade in Hero
const roles = [
  "Full Stack Developer",
  "React.js Developer",
  "Node.js Developer",
  "Frontend Enthusiast"
];

let roleIndex = 0;

if (!prefersReducedMotion) {
  const roleEl = $("#typed");
  if (roleEl) {
    setInterval(() => {
      roleEl.classList.add("is-changing");
      setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleEl.textContent = roles[roleIndex];
        roleEl.classList.remove("is-changing");
      }, 350);
    }, 3200);
  }
}

// Scroll Reveal & Stat Counters
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("in");

      entry.target.querySelectorAll("[data-n]").forEach((el) => {
        const targetNum = Number(el.dataset.n);
        if (prefersReducedMotion) {
          el.textContent = targetNum;
          return;
        }
        let current = 0;
        const step = Math.max(1, Math.ceil(targetNum / 45));
        const timer = setInterval(() => {
          current = Math.min(targetNum, current + step);
          el.textContent = current;
          if (current === targetNum) clearInterval(timer);
        }, 28);
      });

      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.14 }
);

$$(".reveal").forEach((el, index) => {
  el.style.transitionDelay = `${(index % 4) * 80}ms`;
  revealObserver.observe(el);
});

// Scroll Progress, Sticky Header, Active Navigation Indicator
const sections = [...$$("main section")];
const navLinks = [...$$("#links a")];

window.addEventListener(
  "scroll",
  () => {
    const doc = document.documentElement;
    const scrollTop = doc.scrollTop;
    const maxScroll = doc.scrollHeight - doc.clientHeight;

    const progress = $("#progress");
    if (progress && maxScroll > 0) {
      progress.style.width = `${(scrollTop / maxScroll) * 100}%`;
    }

    const nav = $("#nav");
    if (nav) {
      nav.classList.toggle("scrolled", scrollTop > 24);
    }

    const currentSection = sections
      .filter((sec) => sec.offsetTop - 160 <= scrollTop)
      .pop();

    navLinks.forEach((link) => {
      const isMatch = currentSection && link.hash === `#${currentSection.id}`;
      link.classList.toggle("active", Boolean(isMatch));
    });
  },
  { passive: true }
);

// Responsive Mobile Navigation
const menuBtn = $("#menu");
const menuIcon = $("#menu i");
const linksContainer = $("#links");

function setMenuState(isOpen) {
  if (!linksContainer || !menuBtn) return;
  linksContainer.classList.toggle("open", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
  if (menuIcon) {
    menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  }
}

if (menuBtn && linksContainer) {
  menuBtn.addEventListener("click", () => {
    const isOpen = !linksContainer.classList.contains("open");
    setMenuState(isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });
}

// Theme Toggle (Defaults to Signature Pink & Black Dark Theme)
const root = document.documentElement;
const themeBtn = $("#theme");
const themeIcon = $("#theme i");

try {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    root.dataset.theme = savedTheme;
    if (themeIcon) {
      themeIcon.className = savedTheme === "light" ? "fa-solid fa-moon" : "fa-solid fa-sun";
    }
  }
} catch (e) {
  // Ignore storage access errors
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const nextIsLight = root.dataset.theme !== "light";
    root.dataset.theme = nextIsLight ? "light" : "dark";
    if (themeIcon) {
      themeIcon.className = nextIsLight ? "fa-solid fa-moon" : "fa-solid fa-sun";
    }
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch (e) {
      // Ignore storage access errors
    }
  });
}

// Refined Custom Cursor (Desktop Pointer Only)
if (!prefersReducedMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  const dot = $(".cursor-dot");
  const ring = $(".cursor-ring");

  if (dot && ring) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      document.body.classList.add("cursor-active");
      dot.style.left = `${mouseX}px`;
      dot.style.top = `${mouseY}px`;
    });

    document.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-active", "cursor-hover");
    });

    window.addEventListener("touchstart", () => {
      document.body.classList.remove("cursor-active", "cursor-hover");
    }, { passive: true });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.left = `${ringX}px`;
      ring.style.top = `${ringY}px`;
      requestAnimationFrame(animateRing);
    }
    requestAnimationFrame(animateRing);

    $$("a, button, input, textarea").forEach((el) => {
      el.addEventListener("mouseenter", () => document.body.classList.add("cursor-hover"));
      el.addEventListener("mouseleave", () => document.body.classList.remove("cursor-hover"));
    });
  }
}

// Contact Form (mailto)
const form = $("#form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#fn").value.trim();
    const email = $("#fe").value.trim();
    const message = $("#fm").value.trim();
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.location.href = `mailto:k.kaveya10@gmail.com?subject=${encodeURIComponent(`Portfolio message from ${name}`)}&body=${body}`;
  });
}

// Footer Year
const yearEl = $("#yr");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

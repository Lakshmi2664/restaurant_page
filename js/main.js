/* =============================================================
   SAFFRON TABLE — main.js
   Features: dark mode, sticky nav, active section, gallery
             lightbox, form validation, today's special,
             fade-in animations
   ============================================================= */

(function () {
  "use strict";

  /* ── Dark Mode ─────────────────────────────────────────── */
  const darkToggle = document.getElementById("darkToggle");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

  function applyTheme(dark) {
    document.body.classList.toggle("dark-mode", dark);
    if (darkToggle) {
      darkToggle.innerHTML = dark
        ? '<i class="bi bi-sun-fill"></i> Light'
        : '<i class="bi bi-moon-fill"></i> Dark';
    }
  }

  const saved = localStorage.getItem("darkMode");
  if (saved !== null) {
    applyTheme(saved === "true");
  } else {
    applyTheme(prefersDark.matches);
  }

  if (darkToggle) {
    darkToggle.addEventListener("click", () => {
      const next = !document.body.classList.contains("dark-mode");
      applyTheme(next);
      localStorage.setItem("darkMode", next);
    });
  }

  /* ── Sticky Navbar shadow ──────────────────────────────── */
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (navbar) navbar.classList.toggle("scrolled", window.scrollY > 50);
  });

  /* ── Active nav-link on scroll ─────────────────────────── */
  const sections = document.querySelectorAll("section[id], div[id]");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link[href^='#']");

  function updateActive() {
    const scrollY = window.scrollY + 100;
    let current = "";
    sections.forEach((sec) => {
      if (sec.offsetTop <= scrollY) current = sec.id;
    });
    navLinks.forEach((link) => {
      const target = link.getAttribute("href").slice(1);
      link.classList.toggle("active", target === current);
    });
  }

  window.addEventListener("scroll", updateActive);
  updateActive();

  /* ── Smooth-close mobile menu on link click ────────────── */
  const navCollapse = document.getElementById("mainNav");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navCollapse && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getInstance(navCollapse)?.hide();
      }
    });
  });

  /* ── Today's Special (day-of-week based) ──────────────── */
  const specials = [
    { name: "Sunday Brunch Platter", desc: "Eggs Benedict, smoked salmon & seasonal greens", emoji: "🍳" },
    { name: "Monday Curry Night", desc: "Slow-cooked lamb rogan josh with saffron pilaf", emoji: "🍛" },
    { name: "Tuesday Taco Twist", desc: "Spiced chicken tacos with mango salsa & lime crema", emoji: "🌮" },
    { name: "Wednesday Pasta Fresca", desc: "House-made fettuccine in truffle cream sauce", emoji: "🍝" },
    { name: "Thursday Grill Special", desc: "Prime rib-eye, chimichurri & rosemary potatoes", emoji: "🥩" },
    { name: "Friday Sea Harvest", desc: "Pan-seared halibut, lemon beurre blanc & asparagus", emoji: "🐟" },
    { name: "Saturday Feast Night", desc: "Chef's tasting board — five courses, one table, one night", emoji: "🍽️" },
  ];

  const today = new Date().getDay();
  const special = specials[today];
  const specialBanner = document.getElementById("todays-special");

  if (specialBanner && special) {
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    specialBanner.querySelector(".special-day").textContent =
      `${days[today]}'s Special`;
    specialBanner.querySelector(".special-name").textContent =
      `${special.emoji} ${special.name}`;
    specialBanner.querySelector(".special-desc").textContent =
      special.desc;
  }

  /* ── Gallery Lightbox ──────────────────────────────────── */
  const galleryModal = document.getElementById("galleryModal");
  const lightboxImg  = document.getElementById("lightboxImg");
  const lightboxCap  = document.getElementById("lightboxCaption");

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img   = item.querySelector("img");
      const modal = new bootstrap.Modal(galleryModal);
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      if (lightboxCap) lightboxCap.textContent = img.alt;
      modal.show();
    });
  });

  /* ── Contact Form Validation ───────────────────────────── */
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setValid(field, valid, msg = "") {
    field.classList.toggle("is-invalid", !valid);
    field.classList.toggle("is-valid", valid);
    const fb = field.nextElementSibling;
    if (fb && fb.classList.contains("invalid-feedback")) {
      fb.textContent = msg;
    }
  }
  const dateInput = document.getElementById("fdate");

if (dateInput) {
  dateInput.min = new Date().toISOString().split("T")[0];
}
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;

      const name    = document.getElementById("fname");
      const email   = document.getElementById("femail");
      const phone   = document.getElementById("fphone");
      const date    = document.getElementById("fdate");
      const message = document.getElementById("fmessage");
      const guests  = document.getElementById("fguests");

      // Name: 2–60 chars
      if (!name.value.trim() || name.value.trim().length < 2) {
        setValid(name, false, "Name must be at least 2 characters.");
        ok = false;
      } else if (name.value.trim().length > 60) {
        setValid(name, false, "Name must be under 60 characters.");
        ok = false;
      } else {
        setValid(name, true);
      }

      // Email
      if (!validateEmail(email.value.trim())) {
        setValid(email, false, "Please enter a valid email address.");
        ok = false;
      } else {
        setValid(email, true);
      }

      // Preferred Date
      if (!date.value) {
        setValid(date, false, "Please select a date.");
        ok = false;
      } else {
        const selectedDate = new Date(date.value);
        const today = new Date();

  // time remove cheyyadaniki
        today.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
        setValid(date, false, "Please select today or a future date.");
        ok = false;
        } else {
          setValid(date, true);
        }
    }

      // Phone (optional, but if filled must look valid)
      if (phone.value.trim() && !/^[\d\s\+\-\(\)]{7,15}$/.test(phone.value.trim())) {
        setValid(phone, false, "Enter a valid phone number.");
        ok = false;
      } else {
        setValid(phone, true);
      }

      // Message: 10–500 chars
      if (!message.value.trim() || message.value.trim().length < 10) {
        setValid(message, false, "Message must be at least 10 characters.");
        ok = false;
      } else if (message.value.trim().length > 500) {
        setValid(message, false, "Message must be under 500 characters.");
        ok = false;
      } else {
        setValid(message, true);
      }

      if (ok) {
        // Simulate submission
        contactForm.style.display = "none";
        formSuccess.style.display = "block";


      const reservation = {
        name: name.value,
        email: email.value,
        phone: phone.value,
        date: date.value,
        guests: guests.value,
        message: message.value
      };

      let reservations =
        JSON.parse(localStorage.getItem("reservations")) || [];

      reservations.push(reservation);

      localStorage.setItem(
        "reservations",
        JSON.stringify(reservations)
      );
      contactForm.reset();

      }
    });

    // Live re-validate on input
    contactForm.querySelectorAll("input, textarea, select").forEach((field) => {
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid")) {
          field.classList.remove("is-invalid");
        }
      });
    });
  }

  /* ── Fade-up scroll animations ─────────────────────────── */
  const fadeEls = document.querySelectorAll(".fade-up");

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  fadeEls.forEach((el) => io.observe(el));

  /* ── Character counter for textarea ────────────────────── */
  const msg  = document.getElementById("fmessage");
  const cnt  = document.getElementById("msgCount");
  if (msg && cnt) {
    msg.addEventListener("input", () => {
      cnt.textContent = `${msg.value.length}/500`;
      cnt.style.color = msg.value.length > 460 ? "#dc3545" : "var(--muted)";
    });
  }
})();

document.addEventListener("DOMContentLoaded", () => {
  const langSwitch = document.getElementById("langSwitch");
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const year = document.getElementById("year");

  // Footer year
  if (year) year.textContent = new Date().getFullYear();

  // Persian / English language switch
  let currentLang = "fa";

  function setLanguage(lang) {
    currentLang = lang;
    const isEnglish = lang === "en";

    document.documentElement.lang = isEnglish ? "en" : "fa";
    document.documentElement.dir = isEnglish ? "ltr" : "rtl";
    document.body.classList.toggle("lang-en", isEnglish);

    document.querySelectorAll("[data-fa][data-en]").forEach((element) => {
      element.innerHTML = isEnglish ? element.dataset.en : element.dataset.fa;
    });

    if (langSwitch) langSwitch.textContent = isEnglish ? "FA" : "EN";
    if (menuToggle) {
      menuToggle.setAttribute("aria-label", isEnglish ? "Open menu" : "باز کردن منو");
    }
    document.title = isEnglish
      ? "Mohammad Hossein Rafiei | Web Designer"
      : "محمدحسین رفیعی | طراح وب";

    closeMenu();
  }

  if (langSwitch) {
    langSwitch.addEventListener("click", () => {
      setLanguage(currentLang === "fa" ? "en" : "fa");
    });
  }

  // Mobile navigation
  function closeMenu() {
    if (!mainNav || !menuToggle) return;
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (!mainNav.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });
  }

  // Reveal elements as they enter the viewport
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("visible"));
  }

  // Highlight the navigation item for the visible section
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        document.querySelectorAll(".main-nav a").forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: "-35% 0px -55% 0px" });

    sections.forEach((section) => sectionObserver.observe(section));
  }
});


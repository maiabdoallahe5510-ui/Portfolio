// script.js – portfolio interactivity (Beige Style 1)
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  const navMenu = document.getElementById("nav-menu");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.querySelectorAll("#nav-menu a");
  const backToTop = document.getElementById("back-to-top");

  /* ---------- 1. Mobile menu ---------- */
  function closeMenu() {
    navMenu.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  /* ---------- 2. Typing effect - مرة واحدة بس ---------- */
  const typedEl = document.getElementById("typed");
  const words = ["مصممة ومطورة مواقع"];
  let charIndex = 0;

  function type() {
    const word = words[0];
    if (charIndex <= word.length) {
      typedEl.textContent = word.slice(0, charIndex);
      charIndex++;
      setTimeout(type, 100);
    }
  }
  type();

  /* ---------- 3. Smooth scrolling ---------- */
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      closeMenu();
    });
  });

  /* ---------- 4. Scroll animation ---------- */
  const revealItems = document.querySelectorAll("#about, #skills, #services, #why-me, #projects, #contact");
  revealItems.forEach((el) => el.classList.add("reveal"));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  revealItems.forEach((el) => revealObserver.observe(el));

  /* ---------- 5 & 6. Active nav link + Back to top ---------- */
  const sections = ["me", "about", "skills", "services", "why-me", "projects", "contact"].map((id) =>
    document.getElementById(id)
  ).filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    let current = sections[0].id;
    sections.forEach((section) => {
      if (section.offsetTop - 120 <= y) current = section.id;
    });
    if (window.innerHeight + y >= document.body.offsetHeight - 2) {
      current = "contact";
    }
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
    backToTop.classList.toggle("show", y > 400);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- 7. Contact form validation ---------- */
  const form = document.querySelector(".form");
  const status = document.getElementById("form-status");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setError(input, message) {
    document.getElementById(input.id + "-error").textContent = message;
    input.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  }

  function validate() {
    const name = form.elements.name;
    const email = form.elements.email;
    const message = form.elements.message;

    const nameOk = setError(name, name.value.trim() ? "" : "من فضلك أدخل اسمك.");
    const emailOk = setError(
      email,
      !email.value.trim()
        ? "من فضلك أدخل بريدك الإلكتروني."
        : emailPattern.test(email.value.trim())
        ? ""
        : "من فضلك أدخل بريدًا إلكترونيًا صحيحًا."
    );
    const messageOk = setError(
      message,
      message.value.trim() ? "" : "من فضلك اكتب رسالتك."
    );
    return nameOk && emailOk && messageOk;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";
    if (validate()) {
      status.textContent = "شكرًا لك! تم إرسال رسالتك.";
      form.reset();
    }
  });
});
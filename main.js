// Dinamička godina u footeru
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// Hamburger meni
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.getElementById("main-nav");

if (menuToggle && mainNav) {
  const setMenu = (open) => {
    mainNav.classList.toggle("nav-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Zatvori navigaciju" : "Otvori navigaciju");
    menuToggle.textContent = open ? "✕" : "☰";
  };

  menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    setMenu(!mainNav.classList.contains("nav-open"));
  });

  // Klik van menija zatvara meni
  document.addEventListener("click", (e) => {
    if (
      mainNav.classList.contains("nav-open") &&
      !mainNav.contains(e.target) &&
      e.target !== menuToggle
    ) {
      setMenu(false);
    }
  });

  // Escape zatvara meni
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mainNav.classList.contains("nav-open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  // Ako se prozor poveća na desktop, resetuj meni
  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) setMenu(false);
  });
}

// Kontakt forma: otvara WhatsApp sa unapred popunjenom porukom
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(contactForm);
    const text =
      "Zdravo, zovem se " + d.get("ime") + ".\n" +
      "Mesto: " + d.get("mesto") + "\n" +
      "Telefon: " + d.get("telefon") + "\n" +
      "Opis posla: " + d.get("opis");
    window.open(
      "https://wa.me/381656036888?text=" + encodeURIComponent(text),
      "_blank",
      "noopener"
    );
  });
}

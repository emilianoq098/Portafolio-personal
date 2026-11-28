import "./style.css";

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

if (prefersReducedMotion) {
  document.documentElement.classList.add("reduce-motion");
}

if (finePointer && !prefersReducedMotion) {
  const cursor = document.querySelector("#cursor");
  document.body.classList.add("has-custom-cursor");
  let pointerX = 0;
  let pointerY = 0;
  let cursorX = 0;
  let cursorY = 0;

  document.addEventListener("pointermove", (event) => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    cursor.classList.add("is-visible");
  });

  document.querySelectorAll("a, button, input, select, textarea").forEach((element) => {
    element.addEventListener("pointerenter", () => cursor.classList.add("is-large"));
    element.addEventListener("pointerleave", () => cursor.classList.remove("is-large"));
  });

  const followPointer = () => {
    cursorX += (pointerX - cursorX) * 0.22;
    cursorY += (pointerY - cursorY) * 0.22;
    cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) translate(-50%, -50%)`;
    requestAnimationFrame(followPointer);
  };
  requestAnimationFrame(followPointer);
}

const revealItems = document.querySelectorAll(".reveal");
if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("in"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  revealItems.forEach((item, index) => {
    item.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 70}ms`);
    revealObserver.observe(item);
  });
}

if (finePointer && !prefersReducedMotion) {
  document.querySelectorAll("[data-magnetic]").forEach((element) => {
    element.addEventListener("pointermove", (event) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left - bounds.width / 2) * 0.25;
      const y = (event.clientY - bounds.top - bounds.height / 2) * 0.25;
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}

const previewRows = document.querySelectorAll(".project-row[data-preview]");
if (finePointer && !prefersReducedMotion) {
  previewRows.forEach((row) => {
    row.addEventListener("pointermove", (event) => {
      row.style.setProperty("--preview-x", `${event.clientX}px`);
      row.style.setProperty("--preview-y", `${event.clientY}px`);
    });
    row.addEventListener("pointerenter", () => row.classList.add("preview-active"));
    row.addEventListener("pointerleave", () => row.classList.remove("preview-active"));
  });
}

const navShell = document.querySelector(".nav-shell");
const navToggle = document.querySelector(".nav-toggle");
const navMenu = document.querySelector("#nav-menu");

if (navShell && navToggle && navMenu) {
  const isMenuOpen = () => navShell.classList.contains("is-open");
  const setMenuOpen = (open) => {
    navShell.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
  };

  navToggle.addEventListener("click", () => setMenuOpen(!isMenuOpen()));

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("pointerdown", (event) => {
    if (isMenuOpen() && !navShell.contains(event.target)) setMenuOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isMenuOpen()) return;
    setMenuOpen(false);
    navToggle.focus();
  });

  window.matchMedia("(min-width: 761px)").addEventListener("change", (event) => {
    if (event.matches) setMenuOpen(false);
  });
}

const form = document.querySelector("#contact-form");
const formStatus = form.querySelector(".form-status");
const submitButton = form.querySelector('button[type="submit"]');
const honeypot = form.querySelector('input[name="company_website"]');
const endpoint = (import.meta.env.VITE_FORM_ENDPOINT || "").trim();

const setStatus = (message, isError = false) => {
  formStatus.textContent = message;
  formStatus.classList.toggle("status-error", isError);
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  // Campo trampa: si viene completo, es un bot y no se envía nada.
  if (honeypot.value.trim() !== "") return;
  if (!form.reportValidity()) return;

  // Sin endpoint configurado no hay envío: lo decimos en vez de fingir éxito.
  if (!endpoint) {
    setStatus(
      "El formulario todavía no está conectado, así que este mensaje no se envió. Escribime por email o WhatsApp y lo vemos.",
      true,
    );
    return;
  }

  const originalButtonText = submitButton.innerHTML;
  submitButton.disabled = true;
  submitButton.setAttribute("aria-busy", "true");
  submitButton.innerHTML = "Enviando…";
  setStatus("");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    if (!response.ok) {
      throw new Error(`El servicio respondió con estado ${response.status}.`);
    }
    setStatus("Mensaje enviado. Te respondo en menos de 24 h.");
    form.reset();
  } catch (error) {
    console.error("No se pudo enviar el formulario de contacto:", error);
    setStatus("No se pudo enviar el mensaje. Probá de nuevo en un rato o escribime por email.", true);
  } finally {
    submitButton.disabled = false;
    submitButton.removeAttribute("aria-busy");
    submitButton.innerHTML = originalButtonText;
  }
});

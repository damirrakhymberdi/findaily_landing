// app.js - Header mobile menu (simple + accessible)
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

function setMenuOpen(isOpen) {
  nav.classList.toggle("is-open", isOpen);
  menuBtn.classList.toggle("is-active", isOpen);
  menuBtn.setAttribute("aria-expanded", String(isOpen));
}

if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => {
    setMenuOpen(!nav.classList.contains("is-open"));
  });

  // outside click -> close
  document.addEventListener("click", (e) => {
    const inside = nav.contains(e.target) || menuBtn.contains(e.target);
    if (!inside) setMenuOpen(false);
  });

  // Esc -> close
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });
}

// register.html: preselect role from ?role=investor|entrepreneur
(() => {
  const roleSelect = document.getElementById("roleSelect");
  if (!roleSelect) return;

  const role = new URLSearchParams(window.location.search).get("role");
  if (!role) return;

  const normalized = role.toLowerCase();
  for (const opt of roleSelect.options) {
    if (opt.value === normalized) {
      roleSelect.value = normalized;
      break;
    }
  }
})();

/* ==========================================================================
   Alternância Claro / Escuro com persistência em localStorage
   ========================================================================== */

const STORAGE_KEY = "virada_theme";

export function getTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function updateThemeUi(theme) {
  const isDark = theme === "dark";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", isDark ? "#0a110e" : "#0f9d68");

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(isDark));
    btn.setAttribute("aria-label", isDark ? "Mudar para modo claro" : "Mudar para modo escuro");
    btn.setAttribute("title", isDark ? "Mudar para modo claro" : "Mudar para modo escuro");
  });

  document.querySelectorAll("[data-theme-label]").forEach((el) => {
    el.textContent = isDark ? "Modo Claro" : "Modo Escuro";
  });
}

export function setTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // sem acesso ao storage
  }
  updateThemeUi(next);
}

export function initTheme(onChange) {
  updateThemeUi(getTheme());
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = getTheme() === "dark" ? "light" : "dark";
      setTheme(next);
      if (typeof onChange === "function") onChange(next);
    });
  });
}

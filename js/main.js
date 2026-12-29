/* ==========================================================================
   Virada Digital — Interações principais do site comercial
   ========================================================================== */

import { getTheme, initTheme } from "./theme.js";

function showToast(msg) {
  const el = document.getElementById("site-toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  window.clearTimeout(showToast._timer);
  showToast._timer = window.setTimeout(() => el.classList.remove("is-visible"), 2600);
}

function setPreviewMode(mode) {
  const isDark = mode === "dark";
  const img = document.getElementById("demo-preview-img");
  if (img) {
    img.src = isDark ? "./assets/demo-dark.svg" : "./assets/demo-light.svg";
    img.alt = isDark
      ? "Exemplo ilustrativo de site moderno no modo escuro"
      : "Exemplo ilustrativo de site moderno no modo claro";
  }
  document.querySelectorAll("[data-demo-mode]").forEach((btn) => {
    const active = btn.getAttribute("data-demo-mode") === (isDark ? "dark" : "light");
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });
}

function initHeaderAndDrawer() {
  const header = document.getElementById("site-header");
  const drawer = document.getElementById("mobile-drawer");
  const openBtn = document.getElementById("mobile-menu-open");
  const closeBtn = document.getElementById("mobile-menu-close");

  window.addEventListener(
    "scroll",
    () => header?.classList.toggle("is-scrolled", window.scrollY > 10),
    { passive: true }
  );

  const open = () => {
    drawer?.classList.add("is-open");
    drawer?.setAttribute("aria-hidden", "false");
    openBtn?.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
  };
  const close = () => {
    drawer?.classList.remove("is-open");
    drawer?.setAttribute("aria-hidden", "true");
    openBtn?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
  };

  openBtn?.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  drawer?.querySelector(".mobile-drawer-backdrop")?.addEventListener("click", close);
  drawer?.querySelectorAll("a[href^='#']").forEach((a) => a.addEventListener("click", close));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer?.classList.contains("is-open")) {
      close();
    }
  });
}

function initFaq() {
  document.querySelectorAll(".faq-item .faq-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(open));
    });
  });
}

function initPlanSelection() {
  const planSelect = document.getElementById("contact-plan");
  document.querySelectorAll("[data-select-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosen = btn.getAttribute("data-select-plan");
      if (planSelect && chosen) {
        planSelect.value = chosen;
      }
      document.getElementById("contato")?.scrollIntoView({ behavior: "smooth" });
      window.setTimeout(() => document.getElementById("contact-name")?.focus(), 450);
    });
  });
}

function applyContactConfig(cfg) {
  const c = cfg?.contact || {};
  const waDigits = String(c.whatsappNumber || "").replace(/\D/g, "");

  if (c.serviceArea) {
    const areaEl = document.getElementById("contact-area");
    if (areaEl) areaEl.textContent = c.serviceArea;
  }

  const defaultWaUrl = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        "Olá! Gostaria de solicitar uma prévia gratuita do novo site da minha empresa."
      )}`
    : "";

  const waItem = document.getElementById("contact-wa-item");
  const waLink = document.getElementById("contact-wa-link");
  const directActions = document.getElementById("contact-direct-actions");
  const directWaBtn = document.getElementById("contact-direct-wa-btn");
  const drawerWaLink = document.getElementById("drawer-wa-link");
  const footerWaItem = document.getElementById("footer-wa-item");
  const footerWa = document.getElementById("footer-wa-link");

  if (waDigits) {
    const waLabel = `WhatsApp: ${c.whatsappDisplay || waDigits}`;
    if (waItem && waLink) {
      waItem.hidden = false;
      waLink.textContent = waLabel;
      waLink.href = defaultWaUrl;
    }
    if (directActions && directWaBtn) {
      directActions.hidden = false;
      directWaBtn.href = defaultWaUrl;
      directWaBtn.dataset.waDigits = waDigits;
    }
    if (drawerWaLink) {
      drawerWaLink.hidden = false;
      drawerWaLink.href = defaultWaUrl;
    }
    if (footerWaItem && footerWa) {
      footerWaItem.hidden = false;
      footerWa.hidden = false;
      footerWa.textContent = waLabel;
      footerWa.href = defaultWaUrl;
    }
  } else {
    if (waItem) waItem.hidden = true;
    if (directActions) directActions.hidden = true;
    if (drawerWaLink) drawerWaLink.hidden = true;
    if (footerWaItem) footerWaItem.hidden = true;
  }

  const emailItem = document.getElementById("contact-email-item");
  const emailLink = document.getElementById("contact-email-link");
  if (c.email && emailItem && emailLink) {
    emailItem.hidden = false;
    emailLink.textContent = c.email;
    emailLink.href = `mailto:${c.email}`;
  }

  const igItem = document.getElementById("contact-ig-item");
  const igLink = document.getElementById("contact-ig-link");
  if (c.instagramUrl && igItem && igLink) {
    igItem.hidden = false;
    igLink.textContent = c.instagramHandle || "Instagram";
    igLink.href = c.instagramUrl;
  }

  // Footer links dinâmicos
  const footerEmailItem = document.getElementById("footer-email-item");
  const footerEmail = document.getElementById("footer-email-link");
  if (c.email && footerEmail) {
    if (footerEmailItem) footerEmailItem.hidden = false;
    footerEmail.hidden = false;
    footerEmail.textContent = c.email;
    footerEmail.href = `mailto:${c.email}`;
  }
  const footerIgItem = document.getElementById("footer-ig-item");
  const footerIg = document.getElementById("footer-ig-link");
  if (c.instagramUrl && footerIg) {
    if (footerIgItem) footerIgItem.hidden = false;
    footerIg.hidden = false;
    footerIg.textContent = c.instagramHandle || "Instagram";
    footerIg.href = c.instagramUrl;
  }
}

function initContactForm(getConfig) {
  const form = document.getElementById("preview-request-form");
  const confirmBox = document.getElementById("form-confirmation");
  const confirmText = document.getElementById("form-confirmation-text");
  const confirmWaBtn = document.getElementById("form-confirmation-wa");

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name")?.value.trim() || "";
    const company = document.getElementById("contact-company")?.value.trim() || "";
    const website = document.getElementById("contact-website")?.value.trim() || "";
    const segment = document.getElementById("contact-segment")?.value || "";
    const plan = document.getElementById("contact-plan")?.value || "";
    const notes = document.getElementById("contact-notes")?.value.trim() || "";

    if (!name || !company || !website) {
      showToast("Preencha nome, empresa e endereço do site atual.");
      return;
    }

    const message =
      `Olá! Quero solicitar uma prévia pela Virada Digital:\n` +
      `• Nome: ${name}\n` +
      `• Empresa: ${company}\n` +
      `• Site atual: ${website}\n` +
      `• Segmento: ${segment}\n` +
      `• Interesse: ${plan}\n` +
      (notes ? `• Observações: ${notes}\n` : "");

    const rawWa =
      getConfig()?.contact?.whatsappNumber ||
      document.getElementById("contact-direct-wa-btn")?.dataset.waDigits ||
      "";
    const waDigits = String(rawWa).replace(/\D/g, "");
    if (waDigits) {
      const url = `https://wa.me/${waDigits}?text=${encodeURIComponent(message)}`;
      window.open(url, "_blank", "noopener,noreferrer");
      if (confirmBox && confirmText && confirmWaBtn) {
        confirmBox.hidden = false;
        confirmText.textContent =
          "Redirecionamos sua solicitação para o WhatsApp com os dados já preenchidos. Se a janela não abriu, clique no botão abaixo.";
        confirmWaBtn.hidden = false;
        confirmWaBtn.href = url;
      }
      showToast("Abrindo conversa no WhatsApp");
      return;
    }

    if (confirmBox && confirmText && confirmWaBtn) {
      confirmBox.hidden = false;
      confirmWaBtn.hidden = true;
      confirmText.textContent =
        `Recebemos o resumo de ${company} (${website}) para ${plan}. ` +
        `Nosso canal direto de atendimento está em atualização — envie este endereço junto ao contato comercial que compartilhou este site com você.`;
    }
    showToast("Resumo da solicitação preparado");
  });
}

async function bootstrap() {
  let config = null;

  initTheme((nextTheme) => setPreviewMode(nextTheme));
  setPreviewMode(getTheme());
  initHeaderAndDrawer();
  initFaq();
  initPlanSelection();

  document.querySelectorAll("[data-demo-mode]").forEach((btn) => {
    btn.addEventListener("click", () => setPreviewMode(btn.getAttribute("data-demo-mode")));
  });

  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  try {
    const res = await fetch("./data/site-config.json");
    if (res.ok) {
      config = await res.json();
      applyContactConfig(config);
    }
  } catch {
    // segue funcionando sem bloquear a página
  }

  initContactForm(() => config);
}

bootstrap();

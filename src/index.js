// ===================================
// INDEX.JS - IMPORTACIONES CORREGIDAS
// Archivo: src/index.js
// ===================================

import "./js/carousel.js";
import "./js/faq.js";
import "./js/3-hours.js";
import "./js/4-hours.js";
import "./js/apu-katunki.js";
import "./js/half-day.js";
import "./js/yuchuy-qosqo.js";
import "./js/yanaqocha-qeullaqocha.js";
import "./js/contactMap.js";

// ✅ Importar setupBookingForm (sistema principal)
import { setupBookingForm } from "./js/book-now.js";

document.addEventListener("DOMContentLoaded", function () {
  console.log("🚀 Go Peru Now - Frontend cargado completamente");

  // Inicializar timeline de Sacred Valley (yuchuy-qosqo)
  if (typeof initSacredValleyTimeline !== "undefined") {
    initSacredValleyTimeline();
  }

  // Manejar formulario de contacto (frontend only)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = this.querySelector('[name="name"]').value.trim();
      const email = this.querySelector('[name="email"]').value.trim();
      const message = this.querySelector('[name="message"]').value.trim();

      if (!name || !email || !message) {
        alert("Por favor, completa todos los campos.");
        return;
      }

      alert("¡Gracias por tu mensaje! Te contactaremos pronto.");
      this.reset();
    });
  }

  // Footer contact form (frontend only)
  const footerForm = document.getElementById("footerContactForm");
  if (footerForm) {
    footerForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const email = this.querySelector('[name="email"]').value.trim();

      if (!email) {
        alert("Por favor, ingresa tu email.");
        return;
      }

      alert("¡Te has suscrito exitosamente!");
      this.reset();
    });
  }

  // ✅ INICIALIZAR SOLO UN SISTEMA DE BOOKING
  setupBookingForm();

  console.log("✅ Todas las funcionalidades inicializadas");
});
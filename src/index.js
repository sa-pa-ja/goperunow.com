// ===================================
// INDEX.JS - IMPORTACIONES CORREGIDAS
// Archivo: src/index.js
// ===================================

import { initCarousel } from "./js/carousel.js";
import { initContactMap } from "./js/contactMap.js";

import bookingManager from "./js/booking.js";
// ...existing code...

// ...otros imports...
import contactFormManager from "./js/contactForm.js";

import footerContactFormManager from "./js/footerContactForm.js";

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
// En tu src/index.js, agrega esta importación

document.addEventListener("DOMContentLoaded", function () {
  console.log("🚀 Go Peru Now - Frontend cargado completamente");

  // Inicializar timeline de Sacred Valley (yuchuy-qosqo)
  if (typeof initSacredValleyTimeline !== "undefined") {
    initSacredValleyTimeline();
  }

  // Inicializar el carousel si existe en la página
  if (document.querySelector(".carousel")) {
    initCarousel();
  }

  // Inicializa el mapa de contacto si existe el div #map
  if (document.getElementById("map")) {
    initContactMap();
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

  // ✅ INICIALIZAR SISTEMA DE BOOKING AVANZADO
  bookingManager.init();

  // ...otros inicializadores...
  contactFormManager.init();

  // ...otros inicializadores...
  footerContactFormManager.init();

  console.log("✅ Todas las funcionalidades inicializadas");
});

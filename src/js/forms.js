import { apiClient } from "./api.js";

// Utility function to show messages - MEJORADA
function showMessage(container, message, type) {
  if (!container) {
    console.error("❌ Message container not found!");
    // Crear un contenedor temporal si no existe
    container = document.createElement("div");
    container.id = "temp-message";
    document.body.appendChild(container);
  }

  // Hacer visible el contenedor
  container.style.display = "block";
  container.style.visibility = "visible";
  container.style.opacity = "1";

  // Aplicar estilos según el tipo
  const baseClasses = "p-4 mb-4 rounded-lg transition-all duration-300";
  const typeClasses =
    type === "success"
      ? "bg-green-50 border border-green-200 text-green-800"
      : "bg-red-50 border border-red-200 text-red-800";

  container.className = `${baseClasses} ${typeClasses}`;

  container.innerHTML = `
    <div class="flex">
      <div class="flex-shrink-0">
        <svg class="h-5 w-5 ${
          type === "success" ? "text-green-400" : "text-red-400"
        }" viewBox="0 0 20 20" fill="currentColor">
          ${
            type === "success"
              ? '<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />'
              : '<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />'
          }
        </svg>
      </div>
      <div class="ml-3">
        <h3 class="text-sm font-medium">${
          type === "success" ? "¡Éxito!" : "Error"
        }</h3>
        <p class="mt-2 text-sm">${message}</p>
      </div>
    </div>
  `;

  // Scroll hacia el mensaje
  container.scrollIntoView({ behavior: "smooth", block: "center" });

  // Auto-hide success messages after 8 seconds
  if (type === "success") {
    setTimeout(() => {
      container.style.opacity = "0";
      setTimeout(() => {
        container.style.display = "none";
      }, 300);
    }, 8000);
  }

  console.log(`✅ Message shown: ${type} - ${message}`);
}

// Contact form handler for detailed contact form (contact-us.html) - MEJORADA
export async function handleContactForm(event) {
  event.preventDefault();
  console.log("📧 Contact form submitted!");

  const form = event.target;
  const submitBtn =
    form.querySelector("#contact-submit-btn") ||
    form.querySelector('button[type="submit"]');
  const btnText = form.querySelector("#contact-btn-text");
  const btnLoading = form.querySelector("#contact-btn-loading");
  const messageContainer = form.querySelector("#contact-form-message");

  console.log("🔍 Form elements found:", {
    form: !!form,
    submitBtn: !!submitBtn,
    btnText: !!btnText,
    btnLoading: !!btnLoading,
    messageContainer: !!messageContainer,
  });

  if (!messageContainer) {
    console.warn("⚠️ Message container not found, creating one...");
  }

  const formData = new FormData(form);

  // Log form data for debugging
  console.log("📝 Form data:");
  for (let [key, value] of formData.entries()) {
    console.log(`  ${key}: ${value}`);
  }

  // Show loading state
  const originalBtnText = submitBtn.textContent;
  submitBtn.disabled = true;

  if (btnText && btnLoading) {
    btnText.style.display = "none";
    btnLoading.style.display = "inline-flex";
  } else {
    submitBtn.textContent = "Enviando...";
  }

  if (messageContainer) {
    messageContainer.style.display = "none";
  }

  // Check if this is the detailed contact form (has first_name and last_name)
  const isDetailedForm =
    formData.has("first_name") && formData.has("last_name");

  let contactData;

  if (isDetailedForm) {
    // Formulario de contact-us.html
    contactData = {
      first_name: formData.get("first_name"),
      last_name: formData.get("last_name"),
      email: formData.get("email"),
      message: formData.get("message"),
      phone: formData.get("phone") || null,
      subject: formData.get("subject") || "other",
    };

    console.log("📧 Submitting detailed contact form:", contactData);
  } else {
    // Formulario simple (footer, etc.)
    contactData = {
      name: formData.get("name"),
      email: formData.get("email"),
      message: formData.get("message"),
      phone: formData.get("phone") || null,
      subject: formData.get("subject") || "other",
    };

    console.log("📧 Submitting simple contact form:", contactData);
  }

  try {
    let response;

    if (isDetailedForm) {
      response = await apiClient.submitDetailedContact(contactData);
    } else {
      response = await apiClient.submitContact(contactData);
    }

    console.log("✅ Contact form submitted successfully:", response);

    const customerName = isDetailedForm
      ? `${contactData.first_name} ${contactData.last_name}`
      : contactData.name;
    const subjectText = getSubjectText(contactData.subject);

    const successMessage = `¡Gracias ${customerName}! Tu mensaje sobre "${subjectText}" ha sido enviado exitosamente. Te responderemos dentro de 24 horas en ${
      contactData.email
    }.${response.email_sent ? " Se han enviado correos de confirmación." : ""}`;

    showMessage(messageContainer, successMessage, "success");

    form.reset();
  } catch (error) {
    console.error("❌ Contact form submission failed:", error);

    const errorMessage =
      "Lo sentimos, hubo un error al enviar tu mensaje. Por favor, intenta nuevamente o contáctanos directamente a support@goperunow.com o +51-982-373-883.";

    showMessage(messageContainer, errorMessage, "error");
  } finally {
    // Reset button state
    submitBtn.disabled = false;

    if (btnText && btnLoading) {
      btnText.style.display = "inline";
      btnLoading.style.display = "none";
    } else {
      submitBtn.textContent = originalBtnText;
    }

    console.log("🔄 Button state reset");
  }
}

// Booking form handler (existing)
export async function handleBookingForm(event) {
  event.preventDefault();

  const form = event.target;
  const submitBtn = form.querySelector("#submit-btn");
  const btnText = form.querySelector("#btn-text");
  const btnLoading = form.querySelector("#btn-loading");
  const messageContainer = form.querySelector("#form-message");
  const formData = new FormData(form);

  // Show loading state
  submitBtn.disabled = true;
  btnText.style.display = "none";
  btnLoading.style.display = "inline-flex";
  messageContainer.style.display = "none";

  // Prepare booking data
  const bookingData = {
    name: `${formData.get("first_name")} ${formData.get("last_name")}`,
    email: formData.get("email"),
    phone: formData.get("phone"),
    tour: formData.get("tour") || "Sacred Valley Exploration",
    date: formData.get("date") || new Date().toISOString().split("T")[0],
    guests: parseInt(formData.get("guests")) || 2,
    experience: formData.get("experience") || "Intermediate",
    message: `Experience Level: ${formData.get("experience")}. ${
      formData.get("message") || "No additional requests."
    }`,
  };

  console.log("📋 Submitting booking data:", bookingData);

  try {
    const response = await apiClient.submitBooking(bookingData);
    console.log("✅ Booking submitted successfully:", response);

    showMessage(
      messageContainer,
      `¡Gracias ${bookingData.name}! Tu solicitud de reserva para "${
        bookingData.tour
      }" ha sido enviada exitosamente. Te contactaremos en ${
        bookingData.email
      } dentro de 24 horas para confirmar tu reserva.${
        response.email_sent ? " ¡Se han enviado correos de confirmación!" : ""
      }`,
      "success"
    );

    form.reset();
  } catch (error) {
    console.error("❌ Booking submission failed:", error);

    showMessage(
      messageContainer,
      "Lo sentimos, hubo un error al procesar tu solicitud de reserva. Por favor, intenta nuevamente o contáctanos directamente a support@goperunow.com o +51-982-373-883.",
      "error"
    );
  } finally {
    // Reset button state
    submitBtn.disabled = false;
    btnText.style.display = "inline";
    btnLoading.style.display = "none";
  }
}

// Footer contact form handler - CORREGIDO
export async function handleFooterContactForm(event) {
  event.preventDefault();
  console.log("📧 Footer contact form submitted!");

  const form = event.target;
  const submitBtn = form.querySelector("#footer-submit-btn");
  const btnText = form.querySelector("#footer-btn-text");
  const btnLoading = form.querySelector("#footer-btn-loading");
  const messageContainer = form.querySelector("#footer-contact-message");

  console.log("🔍 Footer form elements:", {
    form: !!form,
    submitBtn: !!submitBtn,
    btnText: !!btnText,
    btnLoading: !!btnLoading,
    messageContainer: !!messageContainer,
  });

  if (!messageContainer) {
    console.error("❌ Footer message container not found!");
    return;
  }

  const formData = new FormData(form);

  // Show loading state
  submitBtn.disabled = true;
  if (btnText && btnLoading) {
    btnText.style.display = "none";
    btnLoading.style.display = "inline-flex";
  }

  // Hide previous messages
  messageContainer.style.display = "none";
  messageContainer.className = "hidden p-2 mb-3 rounded text-sm";

  const contactData = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
    subject: "footer-quick-message",
  };

  console.log("📧 Submitting footer contact:", contactData);

  try {
    const response = await apiClient.submitFooterContact(contactData);
    console.log("✅ Footer contact form submitted successfully:", response);

    // Show success message ONLY in footer container
    if (messageContainer) {
      messageContainer.style.display = "block";
      messageContainer.className =
        "p-3 mb-3 rounded-lg text-sm bg-green-50 border border-green-200 text-green-800";
      messageContainer.innerHTML = `
        <div class="flex items-center">
          <svg class="w-4 h-4 mr-2 text-green-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
          </svg>
          <div>
            <p class="font-medium">¡Mensaje enviado!</p>
            <p class="text-xs mt-1">Te responderemos pronto en ${contactData.email}</p>
          </div>
        </div>
      `;

      // Scroll ONLY to the footer form, not the entire page
      messageContainer.scrollIntoView({
        behavior: "smooth",
        block: "nearest", // This keeps it in the footer area
      });
    }

    // Reset form
    form.reset();

    // Auto-hide message after 6 seconds
    setTimeout(() => {
      if (messageContainer) {
        messageContainer.style.opacity = "0";
        setTimeout(() => {
          messageContainer.style.display = "none";
          messageContainer.className = "hidden p-2 mb-3 rounded text-sm";
        }, 300);
      }
    }, 6000);
  } catch (error) {
    console.error("❌ Footer contact form submission failed:", error);

    // Show error message ONLY in footer container
    if (messageContainer) {
      messageContainer.style.display = "block";
      messageContainer.className =
        "p-3 mb-3 rounded-lg text-sm bg-red-50 border border-red-200 text-red-800";
      messageContainer.innerHTML = `
        <div class="flex items-center">
          <svg class="w-4 h-4 mr-2 text-red-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
          </svg>
          <div>
            <p class="font-medium">Error al enviar</p>
            <p class="text-xs mt-1">Inténtalo nuevamente o llámanos al +51-982-373-883</p>
          </div>
        </div>
      `;
    }
  } finally {
    // ALWAYS reset button state
    console.log("🔄 Resetting footer button state...");

    submitBtn.disabled = false;

    if (btnText && btnLoading) {
      btnText.style.display = "inline-flex";
      btnLoading.style.display = "none";
    }

    console.log("✅ Footer button state reset completed");
  }
}

// Helper function to get subject text
function getSubjectText(subject) {
  const subjects = {
    booking: "Consulta de Reserva",
    information: "Información General",
    custom: "Aventura Personalizada",
    partnership: "Oportunidad de Asociación",
    other: "Otro",
    "footer-contact": "Mensaje Rápido",
  };
  return subjects[subject] || "Consulta General";
}

// Initialize form handlers when DOM is ready - MEJORADA
document.addEventListener("DOMContentLoaded", () => {
  console.log("🔄 Initializing form handlers...");

  // Esperar un poco para asegurar que el DOM esté completamente cargado
  setTimeout(() => {
    // Contact forms - both detailed and simple
    const contactSelectors = [
      "#contactForm", // contact-us.html
      ".contact-form",
      'form[action*="contact"]',
      'form[action="/contact"]',
    ];

    let contactFormsFound = 0;
    contactSelectors.forEach((selector) => {
      const forms = document.querySelectorAll(selector);
      console.log(`🔍 Found ${forms.length} forms for selector: ${selector}`);

      forms.forEach((form) => {
        if (!form.hasAttribute("data-handler-attached")) {
          form.addEventListener("submit", handleContactForm);
          form.setAttribute("data-handler-attached", "true");
          contactFormsFound++;
          console.log(`✅ Contact form handler attached to: ${selector}`);
        }
      });
    });

    console.log(`📊 Total contact forms found: ${contactFormsFound}`);

    if (contactFormsFound === 0) {
      console.warn("⚠️ No contact forms found! Available forms in page:");
      document.querySelectorAll("form").forEach((form, index) => {
        console.log(`  Form ${index + 1}:`, {
          id: form.id,
          action: form.action,
          classes: form.className,
        });
      });
    }

    // Footer contact forms (NUEVO)
    const footerContactSelectors = [
      "#footer-contact-form",
      'form[action="/footer-contact"]',
      'form[action*="footer-contact"]',
    ];

    let footerFormsFound = 0;
    footerContactSelectors.forEach((selector) => {
      const forms = document.querySelectorAll(selector);
      forms.forEach((form) => {
        if (!form.hasAttribute("data-handler-attached")) {
          form.addEventListener("submit", handleFooterContactForm);
          form.setAttribute("data-handler-attached", "true");
          footerFormsFound++;
          console.log(
            `✅ Footer contact form handler attached to: ${selector}`
          );
        }
      });
    });

    // Booking forms
    const bookingSelectors = [
      "#booking-form",
      ".booking-form",
      'form[action*="book"]',
      'form[action="/book"]',
    ];

    let bookingFormsFound = 0;
    bookingSelectors.forEach((selector) => {
      const forms = document.querySelectorAll(selector);
      forms.forEach((form) => {
        if (!form.hasAttribute("data-handler-attached")) {
          form.addEventListener("submit", handleBookingForm);
          form.setAttribute("data-handler-attached", "true");
          bookingFormsFound++;
          console.log(`✅ Booking form handler attached to: ${selector}`);
        }
      });
    });

    console.log(
      `📊 Forms found - Contact: ${contactFormsFound}, Footer: ${footerFormsFound}, Booking: ${bookingFormsFound}`
    );
  }, 100);
});

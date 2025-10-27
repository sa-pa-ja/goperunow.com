// js/contact-form.js
export function setupContactForm() {
  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("contactForm");
    const messageBox = document.getElementById("contact-form-message");
    const submitBtn = document.getElementById("contact-submit-btn");
    const btnText = document.getElementById("contact-btn-text");
    const btnLoading = document.getElementById("contact-btn-loading");

    if (!form) {
      console.log("❌ Formulario de contacto no encontrado");
      return;
    }

    console.log("✅ Formulario de contacto encontrado, inicializando...");

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      
      // Mostrar estado de carga
      if (submitBtn && btnText && btnLoading) {
        submitBtn.disabled = true;
        btnText.style.display = "none";
        btnLoading.style.display = "inline";
      }

      // Mostrar y resetear mensaje
      if (messageBox) {
        messageBox.style.display = "block";
        messageBox.classList.remove("invisible");
        messageBox.textContent = "";
        messageBox.className = "invisible p-4 rounded-lg text-center font-semibold transition-all duration-300";
      }

      try {
        const formData = new FormData(form);
        
        console.log("📤 Enviando formulario de contacto al backend...");
        
        const response = await fetch("/contact", {
          method: "POST",
          body: formData,
        });
        
        const result = await response.json();
        
        console.log("📥 Respuesta del backend:", result);
        
        if (messageBox) {
          messageBox.classList.remove("invisible");
          messageBox.style.display = "block";
          
          if (result.success) {
            messageBox.classList.add("bg-green-100", "text-green-800");
            messageBox.textContent = result.message;
            form.reset();
          } else {
            messageBox.classList.add("bg-red-100", "text-red-800");
            messageBox.textContent = result.message || "Error al enviar el mensaje.";
          }
        }
        
      } catch (error) {
        console.error("❌ Error de red:", error);
        
        if (messageBox) {
          messageBox.classList.remove("invisible");
          messageBox.style.display = "block";
          messageBox.classList.add("bg-red-100", "text-red-800");
          messageBox.textContent = "Error de conexión. Por favor intenta nuevamente.";
        }
      } finally {
        // Restaurar botón
        if (submitBtn && btnText && btnLoading) {
          submitBtn.disabled = false;
          btnText.style.display = "inline";
          btnLoading.style.display = "none";
        }
      }
    });

    console.log("✅ Event listener del formulario de contacto configurado");
  });
}
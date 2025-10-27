export function setupBookingForm() {
  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("booking-form");
    const messageBox = document.getElementById("form-message");
    const submitBtn = document.getElementById("submit-btn");
    const btnText = document.getElementById("btn-text");
    const btnLoading = document.getElementById("btn-loading");

    if (!form) {
      console.log("❌ Formulario de booking no encontrado");
      return;
    }

    console.log("✅ Formulario de booking encontrado, inicializando...");

    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      
      // Mostrar estado de carga
      if (submitBtn && btnText && btnLoading) {
        submitBtn.disabled = true;
        btnText.style.display = "none";
        btnLoading.style.display = "inline";
      }

      // Ocultar mensajes anteriores
      if (messageBox) {
        messageBox.style.display = "none";
        messageBox.textContent = "";
      }

      try {
        const formData = new FormData(form);
        
        console.log("📤 Enviando formulario al backend...");
        
        const response = await fetch("/book", {
          method: "POST",
          body: formData,
        });
        
        const result = await response.json();
        
        console.log("📥 Respuesta del backend:", result);
        
        if (messageBox) {
          messageBox.style.display = "block";
          if (result.success) {
            messageBox.className = "p-4 mb-4 rounded-lg bg-green-100 text-green-800";
            messageBox.textContent = result.message;
            form.reset();
          } else {
            messageBox.className = "p-4 mb-4 rounded-lg bg-red-100 text-red-800";
            messageBox.textContent = result.message || "Error al enviar el formulario.";
          }
        }
        
      } catch (error) {
        console.error("❌ Error de red:", error);
        
        if (messageBox) {
          messageBox.style.display = "block";
          messageBox.className = "p-4 mb-4 rounded-lg bg-red-100 text-red-800";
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

    console.log("✅ Event listener del formulario configurado");
  });
}
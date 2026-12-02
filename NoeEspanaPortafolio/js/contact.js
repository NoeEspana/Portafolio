
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");

  if (!form || !status) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const formData = new FormData(form);

    if (!formData.get("h-captcha-response")) {
      status.textContent = "Completa la verificación antispam.";
      return;
    }

    const button = form.querySelector('[type="submit"]');
    const originalText = button.textContent;

    button.disabled = true;
    button.textContent = "Enviando...";
    status.textContent = "";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(Object.fromEntries(formData.entries()))
      });

      const result = await response.json();

      if (response.status === 429) {
        status.textContent =
          "Demasiados envíos desde esta red. Espera un momento antes de intentarlo nuevamente.";
      } else if (response.ok && result.success) {
        status.textContent =
          "¡Mensaje enviado correctamente! Gracias por contactarme.";
        form.reset();
      } else {
        status.textContent =
          result.message || "No se pudo enviar el mensaje. Inténtalo nuevamente.";

        console.error("Error Web3Forms:", result);
      }

    } catch (error) {
      console.error("Error de conexión:", error);

      status.textContent =
        "No se pudo conectar con el servicio. Revisa tu conexión e inténtalo más tarde.";

    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
  });
});

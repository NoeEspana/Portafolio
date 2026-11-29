document.addEventListener("DOMContentLoaded", () => {
  document.querySelector("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = new FormData(e.currentTarget).get("name");
    document.querySelector("#feedback").textContent =
      `Gracias, ${name}. Este formulario es de demostración y aún no envía mensajes.`;
    e.currentTarget.reset();
  });
});

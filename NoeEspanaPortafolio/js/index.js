
document.addEventListener("DOMContentLoaded", async () => {
  const root = document.querySelector("#project-grid");

  try {
    const data = await PortfolioData.getProjects();

    root.innerHTML = data
      .map(
        (p) => `
          <article class="project-card">
            <a href="project.html?id=${encodeURIComponent(p.id)}">
              <img
                src="${p.cover}"
                alt="${p.alt}"
                loading="lazy"
              >
              <div class="project-meta">
                <h3>${p.title}</h3>
              </div>
            </a>
          </article>
        `,
      )
      .join("");
  } catch (e) {
    root.textContent =
      "No se pudieron leer los JSON. Ejecuta el sitio con Live Server.";
  }
});

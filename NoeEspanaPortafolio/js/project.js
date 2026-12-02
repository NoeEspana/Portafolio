
document.addEventListener("DOMContentLoaded", async () => {
  const root = document.querySelector("#project-detail");

  try {
    const list = await PortfolioData.getProjects();
    const id = new URLSearchParams(location.search).get("id");
    const i = Math.max(0, list.findIndex((p) => p.id === id));

    const p = list[i];
    const next = list[(i + 1) % list.length];
    const prev = list[(i - 1 + list.length) % list.length];

    document.title = p.title + " — Portfolio";

    root.innerHTML = `
      <h1>${p.title}</h1>

      <div class="gallery">
        ${p.gallery.map((g) => `
          <figure>
            <img src="${g.src}" alt="${g.alt}">
            ${g.caption ? `<figcaption>${g.caption}</figcaption>` : ""}
          </figure>
        `).join("")}
      </div>

      ${p.description ? `<p class="notes">${p.description}</p>` : ""}

      <nav class="pagination">
        <a href="project.html?id=${prev.id}">← ${prev.title}</a>
        <a href="project.html?id=${next.id}">${next.title} →</a>
      </nav>
    `;
  } catch (e) {
    root.textContent = "No se pudo cargar el proyecto. Usa Live Server.";
  }
});

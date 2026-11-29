document.addEventListener("DOMContentLoaded", async () => {
  const root = document.querySelector("#project-detail");
  try {
    const list = await PortfolioData.getProjects(),
      id = new URLSearchParams(location.search).get("id"),
      i = Math.max(
        0,
        list.findIndex((p) => p.id === id),
      ),
      p = list[i],
      next = list[(i + 1) % list.length],
      prev = list[(i - 1 + list.length) % list.length];
    document.title = p.title + " — Portfolio";
    root.innerHTML = `<a class="back" href="index.html#work">← VOLVER A PROYECTOS</a><p class="eyebrow">${p.category} / ${p.year}</p><h1>${p.title}</h1><p class="sub">${p.summary}</p><div class="gallery">${p.gallery.map((g, j) => `<figure><img src="${g.src}" alt="${g.alt}"><figcaption>${g.caption}</figcaption></figure>`).join("")}</div><p class="notes">${p.description}</p><nav class="pagination"><a href="project.html?id=${prev.id}">← ${prev.title}</a><a href="project.html?id=${next.id}">${next.title} →</a></nav>`;
  } catch (e) {
    root.textContent = "No se pudo cargar el proyecto. Usa Live Server.";
  }
});

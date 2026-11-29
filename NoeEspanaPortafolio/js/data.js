// Capa de datos: JSON local hoy; reemplazable por endpoints de API.
(() => {
  async function getJSON(path) {
    const r = await fetch(path);
    if (!r.ok) throw Error("No se pudo cargar " + path);
    return r.json();
  }
  window.PortfolioData = {
    getProjects: () => getJSON("data/projects.json"),
    getProfile: () => getJSON("data/profile.json"),
  };
})();

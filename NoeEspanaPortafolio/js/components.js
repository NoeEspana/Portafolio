(() => {
  const header = document.querySelector("#site-header");
  const footer = document.querySelector("#site-footer");

  if (header) {
    header.innerHTML = `
            <header class="site-header">
                <a class="brand" href="index.html">
                    <b>NE</b> NOÉ ESPAÑA / ARTISTA 3D
                </a>

                <button class="menu" aria-expanded="false">
                    MENU
                </button>

                <nav class="nav">
                    <a href="index.html#work">Proyectos</a>
                    <a href="about.html">About me</a>
                    <a href="contact.html">Contact ↗</a>
                </nav>
            </header>
        `;

    const button = header.querySelector(".menu");
    const nav = header.querySelector(".nav");

    button.onclick = () => {
      nav.classList.toggle("open");
      button.setAttribute("aria-expanded", nav.classList.contains("open"));
    };
  }

  if (footer) {
    footer.innerHTML = `
            <footer class="site-footer">
                <span class="footer-name">NOÉ ESPAÑA / ARTISTA 3D</span>
            </footer>
        `;
  }
})();

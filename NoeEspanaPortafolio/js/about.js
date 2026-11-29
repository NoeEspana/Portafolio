document.addEventListener("DOMContentLoaded", async () => {
  try {
    const p = await PortfolioData.getProfile();
    document.querySelector("#artist-name").textContent = p.name;
    document.querySelector("#artist-bio").textContent = p.bio;
    document.querySelector("#skill-list").innerHTML = p.skills
      .map((s) => `<span>${s}</span>`)
      .join("");
  } catch (e) {
    console.error(e);
  }
});

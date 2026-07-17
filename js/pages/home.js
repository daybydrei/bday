// ============================================================
// HOME PAGE — landing hero, 2x2 tile menu, and "about us" section
// ============================================================
function renderHomePage(container) {
  const c = HOME_CONTENT;

  container.innerHTML = `
    <section class="hero">
      <div class="hero-lily">${MOTIFS.spiderLily({ stroke: "#c9a15a", width: 320 })}</div>
      <p class="hero-brand">${c.brand}</p>
      <h1 class="hero-title">
        <span>${c.heroLine1}</span>
        <span>${c.heroLine2}</span>
        <span class="hero-suffix">${c.heroSuffix}</span>
      </h1>
      <p class="hero-subline">${c.subline}</p>
      <div class="scroll-hint">
        <span>${c.scrollHint}</span>
        <div class="scroll-hint-line"></div>
      </div>
    </section>

    <section class="tile-grid">
      ${c.tiles.map((t) => `
        <div class="tile tile-${t.id}" data-nav="${t.id}">
          <div class="tile-icon">${MOTIFS[t.icon] || ""}</div>
          <h2 class="tile-label">${t.label}</h2>
          <button class="tile-btn" data-nav="${t.id}">${t.cta}</button>
        </div>
      `).join("")}
    </section>

    <section class="about-section">
      ${c.aboutBlocks.map((b, i) => `
        <div class="about-block reveal ${i % 2 === 1 ? "about-block-alt" : ""}">
          <div class="about-photo">
            ${b.photoSrc
              ? `<img src="${b.photoSrc}" alt="${b.photoAlt}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'about-photo-placeholder',textContent:'${b.photoAlt.replace(/'/g, "\\'")}'}))" />`
              : `<div class="about-photo-placeholder">${b.photoAlt}</div>`
            }
          </div>
          <div class="about-copy">
            <h3 class="about-heading">${b.heading}</h3>
            <p class="about-body">${b.body}</p>
          </div>
        </div>
      `).join("")}
    </section>
  `;

  container.querySelectorAll("[data-nav]").forEach((el) => {
    el.addEventListener("click", () => navigateTo(el.getAttribute("data-nav")));
  });

  // Smooth scroll-triggered reveal for the about blocks.
  const revealEls = container.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
}

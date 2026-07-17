// ============================================================
// CAKE PAGE
// ============================================================
function renderCakePage(container) {
  const c = CAKE_CONTENT;

  container.innerHTML = `
    <button class="back-btn" data-nav="home">Home</button>
    <section class="cake-scene">
      <p class="section-eyebrow">${c.eyebrow}</p>
      <div class="cake-wrap" id="cakeWrap">
        ${cakeSVG()}
      </div>
      <p class="cake-tap-hint" id="cakeTapHint">${c.tapHint}</p>
      <h1 class="cake-title">${c.title}</h1>
      <p class="cake-message">${c.message}</p>
    </section>
  `;

  container.querySelector("[data-nav]").addEventListener("click", () => navigateTo("home"));

  const wrap = container.querySelector("#cakeWrap");
  const hint = container.querySelector("#cakeTapHint");
  wrap.addEventListener("click", () => {
    const flame = wrap.querySelector(".flame");
    if (flame && !flame.classList.contains("is-out")) {
      flame.classList.add("is-out");
      hint.textContent = "🎉 wish made";
    }
  });
}

function cakeSVG() {
  return `
  <svg viewBox="0 0 200 200" width="220" class="cake-svg" xmlns="http://www.w3.org/2000/svg">
    <g class="flame">
      <path d="M100 34c-4 6-7 11-7 16a7 7 0 0 0 14 0c0-5-3-10-7-16z" fill="#e8a13b"/>
    </g>
    <rect x="97" y="50" width="6" height="14" rx="2" fill="#5c4632"/>
    <g>
      <rect x="55" y="66" width="90" height="34" rx="6" fill="#e9d9c4"/>
      <rect x="55" y="66" width="90" height="10" rx="5" fill="#f6ece0"/>
      <path d="M55 100 q6 -6 12 0 t12 0 t12 0 t12 0 t12 0 t12 0 v6 h-72z" fill="#c8a273"/>
      <rect x="48" y="96" width="104" height="40" rx="8" fill="#8a6142"/>
      <rect x="48" y="96" width="104" height="10" rx="5" fill="#a97c53"/>
      <path d="M48 136 q8 -7 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 v6 h-96z" fill="#6b4a30"/>
      <rect x="40" y="132" width="120" height="44" rx="10" fill="#4a3222"/>
      <rect x="40" y="132" width="120" height="10" rx="5" fill="#6b4a30"/>
      <g fill="#e9d9c4">
        <circle cx="70" cy="152" r="3"/>
        <circle cx="100" cy="156" r="3"/>
        <circle cx="130" cy="152" r="3"/>
      </g>
    </g>
    <ellipse cx="100" cy="180" rx="72" ry="8" fill="#2b2320" opacity="0.08"/>
  </svg>`;
}

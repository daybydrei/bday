// ============================================================
// COUPON PAGE
// ============================================================
const COUPON_PALETTES = [
  { bg: "#d9536b", stub: "#1f2a3d" },
  { bg: "#1f2a3d", stub: "#2f8f83" },
  { bg: "#e0a83a", stub: "#e6e1d6" },
  { bg: "#d9536b", stub: "#1f2a3d" },
  { bg: "#1f2a3d", stub: "#2f8f83" },
  { bg: "#e0a83a", stub: "#e6e1d6" },
];

function renderCouponPage(container) {
  const c = COUPON_CONTENT;

  container.innerHTML = `
    <button class="back-btn" data-nav="home">Home</button>

    <section class="coupon-gate" id="couponGate">
      <div class="ink-divider"></div>
      <h1 class="coupon-hero">${c.heroTitle}</h1>
      <h2 class="coupon-terms-heading">${c.terms.heading}</h2>
      <p class="coupon-terms-body">${c.terms.body}</p>
      <div class="coupon-gate-actions">
        <button class="btn-primary" id="acceptTerms">${c.terms.acceptLabel}</button>
        <button class="btn-ghost" id="declineTerms">${c.terms.declineLabel}</button>
      </div>
      <p class="coupon-decline-msg" id="declineMsg" hidden>${c.terms.declineMessage}</p>
    </section>

    <section class="coupon-grid" id="couponGrid" hidden>
      ${c.coupons.map((coupon, i) => {
        const p = COUPON_PALETTES[i % COUPON_PALETTES.length];
        return `
        <article class="coupon-card" style="background:${p.bg}">
          <div class="coupon-card-main">
            <div class="coupon-kicker-row">
              <span class="coupon-icon">${MOTIFS.heart}</span>
              <p class="coupon-kicker">Love Coupon</p>
            </div>
            <p class="coupon-valid-for">This coupon is valid for:</p>
            <h3 class="coupon-title">${coupon.title}</h3>
            <p class="coupon-valid-until">Valid until <strong>${c.validUntil}</strong></p>
          </div>
          <div class="coupon-stub" style="background:${p.stub}">
            <span>Love Coupon</span>
            <strong>${coupon.code}</strong>
          </div>
          <span class="coupon-notch coupon-notch-top"></span>
          <span class="coupon-notch coupon-notch-bottom"></span>
        </article>`;
      }).join("")}
      <p class="coupon-footnote">${c.footnote}</p>
    </section>
  `;

  container.querySelector("[data-nav]").addEventListener("click", () => navigateTo("home"));

  const gate = container.querySelector("#couponGate");
  const grid = container.querySelector("#couponGrid");
  const declineMsg = container.querySelector("#declineMsg");

  container.querySelector("#acceptTerms").addEventListener("click", () => {
    gate.hidden = true;
    grid.hidden = false;
  });

  container.querySelector("#declineTerms").addEventListener("click", () => {
    declineMsg.hidden = false;
  });
}
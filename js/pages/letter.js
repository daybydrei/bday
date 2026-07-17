// ============================================================
// LETTER PAGE
// ============================================================
function renderLetterPage(container) {
  const c = LETTER_CONTENT;

  container.innerHTML = `
    <button class="back-btn" data-nav="home">Home</button>
    <section class="letter-scene">
      <div class="letter-paper">
        <p class="letter-dateline">${c.dateline}</p>
        <p class="letter-to">Dear ${c.toName},</p>
        ${c.paragraphs.map((p) => `<p class="letter-p">${p}</p>`).join("")}
        <p class="letter-signoff">${c.signOff},<br/><span>${c.fromName}</span></p>
      </div>
    </section>
  `;

  container.querySelector("[data-nav]").addEventListener("click", () => navigateTo("home"));
}

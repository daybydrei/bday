// ============================================================
// APP ROUTER
// Hash-based navigation so pages swap in place at full viewport
// height, with no page reload and no new tab/window.
// ============================================================
const PAGES = {
  home: renderHomePage,
  letter: renderLetterPage,
  coupon: renderCouponPage,
  cake: renderCakePage,
  crossword: renderCrosswordPage,
};

function navigateTo(pageId) {
  if (!PAGES[pageId]) pageId = "home";
  window.location.hash = pageId;
}

function showPage(pageId) {
  if (!PAGES[pageId]) pageId = "home";

  document.querySelectorAll(".page").forEach((el) => el.classList.remove("is-active"));

  let pageEl = document.getElementById(`page-${pageId}`);
  if (!pageEl) {
    pageEl = document.createElement("div");
    pageEl.id = `page-${pageId}`;
    pageEl.className = "page";
    document.getElementById("app").appendChild(pageEl);
  }

  // Re-render fresh each visit so page state (inputs, etc.) resets.
  PAGES[pageId](pageEl);
  pageEl.classList.add("is-active");
  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
}

function handleHashChange() {
  const pageId = window.location.hash.replace("#", "") || "home";
  showPage(pageId);
}

window.addEventListener("hashchange", handleHashChange);
window.addEventListener("DOMContentLoaded", handleHashChange);

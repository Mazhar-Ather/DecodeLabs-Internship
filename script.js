/**
 * App state is intentionally small and explicit.
 * - activeFilter controls visible project cards.
 * - contrastMode improves readability on demand.
 */
const appState = {
  activeFilter: "all",
  contrastMode: false
};

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const themeToggleButton = document.getElementById("themeToggle");

function setActiveFilter(nextFilter) {
  appState.activeFilter = nextFilter;

  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === nextFilter;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  projectCards.forEach((card) => {
    const categories = card.dataset.category || "";
    const showCard = nextFilter === "all" || categories.includes(nextFilter);
    card.classList.toggle("is-hidden", !showCard);
  });
}

function toggleContrastMode() {
  appState.contrastMode = !appState.contrastMode;
  document.body.classList.toggle("contrast-mode", appState.contrastMode);
  themeToggleButton.setAttribute("aria-pressed", String(appState.contrastMode));
  themeToggleButton.textContent = appState.contrastMode
    ? "Disable high contrast"
    : "Enable high contrast";
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setActiveFilter(button.dataset.filter || "all");
  });
});

themeToggleButton.addEventListener("click", toggleContrastMode);

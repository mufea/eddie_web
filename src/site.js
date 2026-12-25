const page = document.body.dataset.page;

document.querySelectorAll(".nav-links a").forEach((link) => {
  if (link.dataset.page === page) {
    link.setAttribute("aria-current", "page");
  }
});

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
}

const filterButtons = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll("[data-category]");
const search = document.querySelector("[data-search]");

function applyFilters() {
  const active = document.querySelector("[data-filter][aria-pressed='true']")?.dataset.filter || "all";
  const query = (search?.value || "").trim().toLowerCase();
  cards.forEach((card) => {
    const categoryOk = active === "all" || card.dataset.category === active;
    const textOk = !query || card.textContent.toLowerCase().includes(query);
    card.hidden = !(categoryOk && textOk);
  });
}

const emptyState = document.querySelector("[data-empty]");

function applyFiltersAndEmpty() {
  applyFilters();
  if (!emptyState) return;
  const visible = [...cards].some((card) => !card.hidden);
  emptyState.classList.toggle("show", !visible);
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.setAttribute("aria-pressed", "false"));
    button.setAttribute("aria-pressed", "true");
    applyFiltersAndEmpty();
  });
});

search?.addEventListener("input", applyFiltersAndEmpty);

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuBtn?.setAttribute("aria-expanded", "false");
  });
});

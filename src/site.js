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

const lightbox = document.querySelector(".lightbox");
const lightboxImage = lightbox?.querySelector("img");
document.querySelectorAll("[data-shot]").forEach((shot) => {
  shot.addEventListener("click", () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = shot.dataset.shot;
    lightboxImage.alt = shot.dataset.alt || "";
    lightbox.classList.add("open");
  });
});

lightbox?.querySelector("button")?.addEventListener("click", () => {
  lightbox.classList.remove("open");
});

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) lightbox.classList.remove("open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") lightbox?.classList.remove("open");
});

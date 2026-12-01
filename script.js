const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#primary-nav");
const chips = document.querySelectorAll(".chip");
const cards = document.querySelectorAll(".card-wrap");
const resultCount = document.querySelector("#result-count");
const emptyMessage = document.querySelector("#empty-message");
const cartCount = document.querySelector("#cart-count");
const cartStatus = document.querySelector("#cart-status");
let items = 0;

// Mobile navigation toggle
navToggle.addEventListener("click", () => {
  const open = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!open));
  siteNav.classList.toggle("is-open", !open);
});

// Close the mobile menu after choosing a link
siteNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
  }
});

// Close the menu with Escape and return focus to the toggle
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
    navToggle.setAttribute("aria-expanded", "false");
    siteNav.classList.remove("is-open");
    navToggle.focus();
  }
});

// Category filter
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const selected = chip.dataset.filter;
    let visible = 0;

    chips.forEach((other) => other.setAttribute("aria-pressed", String(other === chip)));

    cards.forEach((card) => {
      const show = selected === "all" || card.dataset.category === selected;
      card.hidden = !show;
      if (show) visible += 1;
    });

    resultCount.textContent = visible === 1 ? "1 restaurant" : `${visible} restaurants`;
    emptyMessage.hidden = visible !== 0;
  });
});

// Add to cart (demo only)
document.querySelectorAll("[data-add]").forEach((button) => {
  button.addEventListener("click", () => {
    items += 1;
    cartCount.textContent = items;
    cartStatus.textContent = `${button.dataset.add} added. Cart has ${items} ${items === 1 ? "item" : "items"}.`;
  });
});

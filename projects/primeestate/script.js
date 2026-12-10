const propertyCards = Array.from(document.querySelectorAll(".property-card"));
const filterButtons = Array.from(document.querySelectorAll(".filter-pill"));
const locationFilter = document.getElementById("locationFilter");
const typeFilter = document.getElementById("typeFilter");
const budgetFilter = document.getElementById("budgetFilter");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

function applyFilters() {
  const location = locationFilter.value;
  const selectedType = typeFilter.value;
  const maxBudget = Number(budgetFilter.value || 0);
  let visible = 0;

  propertyCards.forEach((card) => {
    const matchesLocation = !location || card.dataset.location === location;
    const matchesType = !selectedType || card.dataset.type === selectedType;
    const matchesBudget = !maxBudget || Number(card.dataset.price) <= maxBudget;
    const show = matchesLocation && matchesType && matchesBudget;
    card.hidden = !show;
    if (show) visible += 1;
  });

  resultCount.textContent = visible + (visible === 1 ? " sample property" : " sample properties");
  emptyState.hidden = visible !== 0;
}

document.getElementById("searchButton").addEventListener("click", applyFilters);
[locationFilter, typeFilter, budgetFilter].forEach((field) => {
  field.addEventListener("change", applyFilters);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    typeFilter.value = button.dataset.filter === "All" ? "" : button.dataset.filter;
    applyFilters();
  });
});

const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
menuToggle.addEventListener("click", () => {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".details-button").forEach((button) => {
  button.addEventListener("click", () => {
    const property = button.dataset.property;
    window.location.hash = "contact";
    const message = document.querySelector('textarea[name="message"]');
    message.value = "I would like more information about the sample property: " + property + ".";
    message.focus();
  });
});

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  document.getElementById("formNote").textContent =
    "Thank you! This is a portfolio demonstration, so your information was not sent or stored.";
  form.reset();
});

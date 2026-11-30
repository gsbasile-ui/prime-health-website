(() => {
  const filters = document.querySelector(".plan-filters");
  if (!filters) return;

  const options = [...filters.querySelectorAll("[data-food-filter]")];
  const products = document.querySelectorAll("[data-food-category]");
  function filterBy(selected) {
    const category = selected.dataset.foodFilter;
    options.forEach((option) => option.setAttribute("aria-pressed", String(option === selected)));
    products.forEach((product) => {
      product.hidden = category !== "all" && product.dataset.foodCategory !== category;
    });
  }

  filterBy(filters.querySelector('[aria-pressed="true"]'));
  filters.hidden = false;
  filters.addEventListener("click", (event) => {
    const selected = event.target.closest("[data-food-filter]");
    if (selected) filterBy(selected);
  });
})();

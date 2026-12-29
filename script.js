const toggles = document.querySelectorAll(".toggle button");

function setPeriod(period) {
  document.querySelectorAll(".price").forEach(price => {
    price.textContent = price.dataset[period];
  });
  document.querySelectorAll(".unit").forEach(unit => {
    unit.textContent = period === "monthly" ? "per month" : "per year";
  });
  toggles.forEach(button => {
    button.setAttribute("aria-pressed", button.id === period);
  });
}

toggles.forEach(button => {
  button.addEventListener("click", () => setPeriod(button.id));
});

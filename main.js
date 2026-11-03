const productList = document.querySelector(".list-products");
const totalPrice = document.querySelector(".total");

function updateTotal() {
  const total = [...productList.querySelectorAll(".card")].reduce((sum, card) => {
    const unitPrice = Number(card.querySelector(".unit-price").textContent.replace(/[^\d.]/g, ""));
    const quantity = Number(card.querySelector(".quantity").textContent);

    return sum + unitPrice * quantity;
  }, 0);

  totalPrice.textContent = `${total} $`;
}

productList.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");

  if (!button || !productList.contains(button)) {
    return;
  }

  const card = button.closest(".card");

  switch (button.dataset.action) {
    case "increase": {
      const quantity = card.querySelector(".quantity");
      quantity.textContent = Number(quantity.textContent) + 1;
      updateTotal();
      break;
    }
    case "decrease": {
      const quantity = card.querySelector(".quantity");
      quantity.textContent = Math.max(0, Number(quantity.textContent) - 1);
      updateTotal();
      break;
    }
    case "remove":
      card.parentElement.remove();
      updateTotal();
      break;
    case "like": {
      const isLiked = button.getAttribute("aria-pressed") !== "true";
      button.setAttribute("aria-pressed", String(isLiked));
      button.setAttribute("aria-label", `${isLiked ? "Ne plus aimer" : "Aimer"} ${card.querySelector(".card-title").textContent}`);
      break;
    }
  }
});

updateTotal();
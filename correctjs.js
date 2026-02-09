// cart.js

// Initial cart state (matches your HTML)
const cart = [
  { id: "p1", name: "Bamboo Toothbrush", price: 149, qty: 1 },
  { id: "p2", name: "Jute Shopping Bag", price: 249, qty: 2 }
];

const SHIPPING_CHARGE = 40;
const ECO_DISCOUNT = 30;

// Find cart item by id
function getCartItem(id) {
  return cart.find(item => item.id === id);
}

// Recalculate and update all totals in DOM
function updateTotals() {
  let itemsTotal = 0;

  // Update each row total
  document.querySelectorAll(".cart-item").forEach(row => {
    const id = row.getAttribute("data-id");
    const item = getCartItem(id);
    if (!item) return;

    const rowTotalEl = row.querySelector(".cart-total");
    const qtyInput = row.querySelector(".qty-input");

    // Sync input value and calculate row total
    qtyInput.value = item.qty;
    const rowTotal = item.price * item.qty;
    rowTotalEl.textContent = "₹" + rowTotal;

    itemsTotal += rowTotal;
  });

  // Summary totals
  const itemsTotalEl = document.getElementById("items-total");
  const shippingEl = document.getElementById("shipping-amount");
  const discountEl = document.getElementById("discount-amount");
  const grandTotalEl = document.getElementById("grand-total");

  itemsTotalEl.textContent = "₹" + itemsTotal;
  shippingEl.textContent = "₹" + (itemsTotal > 0 ? SHIPPING_CHARGE : 0);
  const discountToApply = itemsTotal > 0 ? ECO_DISCOUNT : 0;
  discountEl.textContent = "-₹" + discountToApply;

  const grandTotal = itemsTotal + (itemsTotal > 0 ? SHIPPING_CHARGE : 0) - discountToApply;
  grandTotalEl.textContent = "₹" + grandTotal;
}

// Remove an item completely from DOM and state
function removeItem(id) {
  const index = cart.findIndex(item => item.id === id);
  if (index !== -1) {
    cart.splice(index, 1);
  }

  const row = document.querySelector(`.cart-item[data-id="${id}"]`);
  if (row) {
    row.remove();
  }

  updateTotals();
}

// Handle clicks on +, −, and Remove using event delegation
function setupCartEvents() {
  const cartContainer = document.getElementById("cart-items");
  if (!cartContainer) return;

  cartContainer.addEventListener("click", (e) => {
    const target = e.target;

    // Find the cart item row
    const row = target.closest(".cart-item");
    if (!row) return;

    const id = row.getAttribute("data-id");
    const item = getCartItem(id);
    if (!item) return;

    const action = target.getAttribute("data-action");

    if (action === "increase") {
      item.qty += 1;
      updateTotals();
    } else if (action === "decrease") {
      if (item.qty > 1) {
        item.qty -= 1;
        updateTotals();
      } else {
        // If qty would go below 1, remove item
        removeItem(id);
      }
    } else if (action === "delete") {
      removeItem(id);
    }
  });

  // Also handle direct typing in the quantity input
  cartContainer.addEventListener("input", (e) => {
    if (!e.target.classList.contains("qty-input")) return;

    const row = e.target.closest(".cart-item");
    const id = row.getAttribute("data-id");
    const item = getCartItem(id);
    if (!item) return;

    let value = parseInt(e.target.value, 10);
    if (isNaN(value) || value <= 0) {
      value = 1;
    }
    item.qty = value;
    updateTotals();
  });
}

// Initialize when page loads
document.addEventListener("DOMContentLoaded", () => {
  setupCartEvents();
  updateTotals();
});

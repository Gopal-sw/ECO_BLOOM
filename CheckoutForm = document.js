const checkoutForm = document.getElementById("checkoutForm");
const checkoutSection = document.getElementById("checkoutSection");
const confirmationSection = document.getElementById("confirmationSection");
const confirmName = document.getElementById("confirmName");
const confirmEmail = document.getElementById("confirmEmail");
const backToShopBtn = document.getElementById("backToShopBtn");
const viewOrderBtn = document.getElementById("viewOrderBtn");

// Basic Bootstrap-style validation + confirmation
checkoutForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (!checkoutForm.checkValidity()) {
    event.stopPropagation();
    checkoutForm.classList.add("was-validated");
    return;
  }

  const cardNumber = document.getElementById("cardNumber").value.trim();
  if (cardNumber.length !== 16 || isNaN(cardNumber)) {
    alert("Please enter a valid 16-digit card number.");
    return;
  }

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();

  confirmName.textContent = "Order for: " + name;
  confirmEmail.textContent = "Confirmation sent to: " + email;

  checkoutSection.classList.add("d-none");
  confirmationSection.classList.remove("d-none");
});

// Back to shop button
backToShopBtn.addEventListener("click", function () {
  window.location.href = "index.html"; // change to your shop page
});

// View order details button
viewOrderBtn.addEventListener("click", function () {
  alert("This would take the user to an order details page in a real website.");
});

const checkoutForm = document.getElementById("checkout-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");

// Form submission event
checkoutForm.addEventListener("submit", function (event) {
  // Prevent page reload
  event.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const phone = phoneInput.value.trim();
  const address = addressInput.value.trim();

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^(03\d{9}|\+923\d{9})$/;
  let isValid = true;

  // Clear previous error messages
  document.querySelectorAll("form p").forEach(function (message) {
    message.textContent = "";
  });

  if (name === "") {
    document.getElementById("name-error").textContent =
      "Please enter your name.";

    isValid = false;
  }
  if (!emailPattern.test(email)) {
    document.getElementById("email-error").textContent =
      "Please enter a valid email address.";

    isValid = false;
  }

  if (!phonePattern.test(phone)) {
    document.getElementById("phone-error").textContent =
      "Enter a valid Pakistani number (03XXXXXXXXX or +923XXXXXXXXX).";

    isValid = false;
  }

  if (address === "") {
    document.getElementById("address-error").textContent =
      "Please enter your delivery address.";

    isValid = false;
  }

  // Stop submission if validation fails
  if (!isValid) {
    return;
  }

  document.getElementById("success-message").textContent =
    "Your order has been placed successfully!";

  // Clear cart after successful demo submission
  sessionStorage.removeItem("cart");

  // Reset form
  checkoutForm.reset();
});

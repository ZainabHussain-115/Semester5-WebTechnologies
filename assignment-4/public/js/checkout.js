const checkoutForm = document.getElementById("checkout-form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const addressInput = document.getElementById("address");

// Form submission event
checkoutForm.addEventListener("submit", async function (event) {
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

  // Get cart from sessionStorage
  const cart = JSON.parse(sessionStorage.getItem("cart")) || [];

  if (cart.length === 0) {
    document.getElementById("success-message").textContent =
      "Your cart is empty.";
    return;
  }

  // Get login token
  const token = sessionStorage.getItem("token");

  if (!token) {
    document.getElementById("success-message").textContent =
      "Please login before placing your order.";
    return;
  }

  try {
    // Send order to backend API
    const response = await fetch("http://localhost:5000/api/orders", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },

      body: JSON.stringify({
        products: cart.map(function (item) {
          return {
            productId: item.id,
            quantity: item.quantity,
          };
        }),

        address: address,
        phone: phone,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Order could not be placed.");
    }

    // Show success message
    document.getElementById("success-message").textContent =
      "Your order has been placed successfully!";

    // Clear cart only after successful order
    sessionStorage.removeItem("cart");

    // Reset form
    checkoutForm.reset();
  } catch (error) {
    document.getElementById("success-message").textContent = error.message;

    console.error(error);
  }
});

const cart = JSON.parse(sessionStorage.getItem("cart")) || [];

const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

const cartCount = document.getElementById("cart-count");

if (cartCount) {
  cartCount.textContent = totalItems;
}

let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const emptyMessage = document.getElementById("empty-message");

function saveCart() {
  sessionStorage.setItem("cart", JSON.stringify(cart));
}

function displayCart() {
  if (cart.length === 0) {
    cartItems.innerHTML = "";
    emptyMessage.classList.remove("hidden");
    cartTotal.textContent = "0";
    return;
  }

  emptyMessage.classList.add("hidden");

  // map() creates HTML for each cart product
  cartItems.innerHTML = cart
    .map(
      (item) => `
    <div class="flex flex-col sm:flex-row items-center gap-5 bg-white/50 p-4 rounded-lg">

      <img
        src="${item.image}"
        alt="${item.name}"
        class="w-28 h-28 object-cover rounded"
      >

      <div class="flex-1 text-center sm:text-left">
        <h2 class="text-xl font-bold">${item.name}</h2>

        <p class="text-sm">${item.collection}</p>

        <p class="font-semibold mt-2">
          PKR ${item.price.toLocaleString("en-PK")}
        </p>
      </div>

      <div class="flex items-center gap-3">

        <button
          onclick="changeQuantity(${item.id}, -1)"
          class="bg-[#263B39] text-white px-3 py-1 rounded"
        >
          -
        </button>

        <span class="font-bold">${item.quantity}</span>

        <button
          onclick="changeQuantity(${item.id}, 1)"
          class="bg-[#263B39] text-white px-3 py-1 rounded"
        >
          +
        </button>

      </div>

      <button
        onclick="removeItem(${item.id})"
        class="text-red-700 underline"
      >
        Remove
      </button>

    </div>
  `,
    )
    .join("");

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  cartTotal.textContent = total.toLocaleString("en-PK");
}

function changeQuantity(productId, amount) {
  const product = cart.find((item) => item.id === productId);

  if (product) {
    product.quantity += amount;

    // filter() removes products with zero quantity
    cart = cart.filter((item) => item.quantity > 0);

    saveCart();
    displayCart();
  }
}

function removeItem(productId) {
  // filter() keeps all products except selected one
  cart = cart.filter((item) => item.id !== productId);

  saveCart();
  displayCart();
}

displayCart();

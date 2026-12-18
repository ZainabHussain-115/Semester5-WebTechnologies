const productContainer = document.getElementById("product-container");
const loadingMessage = document.getElementById("loading-message");

//fetching json data
async function loadProducts() {
  try {
    const response = await fetch("products.json");

    if (!response.ok) {
      throw new Error("Products could not be loaded");
    }

    const products = await response.json();

    productContainer.innerHTML = products
      .map(
        (product) => `
      <article>
        <a href="${product.link}">
          <img
            src="${product.image}"
            alt="${product.name}"
            class="hover:scale-110"
          />

          <p>${product.name}</p>
          <p class="text-xs font-semibold text-[#544f56]">
            ${product.collection}
          </p>
          <p class="font-bold">
            PKR ${product.price.toLocaleString("en-PK")}
          </p>

          <div
            class="w-4 h-4 mb-1 border-black border-b-2"
            style="background-color: ${product.color}"
          ></div>
        </a>

        <button
          type="button"
          class="add-to-cart w-full bg-[#263b39] text-white py-2 px-3 mt-2 hover:bg-[#405b57] rounded"
          data-id="${product.id}"
        >
          Add to Cart
        </button>
      </article>
    `,
      )
      .join("");

    loadingMessage.style.display = "none";
  } catch (error) {
    loadingMessage.textContent = "Error loading products.";
    console.error(error);
  }
}

//when page opens
loadProducts();

// cart from sessionStorage
let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

function updateCartCount() {
  const cartCount = document.getElementById("cart-count");

  if (cartCount) {
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    cartCount.textContent = totalItems;
  }
}

// Save cart in sessionStorage
function saveCart() {
  sessionStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(productId) {
  // Find selected product
  fetch("products.json")
    .then((response) => response.json())
    .then((products) => {
      const selectedProduct = products.find(
        (product) => product.id === productId,
      );

      const existingProduct = cart.find((item) => item.id === productId);

      if (existingProduct) {
        existingProduct.quantity++;
      } else {
        cart.push({
          ...selectedProduct,
          quantity: 1,
        });
      }

      saveCart();

      console.log(selectedProduct.name + " added to cart!");
    })
    .catch((error) => console.error("Error adding product:", error));
}

// dd to Cart button
productContainer.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-to-cart")) {
    const productId = Number(event.target.dataset.id);

    addToCart(productId);
  }
});

// Show saved cart count when page loads
updateCartCount();

const productContainer = document.getElementById("product-container");
const loadingMessage = document.getElementById("loading-message");

// Store products received from API
let productsData = [];

// Fetching products from backend API
async function loadProducts() {
  try {
    const response = await fetch("http://localhost:5000/api/products");

    if (!response.ok) {
      throw new Error("Products could not be loaded");
    }

    productsData = await response.json();

    productContainer.innerHTML = productsData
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
          data-id="${product.productId}"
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

// When page opens
loadProducts();

// Cart from sessionStorage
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
  // Find selected product from API data
  const selectedProduct = productsData.find(
    (product) => product.productId === productId,
  );

  if (!selectedProduct) {
    console.error("Product not found");
    return;
  }

  // Find existing product in cart
  const existingProduct = cart.find((item) => item.id === productId);

  if (existingProduct) {
    existingProduct.quantity++;
  } else {
    cart.push({
      ...selectedProduct,
      id: selectedProduct.productId,
      quantity: 1,
    });
  }

  saveCart();

  console.log(selectedProduct.name + " added to cart!");
}

// Add to Cart button
productContainer.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-to-cart")) {
    const productId = Number(event.target.dataset.id);

    addToCart(productId);
  }
});

// Show saved cart count when page loads
updateCartCount();

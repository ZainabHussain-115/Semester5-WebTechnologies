// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = Number(params.get("id")) || 1;

const detailImage = document.getElementById("detail-image");
const detailName = document.getElementById("detail-name");
const detailPrice = document.getElementById("detail-price");
const detailDescription = document.getElementById("detail-description");
const detailCode = document.getElementById("detail-code");
const quantityInput = document.getElementById("quantity");
const addButton = document.getElementById("detail-add-to-cart");
const detailMessage = document.getElementById("detail-message");

// Get saved cart
let cart = JSON.parse(sessionStorage.getItem("cart")) || [];

let selectedProduct = null;

// Update header cart count
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  if (cartCount) {
    cartCount.textContent = totalItems;
  }
}

// Load selected product from API
async function loadProductDetails() {
  try {
    const response = await fetch(
      `http://localhost:5000/api/products/${productId}`,
    );

    if (!response.ok) {
      throw new Error("Product could not be loaded");
    }

    const product = await response.json();

    // Match API product ID with existing cart structure
    selectedProduct = {
      ...product,
      id: product.productId,
    };

    // Display product information
    detailImage.src = selectedProduct.image;
    detailImage.alt = selectedProduct.name;

    detailName.textContent = selectedProduct.name;

    detailPrice.textContent =
      "PKR " + selectedProduct.price.toLocaleString("en-PK");

    detailCode.textContent = selectedProduct.code;

    detailDescription.textContent =
      selectedProduct.description ||
      "Add a stylish touch to your everyday wardrobe with this product from our Picnic Club collection.";

    document.title = selectedProduct.name + " | OsenFitters";

    updateCartCount();
  } catch (error) {
    detailName.textContent = "Unable to load product";
    addButton.disabled = true;

    console.error(error);
  }
}

// Add selected product to cart
function addDetailProductToCart() {
  if (!selectedProduct) {
    return;
  }

  const quantity = Number(quantityInput.value);

  // Check if product already exists
  const existingProduct = cart.find((item) => item.id === selectedProduct.id);

  if (existingProduct) {
    existingProduct.quantity += quantity;
  } else {
    cart.push({
      ...selectedProduct,
      quantity: quantity,
    });
  }

  sessionStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  // Confirmation
  detailMessage.textContent =
    selectedProduct.name + " added to cart successfully!";
}

addButton.addEventListener("click", addDetailProductToCart);

// Load details when page opens
loadProductDetails();

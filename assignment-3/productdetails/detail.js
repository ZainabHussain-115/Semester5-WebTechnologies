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
const breadcrumbProduct = document.getElementById("breadcrumb-product");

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

// Load selected product
async function loadProductDetails() {
  try {
    const response = await fetch("products.json");

    if (!response.ok) {
      throw new Error("Products could not be loaded");
    }

    const products = await response.json();

    selectedProduct = products.find((product) => product.id === productId);

    if (!selectedProduct) {
      detailName.textContent = "Product not found";
      addButton.disabled = true;
      return;
    }

    // Display product information
    detailImage.src = selectedProduct.image;
    detailImage.alt = selectedProduct.name;

    detailName.textContent = selectedProduct.name;
    breadcrumbProduct.textContent = selectedProduct.name;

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
    breadcrumbProduct.textContent = selectedProduct.name;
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

  //confirmation
  detailMessage.textContent =
    selectedProduct.name + " added to cart successfully!";
}

addButton.addEventListener("click", addDetailProductToCart);

// Load details when page opens
loadProductDetails();

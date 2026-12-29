// Load Header and Footer
async function loadComponents() {
  try {
    // Load Header
    const headerResponse = await fetch("../views/partials/header.txt");
    const headerHTML = await headerResponse.text();

    const header = document.getElementById("header-placeholder");
    if (header) header.innerHTML = headerHTML;

    // Load Footer
    const footerResponse = await fetch("../views/partials/footer.txt");
    const footerHTML = await footerResponse.text();

    const footer = document.getElementById("footer-placeholder");
    if (footer) footer.innerHTML = footerHTML;

    // Update Cart Count
    const cart = JSON.parse(sessionStorage.getItem("cart")) || [];

    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
      const totalItems = cart.reduce(function (total, item) {
        return total + item.quantity;
      }, 0);

      cartCount.textContent = totalItems;
    }
  } catch (error) {
    console.error("Error loading components:", error);
  }
}

// Run when page loads
loadComponents();

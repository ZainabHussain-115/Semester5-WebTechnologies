// Load Header and Footer
async function loadComponents() {
  try {
    // Load Header
    const headerResponse = await fetch("../components/header.txt");
    const headerHTML = await headerResponse.text();

    document.getElementById("header-placeholder").innerHTML = headerHTML;

    // Load Footer
    const footerResponse = await fetch("../components/footer.txt");
    const footerHTML = await footerResponse.text();

    document.getElementById("footer-placeholder").innerHTML = footerHTML;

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

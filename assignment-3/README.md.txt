# Osenfitters — Clothing Store

## Project Overview

Osenfitters is a responsive clothing-store website developed as part of Web Technologies Assignment 3. It extends the static website created in Assignment 2 by adding interactive functionality using plain JavaScript.

The website allows users to browse products, add items to their cart, manage product quantities, remove items, and proceed to checkout. Product information is loaded dynamically from a JSON file using the Fetch API.

## Reference Website

- **Name:** Outfitters Pakistan
- **URL:** https://outfitters.com.pk/

For product images:
- **Name:** Osen
- **URL:** https://osen.pk/

**Note:** This assignment uses the same reference website as Assignment 2.

## Project Features

- Responsive homepage and product pages.
- Dynamic product listing using `products.json` and Fetch API.
- Add to Cart functionality using JavaScript.
- Dynamic cart item count in the header.
- Cart page with quantity increment and decrement.
- Remove products from the cart.
- Automatic subtotal and total calculation using array methods.
- Checkout form with name, email, phone, and address fields.
- Client-side form validation using regular expressions.
- Cart data maintained using `sessionStorage`.

## Project Files

- `index.html` — Homepage.
- `picnicclub.html` — Women's collection page.
- `shortcake.html` — Dynamic product detail page.
- `cart.html` — Shopping cart page.
- `checkout.html` — Checkout form.
- `products.json` — Product information in JSON format.
- `script.js` — Product fetching and Add to Cart functionality.
- `index.js` — Homepage JavaScript functionality.
- `detail.js` — Product detail page functionality.
- `cart.js` — Cart management and total calculation.
- `checkout.js` — Checkout form validation.
- `README.md` — Project documentation.
- `completion.pdf` — Assignment completion report.

## How to Run

1. Download or extract the project folder.
2. Open the `assignment-3` folder in Visual Studio Code.
3. Run the project using the Live Server extension.
4. Open the homepage in your browser.
5. Browse the collection and add products to the cart.
6. Open the cart page to manage quantities and remove products.
7. Proceed to checkout and test the form validation.

**Note:** Run the project through Live Server or another local development server because the Fetch API is used to load `products.json`.

## Technologies Used

- HTML5
- Tailwind CSS
- JavaScript
- JSON
- Fetch API
- Browser DOM Manipulation
- Session Storage

## Assignment Information

**Course:** Web Technologies  
**Assignment:** Assignment 3 — Making It Interactive: Cart, Validation, and Live Data

This is a front-end academic project developed using plain JavaScript without any frontend framework.

# OsenFitters - CSC336 Lab Final

- Name: Zainab
- Roll number: FA24-BCS-115

## Personal numbers

- N = 15
- P = (15 mod 5) + 8 = 8 (products seeded)
- Q = (15 mod 5) + 3 = 3 (largest quantity of one product in a cart)
- T = 15 x 100 = Rs. 1500 (free shipping from this amount)

## How to run

1. Start MongoDB.
2. Copy `.env.example` to `.env` and set:
   - `PORT` (for example 3000)
   - `MONGO_URI` (for example `mongodb://127.0.0.1:27017/osenfitters_final`)
   - `SESSION_SECRET` (any long random text)
3. `npm install`
4. `npm run seed`
5. `npm start`
6. Open http://localhost:3000

## Routes

- `GET /` - home page with collections and all products
- `GET /collections/:slug` - products of one collection
- `GET /products/:id` - one product (404 page if the ID is invalid or missing)
- `GET /cart` - cart with subtotal, shipping and grand total
- `POST /cart/add/:id` - add a product to the cart
- `POST /cart/update/:id` - change a quantity (0 or less removes the item)
- `POST /cart/remove/:id` - remove one item
- `POST /cart/clear` - empty the cart
- `GET /register`, `POST /register` - create an account (extra)
- `GET /login`, `POST /login` - log in (extra)
- `POST /logout` - log out (extra)
- `GET /checkout`, `POST /checkout` - place an order, login needed (extra)

## Files changed or added

- `app.js`, `config.js`, `seed.js`, `package.json`, `package-lock.json`, `.env.example`, `.gitignore`, `README.md`
- `models/Product.js`, `models/User.js`, `models/Order.js`
- `routes/products.js`, `routes/cart.js`, `routes/auth.js`, `routes/checkout.js`
- `middleware/locals.js`, `middleware/requestLogger.js`
- `views/index.ejs`, `views/product.ejs`, `views/collection.ejs`, `views/cart.ejs`
- `views/login.ejs`, `views/register.ejs`, `views/checkout.ejs`, `views/404.ejs`, `views/500.ejs`
- `views/partials/header.ejs`, `views/partials/footer.ejs`, `views/partials/card.ejs`
- `public/images/`
- Removed: `index.html`, `product.html` (converted to EJS views)

## AI tools used

- Claude

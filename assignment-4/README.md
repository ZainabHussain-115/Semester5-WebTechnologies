# OsenFitters – Clothing E-Commerce Website

## 1. Project Overview

OsenFitters is a clothing e-commerce website developed as part of the Web Technologies course (Assignment 4).

The project is an extension of Assignment 3, where a static frontend website was developed. In this assignment, a backend system was integrated using Node.js, Express.js, and MongoDB to make the website dynamic and functional.

The website allows users to browse products, view product details, add products to their cart, register, log in, and place orders.

**Reference Website:** Outfitters and Osen (same reference website used in Assignment 2).

## 2. Project Objectives

- To develop a backend using Node.js and Express.js.
- To connect the website with a MongoDB database.
- To implement RESTful APIs for product management.
- To implement user registration and login.
- To securely hash user passwords.
- To implement JWT-based authentication.
- To protect order placement using authentication middleware.
- To store customer orders in MongoDB.
- To integrate the backend APIs with the existing frontend.

## 3. Technologies Used

### Frontend

- HTML5
- CSS3
- Tailwind CSS
- JavaScript
- Fetch API
- Session Storage

### Backend

- Node.js
- Express.js
- Mongoose
- MongoDB
- bcryptjs
- JSON Web Token (JWT)
- CORS
- dotenv

### Development Tools

- Visual Studio Code
- MongoDB Compass
- Thunder Client
- Node.js and npm

## 4. Project Features

### 4.1 Product Management

- Display all products retrieved from MongoDB.
- View individual product details.
- Fetch product information using REST API endpoints.
- Display product images, names, prices, collections, and product codes.

### 4.2 Shopping Cart

- Add products to the cart.
- Increase product quantities.
- Remove products from the cart.
- Calculate the total amount.
- Store cart information using sessionStorage.
- Display the cart item count.

### 4.3 User Authentication

- User registration with name, email, and password.
- User login using email and password.
- Password hashing using bcryptjs.
- JWT generation after successful login.
- Store the authentication token in sessionStorage.

### 4.4 Order Management

- Validate checkout information.
- Require user authentication before placing an order.
- Send order details to the backend using Fetch API.
- Verify product information and calculate the total on the server.
- Save orders in MongoDB.
- Associate each order with the authenticated user.

### 4.5 Middleware

- Custom request logging middleware.
- Authentication middleware to verify JWT tokens.
- Protected order placement endpoint.

## 5. Project Folder Structure

```text
assignment-4/
│
├── homepagee/
│
├── productdetails/
│   ├── script.js
│   └── detail.js
│
├── cart/
│   └── cart.js
│
├── checkout/
│   └── checkout.js
│
├── auth/
│   ├── login.html
│   ├── register.html
│   └── auth.js
│
├── components/
│   ├── header.txt
│   ├── footer.txt
│   └── components.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   │
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── models/
│   │   ├── Product.js
│   │   ├── User.js
│   │   └── Order.js
│   │
│   ├── routes/
│   │   ├── productRoutes.js
│   │   ├── authRoutes.js
│   │   └── orderRoutes.js
│   │
│   ├── seedProducts.js
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── README.md
└── .gitignore
```

## 6. Database Design

The project uses MongoDB as its database.

Database Name: `osenfitters`

Three collections are used:

### 6.1 Products Collection

Stores the available clothing products.

Fields:

- productId
- name
- price
- collection
- image
- color
- code
- link

### 6.2 Users Collection

Stores registered user information.

Fields:

- name
- email
- password (hashed)

### 6.3 Orders Collection

Stores customer orders.

Fields:

- user (reference to User)
- products
- totalAmount
- address
- phone
- createdAt
- updatedAt

## 7. API Endpoints

Base URL: `http://localhost:5000`

| Method | Endpoint             | Description                   |
| ------ | -------------------- | ----------------------------- |
| GET    | `/api/products`      | Retrieve all products         |
| GET    | `/api/products/:id`  | Retrieve a product by ID      |
| POST   | `/api/auth/register` | Register a new user           |
| POST   | `/api/auth/login`    | Authenticate an existing user |
| POST   | `/api/orders`        | Place an authenticated order  |

### 7.1 Get All Products

**Endpoint:** `GET /api/products`

Returns all available products from MongoDB.

**Success Status:** `200 OK`

### 7.2 Get Product by ID

**Endpoint:** `GET /api/products/:id`

Returns the product matching the provided product ID.

**Possible Status Codes:**

- `200 OK` – Product found.
- `400 Bad Request` – Invalid product ID.
- `404 Not Found` – Product does not exist.

### 7.3 User Registration

**Endpoint:** `POST /api/auth/register`

Request Body:

```json
{
  "name": "User Name",
  "email": "user@example.com",
  "password": "password123"
}
```

The password is hashed using bcryptjs before being stored in MongoDB.

**Possible Status Codes:**

- `201 Created` – User registered successfully.
- `400 Bad Request` – Missing or invalid information, or email already registered.

### 7.4 User Login

**Endpoint:** `POST /api/auth/login`

Request Body:

```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

On successful login, the server generates a JWT token.

**Possible Status Codes:**

- `200 OK` – Login successful.
- `400 Bad Request` – Missing login information.
- `401 Unauthorized` – Invalid email or password.

### 7.5 Place Order

**Endpoint:** `POST /api/orders`

This is a protected endpoint and requires a valid JWT token.

Authorization Header:

```text
Authorization: Bearer <JWT_TOKEN>
```

Request Body:

```json
{
  "products": [
    {
      "productId": 1,
      "quantity": 2
    }
  ],
  "address": "Customer delivery address",
  "phone": "03001234567"
}
```

The server verifies the products, calculates the total amount, and stores the order in MongoDB.

**Possible Status Codes:**

- `201 Created` – Order placed successfully.
- `400 Bad Request` – Invalid or missing order information.
- `401 Unauthorized` – Missing or invalid authentication token.
- `404 Not Found` – Product does not exist.

## 8. Authentication and Authorization

JWT (JSON Web Token) is used for user authentication.

The authentication process works as follows:

1. A user registers with their name, email, and password.
2. The password is hashed using bcryptjs.
3. The user logs in with their registered credentials.
4. The server verifies the password.
5. A JWT token is generated after successful authentication.
6. The frontend stores the token in sessionStorage.
7. The token is sent in the Authorization header when placing an order.
8. Authentication middleware verifies the token before allowing access to the order endpoint.

## 9. Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB
- Visual Studio Code

### Step 1: Install Dependencies

Open a terminal inside the server directory:

```bash
cd server
npm install
```

### Step 2: Configure Environment Variables

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/osenfitters
JWT_SECRET=your_secret_key
```

Use your own secret key for JWT authentication.

### Step 3: Start MongoDB

Make sure your local MongoDB server is running.

### Step 4: Seed Products

Run the following command from the server directory:

```bash
node seedProducts.js
```

This inserts the initial product data into MongoDB.

### Step 5: Start the Backend Server

```bash
node server.js
```

The backend server will run at:

`http://localhost:5000`

### Step 6: Run the Frontend

Open the assignment-4 project in Visual Studio Code and use the Live Server extension to launch the homepage.

The frontend and backend run separately.

## 10. Testing

The backend APIs were tested using Thunder Client.

The following operations were tested:

- Retrieving all products.
- Retrieving an individual product.
- Registering a new user.
- Logging in with registered credentials.
- Verifying password hashing in MongoDB.
- Accessing the protected order endpoint.
- Rejecting requests without a valid token.
- Successfully placing an order.
- Verifying saved orders in MongoDB Compass.

Frontend functionality was also tested, including product browsing, cart operations, user authentication, checkout validation, and order placement.

## 11. Conclusion

OsenFitters was successfully extended from a static frontend website into a full-stack e-commerce application.

The project provides practical implementation of RESTful APIs, MongoDB database operations, password hashing, JWT authentication, middleware, and frontend-backend integration.

This assignment helped demonstrate how frontend and backend technologies work together to build a functional e-commerce website.

# 🛒 E-commerce Backend (Node.js + Express + MongoDB)

This is a backend for an e-commerce application with authentication, product management, and order handling.

## 🚀 Features
- User authentication (JWT + bcrypt)
- Product CRUD operations
- Order management (create, pay, deliver)
- Middleware for authentication & error handling
- MongoDB + Mongoose for database
- RESTful APIs (tested with Thunder Client/Postman)

## 📂 Project Structure
src/
├── controllers/ # All route controllers
├── middleware/ # Authentication & error middleware
├── models/ # Mongoose models
├── routes/ # API routes
├── config/ # DB connection
├── index.js # Entry point


## ⚡ Installation & Setup

```bash
# Clone the repo
git clone https://github.com/EhsanAfzal005/ecom-backend.git

# Navigate into folder
cd ecom-backend

# Install dependencies
npm install

# Run server (development mode)
npm run dev

🔑 Environment Variables

Create a .env file in the root folder:

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

📬 API Endpoints
USERS:

POST /api/users/register → Register user

POST /api/users/login → Login user

GET /api/users/profile → Get profile (protected)

PRODUCTS:

GET /api/products → Get all products

POST /api/products → Create product (admin)

ORDERS:

POST /api/orders → Create order

GET /api/orders/myorders → Get logged-in user orders

GET /api/orders/:id → Get order by ID

PUT /api/orders/:id/pay → Mark as paid

PUT /api/orders/:id/deliver → Mark as delivered

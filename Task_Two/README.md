# Ahaana Online Collection

**Ahaana Online Collection** is a full-stack e-commerce platform built with the **MERN stack**, featuring both admin and user frontends. Admins can manage products and orders, while users can browse, shop, and track their orders.

---

## 🧩 Project Structure

- **Backend:** Express.js API (products, users, orders, cart, payments)
- **Admin Frontend:** Product management & order control
- **User Frontend:** Product browsing, cart, checkout, and order tracking

---

## 🚀 Features

### 👤 User
- View home page with all products & best sellers
- Register and log in
- Select size and add items to cart
- Checkout with:
  - Cash on Delivery
  - Stripe payment
- Track placed orders

### 🛠️ Admin
- Admin login
- Upload and remove products (with images)
- View all orders
- Approve and mark orders as shipped

---

## 🌐 Live Demo

- **Frontend (User):** [https://ahaana-online-collection.vercel.app](https://ahaana-online-collection.vercel.app/)
- **Backend (API):** [https://ahaana-admin.vercel.app](https://ahaana-admin.vercel.app)

---

## 🛠️ Tech Stack

- **Frontend:** React, Tailwind CSS, Vite
- **Backend:** Node.js, Express.js, MongoDB
- **Payments:** Stripe
- **Hosting:** Vercel (frontend), Render (backend)

---

MONGO_URI = 
CLOUDINARY_API_KEY = 
CLOUDINARY_SECRET_KEY = 
CLOUDINARY_NAME = 
JWT_SECRET = 
ADMIN_EMAIL = 
ADMIN_PASSWORD = 
STRIPE_SECRET_KEY = 

## 📦 Installation (Local)

```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install

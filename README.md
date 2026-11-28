# Fashion E-Commerce Website

A full-stack fashion e-commerce website built with **React, TypeScript, Express.js, and MongoDB**. Designed to provide a modern and user-friendly shopping experience for men's, women's, kids', and accessories collections.

## Features

- **Product Catalog:** Browse products with images, descriptions, prices, ratings, sizes, and colors.
- **Categories:** Shop men's, women's, kids', and accessories collections.
- **Search & Filtering:** Find products based on categories and preferences. *(Planned)*
- **Product Details:** View detailed product information. *(Planned)*
- **User Authentication:** Customer registration and login. *(In progress)*
- **Shopping Cart & Wishlist:** Manage cart items and save favorite products. *(Planned)*
- **Checkout & Orders:** Place orders and view purchase history. *(Planned)*
- **Responsive Design:** User-friendly layouts for desktop and mobile. *(In progress)*

## Tech Stack

**Frontend**
- React
- TypeScript
- Vite
- Tailwind CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Authentication (In Progress)**
- JWT
- bcrypt

**Development Tools**
- Git & GitHub
- Thunder Client
- Postman
  
**Author**
- HENRY HIEU NGUYEN (SENIOR COMPUTER SCIENCE AT THE UNIVERSITY OF HOUSTON).

## Project Status

🚧 **Currently in development.** More features will be added as development progresses.

## Run locally

Start MongoDB, then create `backend/.env` from `backend/.env.example` and set
`MONGODB_URL` and `SECRET_KEY`. Create `frontend/.env` from
`frontend/.env.example`.

Run `npm install` and `npm run dev` in `backend`, then do the same in `frontend`
using a second terminal. Open the URL printed by Vite.

The example configuration uses API port **3001**. Keep `PORT` in `backend/.env`
and `VITE_API_URL` in `frontend/.env` aligned. Restart the backend after changing
its environment. If another project already uses the API port, choose a free
port in both files.

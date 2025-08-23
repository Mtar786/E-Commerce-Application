# E‑Commerce Application


This is a small e‑commerce application built with **Next.js**, **React** and **MongoDB**.  It demonstrates how to combine a React front‑end with a MongoDB back‑end to create a simple shopping experience.

## Features

* **Product Listing:** browse a list of products pulled from a MongoDB collection.
* **Product Details:** view a dedicated page for each product with an image, description and price.
* **Shopping Cart:** add products to a cart that is stored in local state and persisted via the browser.  The cart displays the current items, quantities and subtotal.
* **API Routes:** serverless API routes (using Next.js `pages/api`) fetch data from MongoDB and manage the cart.

## Prerequisites

* Node.js (version 16 or later recommended).
* A MongoDB database.  You can use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) to create a free hosted database or run MongoDB locally.

## Getting Started

1. **Install dependencies.**  Run the following commands in the root directory of the project:

   ```bash
   cd ecommerce-app
   npm install
   ```

2. **Configure environment variables.**  Create a file named `.env.local` in the project root with your MongoDB connection string:

   ```env
   MONGODB_URI=mongodb+srv://your-user:your-password@cluster0.mongodb.net/ecommerce?retryWrites=true&w=majority
   ```

   Replace the URI with your own connection string.  The app will connect to the `ecommerce` database by default.

3. **Seed the database (optional).**  In order to view products you will need some data in your MongoDB collection.  Use the following script in a MongoDB shell or run it via a GUI such as MongoDB Compass:

   ```js
   use ecommerce;
   db.products.insertMany([
     { name: "Red T‑Shirt", description: "A comfy red shirt.", price: 19.99, imageUrl: "/red-shirt.jpg" },
     { name: "Blue Jeans", description: "Stylish blue jeans.", price: 49.99, imageUrl: "/blue-jeans.jpg" },
     { name: "Sneakers", description: "Sneakers with cushioning.", price: 79.99, imageUrl: "/sneakers.jpg" }
   ]);
   ```

4. **Run the development server.**  Start the Next.js development server with:

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser to see the application.  The page will reload automatically when you edit files.

5. **Build for production.**  To create an optimized production build, run:

   ```bash
   npm run build
   npm start
   ```

   The application will be served on port 3000 by default.

## Project Structure

```
ecommerce-app/
├── components/        # React components used across pages
├── lib/               # Helper code such as the MongoDB connection
├── models/            # Mongoose schemas/models
├── pages/             # Next.js pages and API routes
│   ├── api/           # API endpoints
│   ├── index.js       # Home page (product list)
│   └── products/      # Product‑related pages
├── .gitignore         # Git ignore rules
├── package.json       # Project dependencies and scripts
└── README.md          # This file
```

Feel free to extend this project.  You can add user authentication, connect a payment gateway, implement search or filter functionality, or enhance the styling.  This repository is meant as a starting point to build a full‑featured e‑commerce platform.

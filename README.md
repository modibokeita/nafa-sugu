# NafaSugu

**NafaSugu** is a simple e-commerce web application built with React.
The name **"Nafa Sugu"** comes from the Bambara language and means **“Profit Market”** or **“Market of Benefits.”** The platform allows users to browse products, view product details, filter by categories, and order products through WhatsApp.

## 🚀 Features

* 🛍️ Browse a list of products
* 📂 Filter products by category

  * Electronics
  * Jewelery
  * Men's Clothing
  * Women's Clothing
* 🔍 View detailed information for each product
* 🛒 Simple cart system
* 📱 Order products directly via WhatsApp
* 📱 Responsive design for mobile, tablet, and desktop
* ⚡ Fast navigation using React Router

## 🧰 Technologies Used

* **React.js**
* **React Router**
* **CSS3**
* **Fake Store API** (for product data)
* **LocalStorage** (for storing products and cart data)

## 📂 Project Structure

```
NafaSugu/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Header
│   │   ├── Cart
│   │
│   ├── pages/
│   │   ├── Products
│   │   ├── ProductDetails
│   │   ├── Category
│   │   ├── Login
│   │
│   ├── CartContext.js
│   ├── App.js
│   ├── index.js
│
├── package.json
└── README.md
```

## ⚙️ Installation

1. Clone the repository

```
git clone https://github.com/modibokeita/nafasugu.git
```

2. Navigate into the project folder

```
cd nafasugu
```

3. Install dependencies

```
npm install
```

4. Start the development server

```
npm start
```

The application will run on:

```
http://localhost:3000
```

## 🛒 How It Works

1. Users can browse products from the home or products page.
2. Products can be filtered by category.
3. Clicking on a product opens the product details page.
4. Users can order the product directly using the **WhatsApp order button**.
5. The order message automatically includes the product name and price.

## 🌍 Future Improvements

* User authentication
* Payment integration
* Admin dashboard
* Product search functionality
* Product ratings and reviews
* Real product database

## 👨‍💻 Author

Developed as a learning project using **React and modern frontend technologies**.

## 📜 License

This project is open-source and available for educational purposes.

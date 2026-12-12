# DelX – E-Commerce Product Discovery Application

DelX is a responsive e-commerce product discovery application developed using **React** and the **DummyJSON Products API**. It allows users to explore products, search and filter items, view product details, and manage a shopping cart and wishlist.

## Live Demo

[Visit DelX – Live Website](https://del-pal179vbqb-del-x.vercel.app/)

## GitHub Repository

[View Source Code](https://github.com/Muhammedshafias/DelX)

## Features

- **Product Listing:** Displays product images, names, descriptions, prices, ratings, discounts, and stock availability.
- **Product Details:** Fetches and displays detailed product information using the product ID.
- **Search:** Search products by name or keyword.
- **Category Filtering:** Filter products based on categories.
- **Sorting:** Sort products by price and rating.
- **Wishlist:** Add and remove favourite products.
- **Shopping Cart:** Add products, update quantities, and remove items.
- **Responsive Design:** Supports desktop, tablet, and mobile screens.
- **User Interface:** Includes loading, error, empty-result, and invalid-product states.
- **Checkout Demo:** Demonstrates the checkout and order confirmation flow.

## Technology Stack

- React
- Vite
- JavaScript
- CSS
- React Router DOM
- DummyJSON Products API
- Browser LocalStorage

## API Integration

The application uses the [DummyJSON Products API](https://dummyjson.com/products).

**API Base URL:**

`https://dummyjson.com/products`

**Main endpoints:**

| Purpose | Endpoint |
|---|---|
| Get products | `/products?limit=0` |
| Search products | `/products/search?q={query}` |
| Get categories | `/products/category-list` |
| Get products by category | `/products/category/{category}` |
| Get product by ID | `/products/{id}` |

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Steps

**1. Clone the repository**

```bash
git clone https://github.com/Muhammedshafias/DelX.git
```

**2. Navigate to the project directory**

```bash
cd DelX
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the local URL displayed in the terminal.**

### Production Build

To create a production build, run:

```bash
npm run build
```

The generated production files are stored in the `dist` directory.

## Development Approach

The project was developed using a component-based React architecture.

- Reusable components were created for the navigation bar, hero section, and product cards.
- React Router DOM was used for navigation between pages.
- API requests were separated into a service file.
- React Context API was used to manage cart and wishlist states.
- LocalStorage was used to persist cart, wishlist, and demo order information.
- Responsive CSS was implemented to support different screen sizes.
- Loading, error, empty, and invalid-product states were handled.

## Important Notes

This is a frontend demonstration project.

- Login and registration are UI demonstrations and do not use backend authentication.
- Checkout and payment options are demonstrations; no real payment is processed.
- Order information is stored in browser LocalStorage.

## Developer

Developed as part of the Frontend Developer Internship assignment for **Palqar Pvt. Ltd.**

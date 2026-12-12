# DelX – E-Commerce Product Discovery Application

DelX is a responsive e-commerce product discovery application developed using **React** and the **DummyJSON Products API**. It allows users to explore products, search and filter items, view product details, manage a shopping cart and wishlist, and experience a demonstration checkout process.

## Live Demo

**Live Website:** https://del-pal179vbqb-del-x.vercel.app/

## GitHub Repository

**Source Code:** https://github.com/Muhammedshafias/DelX

---

## Features

### 1. Product Listing
- Displays product images, names, descriptions and prices.
- Shows product ratings and discount percentages.
- Displays available stock information.
- Fetches product information from the DummyJSON API.

### 2. Product Details
- Displays detailed information about individual products.
- Fetches product data using the product ID.
- Includes product images and specifications.
- Displays customer reviews when available.

### 3. Search and Filtering
- Search products by name or keyword.
- Filter products based on categories.
- Sort products by price and rating.
- Clear filters to view the complete product listing.

### 4. Wishlist
- Add products to the wishlist.
- Remove products from the wishlist.
- Store wishlist information using browser LocalStorage.

### 5. Shopping Cart
- Add products to the shopping cart.
- Increase or decrease product quantities.
- Remove products from the cart.
- Calculate subtotal and total price.
- Persist cart information using LocalStorage.

### 6. Checkout Demo
- Enter customer and delivery information.
- Select a demonstration payment option.
- Display order confirmation after checkout.
- Store order information in browser LocalStorage.

### 7. User Interface and Responsiveness
- Responsive layouts for desktop, tablet and mobile devices.
- Clean and user-friendly interface.
- Loading and API error handling.
- Empty search-result handling.
- Invalid product handling.
- Navigation between application pages.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS | Styling and responsive design |
| React Router DOM | Page navigation |
| DummyJSON API | Product data |
| React Context API | Cart and wishlist state management |
| LocalStorage | Browser-side data persistence |

---

## API Integration

The application uses the **DummyJSON Products API** to retrieve product information.

**API Base URL:**

https://dummyjson.com/products

### Main API Endpoints

| Functionality | Endpoint |
|---|---|
| Get all products | `/products?limit=0` |
| Search products | `/products/search?q={query}` |
| Get product categories | `/products/category-list` |
| Get products by category | `/products/category/{category}` |
| Get product by ID | `/products/{id}` |

API documentation: https://dummyjson.com/docs/products

---

## Installation and Setup

### Prerequisites

Make sure the following software is installed:

- Node.js
- npm
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/Muhammedshafias/DelX.git
```

### Step 2: Navigate to the project directory

```bash
cd DelX
```

### Step 3: Install dependencies

```bash
npm install
```

### Step 4: Start the development server

```bash
npm run dev
```

### Step 5: Open the application

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173/
```

---

## Production Build

To generate an optimized production build, run:

```bash
npm run build
```

The generated production files are stored in the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

---

## Development Approach

The application was developed using a component-based React architecture to improve code organization, reusability and maintainability.

The main development approaches include:

- Created reusable components for the navigation bar, hero section and product cards.
- Used React Router DOM to navigate between different application pages.
- Separated API requests into a dedicated service file.
- Used React Context API to manage shopping cart and wishlist states.
- Used browser LocalStorage to persist cart, wishlist and demonstration order information.
- Implemented responsive CSS for different screen sizes.
- Handled loading, API errors, empty search results and invalid product requests.
- Used Vercel for application deployment.

---

## Important Notes

This is a frontend demonstration project.

- Login and registration are UI demonstrations and do not use backend authentication.
- Checkout and payment options are demonstrations. No real payment is processed.
- Order information is stored in browser LocalStorage.
- Product information is retrieved from the DummyJSON API.
- The application does not use a custom backend or database.

---

## Deployment

The application is deployed using **Vercel**.

**Production URL:** https://del-pal179vbqb-del-x.vercel.app/

---

## Developer

Developed as part of the **Frontend Developer Internship assignment for Palqar Pvt. Ltd.**

**GitHub:** https://github.com/Muhammedshafias/DelX


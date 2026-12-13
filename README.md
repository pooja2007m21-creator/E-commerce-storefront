# ShopSphere – Modern E-Commerce Storefront

A responsive, functional React e-commerce storefront built for **Milestone Project 2** using React, Vite, React Router DOM, Context API, custom hooks, and live product data from the [Fake Store API](https://fakestoreapi.com).

---

## 1. Project Overview

**ShopSphere** is a modern frontend web application designed to demonstrate real-world React architecture without prebuilt UI component libraries or hardcoded product arrays. Every product, category, rating, and detail view is fetched dynamically from the Fake Store API, while shopping cart, wishlist, recently viewed products, and theme preferences persist locally in the browser via `localStorage`.

> **Academic Demonstration Notice:** Checkout, newsletter sign-up, and shipping threshold estimates are frontend demonstrations only. No real payments are processed, and no credit card numbers or sensitive credentials are collected.

---

## 2. Objectives

- Build a clean, modular React application using functional components and hooks (`useState`, `useEffect`, `useContext`, `useMemo`, and custom hooks).
- Separate API communication logic from UI components using reusable service helpers and `AbortController` request cancellation.
- Implement global state management with React Context API (`CartContext`, `WishlistContext`, `ThemeContext`, `ToastContext`) and `localStorage` persistence.
- Provide client-side routing with React Router DOM, including dynamic routes, query-parameter filtering, guarded checkout, and a custom 404 page.
- Deliver a responsive, accessible UI across mobile (`320px–480px`), tablet (`481px–768px`), laptop (`769px–1200px`), and desktop (`1200px+`) viewports with original CSS and CSS variables.

---

## 3. Features

- **Home Page (`/`):** Hero banner with live catalog preview (`GET /products?limit=4&sort=desc`), dynamic category cards, featured top-rated products, curated promotional banners, value proposition cards, recently viewed history, and validated demo newsletter form.
- **Product Listing (`/products`):**
  - Live case-insensitive title search.
  - Dynamic category filter (`All Categories` + API categories).
  - Price range filter (min/max INR `₹`) and minimum rating filter.
  - Sorting (`Default`, `Price: Low to High`, `Price: High to Low`, `Rating: Highest First`, `Name: A to Z`).
  - Frontend pagination (`8` items per page, Previous/Next/page numbers, auto-reset on filter change).
- **Product Details (`/product/:id`):** Dynamic fetch by ID, image fallback handling, quantity selector, Add to Cart, Wishlist toggle, Back to Shop link, related category products, recently viewed tracking, and friendly handling for invalid IDs.
- **Shopping Cart (`/cart`):** Add/remove items, increase/decrease quantity with bounds (`1–99`), per-item subtotals, grand total, illustrative India delivery estimate (`Free` at `₹999+`, otherwise `₹99`), live navbar badge, empty state, and `localStorage` persistence.
- **Wishlist (`/wishlist`):** Prevent duplicate saves, remove items, move items directly into the cart, `localStorage` persistence, and live navbar badge.
- **Checkout (`/checkout`) & Order Confirmation (`/order-success`):** Protected route when cart is empty, Indian shipping form validation (name, email, 10-digit Indian mobile number, address, city, state, 6-digit PIN code, simulated UPI/Card/COD method), simulated order reference generation, cart clearing, and confirmation summary.
- **Additional Enhancements:** Light/Dark mode toggle, toast notifications, mobile navigation drawer, back-to-top button, and custom 404 page (`*`).

---

## 4. Technology Stack

- **Core:** React 19, Vite 6, JavaScript (ES6+)
- **Routing:** React Router DOM v7
- **State Management:** React Context API + `localStorage`
- **Icons:** Lucide React
- **Styling:** Custom CSS3 with CSS Custom Properties (no Bootstrap, MUI, or Tailwind)
- **External Data:** Fake Store API (`https://fakestoreapi.com`)
- **Deployment Target:** Vercel / Netlify (with SPA rewrite configuration)

---

## 5. API Details

Base URL: `https://fakestoreapi.com`

| Endpoint | Purpose |
| :--- | :--- |
| `GET /products` | Fetch full product catalog |
| `GET /products?limit=4&sort=desc` | Fetch limited sorted products for hero preview |
| `GET /products/:id` | Fetch single product details by ID |
| `GET /products/categories` | Fetch dynamic list of product categories |
| `GET /products/category/:categoryName` | Fetch products filtered by a specific category |

All requests validate `response.ok`, guard against empty response bodies on invalid IDs, validate expected data shapes, convert USD base prices to Indian Rupees (`₹`) at an illustrative rate (`1 USD = ₹83`), and support request cancellation via `AbortController`.

---

## 6. Folder Structure

```text
shopsphere/
├── public/
│   ├── _redirects
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── BackToTop.jsx
│   │   ├── CategoryFilter.jsx
│   │   ├── ErrorMessage.jsx
│   │   ├── Footer.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── Navbar.jsx
│   │   ├── Pagination.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductGrid.jsx
│   │   ├── ProtectedCheckout.jsx
│   │   ├── QuantitySelector.jsx
│   │   ├── SearchBar.jsx
│   │   ├── SortDropdown.jsx
│   │   └── Toast.jsx
│   ├── context/
│   │   ├── CartContext.jsx
│   │   ├── ThemeContext.jsx
│   │   ├── ToastContext.jsx
│   │   └── WishlistContext.jsx
│   ├── hooks/
│   │   ├── useLocalStorage.js
│   │   ├── useProductDetails.js
│   │   ├── useProducts.js
│   │   └── useRecentlyViewed.js
│   ├── pages/
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   ├── OrderSuccess.jsx
│   │   ├── ProductDetails.jsx
│   │   ├── Products.jsx
│   │   └── Wishlist.jsx
│   ├── services/
│   │   └── api.js
│   ├── styles/
│   │   ├── components.css
│   │   └── global.css
│   ├── utils/
│   │   ├── cartHelpers.js
│   │   └── formatCurrency.js
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── README.md
└── vercel.json
```

---

## 7. Installation & Running Locally

### Prerequisites
- Node.js `v18+` and npm

### Installation
```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd shopsphere
npm install
```

### Run Development Server
```bash
npm run dev
```

### Build for Production
```bash
npm run build
npm run preview
```

### Lint Code
```bash
npm run lint
```

---

## 8. Screenshots

> Replace the placeholders below with actual screenshots captured from your running app before final submission.

### Desktop View
- `[Placeholder: Desktop Home Page Screenshot]`
- `[Placeholder: Desktop Product Listing & Filters Screenshot]`
- `[Placeholder: Desktop Cart & Checkout Screenshot]`

### Mobile View
- `[Placeholder: Mobile Navigation Drawer & Product Grid Screenshot]`
- `[Placeholder: Mobile Product Details & Cart Screenshot]`

---

## 9. Deployment & Repository Links

- **Live Deployment URL:** `<YOUR_VERCEL_OR_NETLIFY_URL>`
- **GitHub Repository URL:** `<YOUR_GITHUB_REPOSITORY_URL>`

Both `vercel.json` and `public/_redirects` are included so refreshing nested React Router routes (such as `/products` or `/product/1`) works properly in production.

---

## 10. Future Improvements

- Add backend persistence (user authentication, saved order history, and real inventory updates).
- Add automated unit and integration tests with Vitest and React Testing Library.
- Add product comparison view and customer review filtering.
- Support multi-currency formatting preferences.

---

## 11. AI Assistance Disclosure

AI coding assistance was used during this project to help scaffold the Vite folder structure, draft reusable React components and CSS layout rules, and refine API error-handling patterns. As the student developer, I personally reviewed the architecture, customized the component logic and styling, verified how React Context, custom hooks, and API calls interact, and tested the live storefront flows, responsiveness, and production build.
#   E - c o m m e r c e - s t o r e f r o n t  
 
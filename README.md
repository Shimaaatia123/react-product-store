# 🛍️ React Product Store

### A responsive multi-page store built with React, based on a customized TemplateMo template

**🌐 Live Demo:** https://react-product-store-gamma.vercel.app/  
**💻 Source Code:** https://github.com/Shimaaatia123/react-product-store

A frontend e-commerce demo with URL-based search, filtering and sorting, a persistent cart, saved favourites, and a contact form that really delivers messages to an inbox.

It started as a **real estate listing template** ("Plot Listing" by TemplateMo). I removed its real estate content, rebuilt the pages in React, and added the shopping features listed below. The template itself was **not designed by me**; the credit is kept in the app footer and on the About page.

---

## 📑 Table of Contents

- [Screenshots](#-screenshots)
- [Features](#-features)
- [Pages and Routes](#-pages-and-routes)
- [Tech Stack](#-tech-stack)
- [How It Works](#-how-it-works)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Scope and Limitations](#-scope-and-limitations)
- [Template Attribution](#-template-attribution)
- [About the Developer](#-about-the-developer)

## 📸 Screenshots

| Home | Shop |
|---|---|
| ![Home page with hero section](<docs/screenshots/Screenshot 2026-12-09 213341.png>) | ![Shop page filtered by fragrances and sorted by top rated](<docs/screenshots/Screenshot 2026-12-09 213503.png>) |

| Product Details | Cart |
|---|---|
| ![Product details page](<docs/screenshots/Screenshot 2026-12-09 213705.png>) | ![Cart page with order summary](<docs/screenshots/Screenshot 2026-12-09 214323.png>) |

<details>
<summary><b>More screenshots</b></summary>

| Shop: search and filters | Shop: furniture |
|---|---|
| ![Shop with search, category chips and sorting](<docs/screenshots/7cf0e689-9938-4793-b35f-9d93e060c933.jpg>) | ![Shop furniture category](<docs/screenshots/Screenshot 2026-12-09 213542.png>) |

| Cart: several items | Favourites |
|---|---|
| ![Cart with several items](<docs/screenshots/Screenshot 2026-12-09 213220.png>) | ![Favourites page](<docs/screenshots/Screenshot 2026-12-09 213754.png>) |

| Contact: header | Contact: form |
|---|---|
| ![Contact page header](<docs/screenshots/Screenshot 2026-12-09 214216.png>) | ![Contact form](<docs/screenshots/Screenshot 2026-12-09 214242.png>) |

| Contact: good to know | Footer |
|---|---|
| ![Good to know questions](<docs/screenshots/Screenshot 2026-12-09 214130.png>) | ![Footer with GitHub call to action](<docs/screenshots/Screenshot 2026-12-09 213902.png>) |

| About: template credit | About: features |
|---|---|
| ![About template credit](<docs/screenshots/Screenshot 2026-12-09 213942.png>) | ![About features](<docs/screenshots/Screenshot 2026-12-09 214011.png>) |

| About: honest notes |  |
|---|---|
| ![About honest notes](<docs/screenshots/Screenshot 2026-12-09 214036.png>) |  |

</details>

---

## ✨ Features

### 🔎 Product Discovery
- Shop page with **search**, **category chips with counts**, and **sorting** (featured by default, top rated, price low to high, price high to low, or name).
- Filters live in the **URL** (`?q=`, `?category=`, `?sort=`), so any filtered view can be shared or bookmarked.
- Search input is debounced, so typing stays smooth.
- Loading skeletons and a clear empty state with a "Clear filters" button.
- Category page built from the real data: product count, lowest price and average rating per category.

### 🛒 Product Details
- Image gallery, price, star rating, stock status, description and tags.
- Quantity selector limited to the available stock.
- Related products from the same category.
- "Product not found" state for invalid ids.

### 🧺 Cart
- Add, change quantity, remove, and clear (with an in-page confirmation).
- Cart is saved in the browser with `react-use-cart` and survives refreshes.
- Subtotal only. The demo does **not** invent shipping fees or discounts, and Checkout says clearly that no real payment exists.

### ❤️ Favourites
- Heart button on every product card.
- Saved in `localStorage` through a small custom store built with `useSyncExternalStore` (no Provider needed, synced across tabs).
- Dedicated Favourites page and a live counter in the navigation.

### ✉️ Contact Form
- Real delivery through **Web3Forms**, with validation, character counter, and loading, success and error states.
- Spam protection with a hidden honeypot field.
- If sending fails, the page offers a prefilled `mailto:` link instead of pretending the message was sent.

### 🎨 Interface
- Custom design system (`ps-` CSS prefix) layered on top of the template.
- Responsive from phone to desktop: the last row of the product grid always fills the width.
- Keyboard-friendly controls with ARIA attributes (`aria-pressed`, `aria-expanded`, labelled buttons).
- Animations respect `prefers-reduced-motion`.
- About page that explains the project honestly.

---

## 📄 Pages and Routes

| Page | Route | Description |
|---|---|---|
| Home | `/` | Hero, category shortcuts, customer favourites, how it works. |
| Shop | `/Shopping` | Search, filters, sorting and the product grid. |
| Categories | `/Category` | Real categories with stats, linking to the filtered Shop. |
| Product Details | `/singleproduct/:id` | Gallery, details, add to cart, related products. |
| Cart | `/Cart` | Quantities, removal and order summary. |
| Favourites | `/Favourites` | Products saved by the visitor. |
| About | `/About` | Project story and template credit. |
| Contact | `/ContactUs` | Validated form delivered through Web3Forms. |

`/Products` redirects to `/Shopping` so old links keep working.

---

## 💻 Tech Stack

| Area | Technology |
|---|---|
| UI | React 18, JavaScript (ES6+), HTML5, CSS3 |
| Routing | React Router 7 (`createBrowserRouter`) |
| Shared state | Context API (products), `react-use-cart` (cart), `useSyncExternalStore` (favourites) |
| Data | Local copy of DummyJSON products, loaded with Axios |
| Styling | Custom CSS (`polish.css`), Bootstrap and Reactstrap from the template |
| Forms | Web3Forms |
| Tooling | Create React App, Git, GitHub, VS Code |
| Hosting | Vercel (auto-deploys from `main`) |

---

## 🧠 How It Works

- **Data:** `public/assets/js/Api.json` is a snapshot of DummyJSON products (30 items, 4 categories). `AllData.js` loads it with Axios and shares it through Context. Categories, counts, prices and ratings shown on the pages are **computed from this data** with `useMemo`.
- **URL as state:** the Shop reads and writes search params with `useSearchParams`, so the page and the URL never disagree.
- **Persistence:** the cart and favourites are stored in the browser, and every `localStorage` access is wrapped in `try/catch`.
- **Contact flow:** the form validates input, sends it to Web3Forms with `fetch`, and shows the real result of the request.

---

## 🗂️ Project Structure

```text
src/
  App.js, index.js          Home route and router setup
  Components/               Navbar, Footer, ProductCard, Reveal
  Home/                     Banner, Popular, Recent, Highlights
  Shopping/                 Shop page and ProductExplorer
  Category/                 Categories page
  SingleProduct/            Product details
  Cart/                     Cart page
  Favourites/               useFavourites store and Favourites page
  About/                    About page
  ContactUs/                Contact page and form
  Data/AllData.js           Loads products and provides them through Context
public/
  assets/css/polish.css     Design system layer
  assets/js/Api.json        Local DummyJSON products snapshot
vercel.json                 Rewrites all routes to index.html
```

---

## ⚙️ Getting Started

**Requirements:** Node.js and npm.

```bash
git clone https://github.com/Shimaaatia123/react-product-store.git
cd react-product-store
npm install
```

Create your environment file (see the next section), then run:

```bash
npm start
```

The app opens at `http://localhost:3000`.

Other scripts: `npm run build` creates the production build.

---

## 🔐 Environment Variables

The contact form needs a free access key from [Web3Forms](https://web3forms.com/).

1. Copy `.env.example` to a new file named `.env.local` in the project root.
2. Put your key after the equals sign:

```env
REACT_APP_WEB3FORMS_KEY=your_web3forms_access_key_here
```

3. Restart `npm start`. Create React App reads environment files only at start-up.

For deployment, add the same variable in **Vercel → Project → Settings → Environment Variables** and redeploy.

`.env.local` is ignored by Git. Without a key the app still runs, and the contact form shows the `mailto:` fallback.

---

## 📌 Scope and Limitations

This is a frontend demo, not a production store.

- Product data is a static snapshot, not a live API call.
- There is no custom backend, database, login or user accounts.
- There is no real payment or order processing. Checkout is a demo notice.
- Cart and favourites live in the visitor's browser only.
- Contact messages are delivered by the external Web3Forms service.

---

## 🎨 Template Attribution

The project started from **Plot Listing (Template 564)**, a free template by [TemplateMo](https://templatemo.com/tm-564-plot-listing). I did not design the template. I checked and fixed it, rebuilt it in React, replaced its real estate content, and added the new pages, features and design layer. The original credit is kept in the footer and on the About page.

---

## 👩‍💻 About the Developer

**Shaimaa Attia**  
Junior Full-Stack Developer (PHP, Laravel, React)

React Product Store began as my Front-End graduation project in a 172-hour Full-Stack diploma and was then improved on my own as a portfolio piece. My backend work is in Laravel, including [Certified](https://github.com/Shimaaatia123/certified).

- GitHub: https://github.com/Shimaaatia123
- LinkedIn: https://www.linkedin.com/in/shaimaa-attia-5073a43a4/

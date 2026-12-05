# React Product Store

A front-end e-commerce practice project built with React, created as my Front-End graduation project in the Full-Stack Web Development diploma at ARRAY Training & Courses Center.

**Live demo:** https://react-product-store-gamma.vercel.app/

## Features

- Multi-page app with React Router: Home, Category, Contact Us, Products, Shop, Product Details, and Cart
- 30 products loaded with Axios from a local JSON file and shared across pages using React Context
- Search on the Products page by title, ID, or price
- Dynamic product details page (`/singleproduct/:id`)
- Shopping cart built with `react-use-cart`: add items, increase or decrease quantity, remove items, and see subtotal, shipping, and total
- Responsive layout based on the Bootstrap grid, with a scroll-to-top button

## Tech Stack

React 18, React Router 7, Axios, react-use-cart, Bootstrap / reactstrap, Create React App, deployed on Vercel.

## Credits and Notes

- The visual design is based on the free **Plot Listing** HTML template from [TemplateMo](https://templatemo.com/tm-564-plot-listing). I adapted it into React components and built the routing, state management, data loading, search, and cart logic.
- The product data is a local copy of the [DummyJSON](https://dummyjson.com/) products response, used for practice. This is a front-end project with no real backend, user accounts, or payments.

## Run Locally

```bash
git clone https://github.com/Shimaaatia123/react-product-store.git
cd react-product-store
npm install
npm start
```

## Author

**Shaimaa Attia**
[GitHub](https://github.com/Shimaaatia123) | [LinkedIn](https://linkedin.com/in/shaimaa-attia-5073a43a4)
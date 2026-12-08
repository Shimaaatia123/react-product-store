import { CartProvider } from "react-use-cart";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ProductExplorer from "./ProductExplorer";

function AllShopping() {
  return (
    <CartProvider>
      <Navbar />

      <section className="ps-page-hero">
        <div className="container">
          <span className="ps-eyebrow">Shop</span>
          <h1>All products</h1>
          <p>
            Search, filter by category and sort to find exactly what you need.
          </p>
        </div>
      </section>

      <ProductExplorer />
      <Footer />
    </CartProvider>
  );
}

export default AllShopping;
import { CartProvider } from "react-use-cart";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import Categories from "./Categories";

function AllCategory() {
  return (
    <CartProvider>
      <Navbar />

      <section className="ps-page-hero">
        <div className="container">
          <span className="ps-eyebrow">Categories</span>
          <h1>
           Shop by <span className="ps-grad">category</span>
          </h1>
          <p>
            Four collections, one place. Pick a category to see its products.
          </p>
        </div>
      </section>

      <Categories />
      <Footer />
    </CartProvider>
  );
}

export default AllCategory;
import { useParams } from "react-router";
import { CartProvider } from "react-use-cart";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import ProductDetail from "./ProductDetail";

function AllSingleproduct() {
  const { id } = useParams();

  return (
    <CartProvider>
      <Navbar />
      <ProductDetail key={id} />
      <Footer />
    </CartProvider>
  );
}

export default AllSingleproduct;
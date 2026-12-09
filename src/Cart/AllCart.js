import { CartProvider } from "react-use-cart";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import CartView from "./CartView";

export default function AllCart() {
  return (
    <CartProvider>
      <Navbar />
      <CartView />
      <Footer />
    </CartProvider>
  );
}
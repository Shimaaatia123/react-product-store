import { CartProvider } from "react-use-cart";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import AboutView from "./AboutView";

export default function AllAbout() {
  return (
    <CartProvider>
      <Navbar />
      <AboutView />
      <Footer />
    </CartProvider>
  );
}
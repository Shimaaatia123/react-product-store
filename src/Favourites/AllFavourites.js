import { CartProvider } from "react-use-cart";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";
import FavouritesView from "./FavouritesView";

export default function AllFavourites() {
  return (
    <CartProvider>
      <Navbar />
      <FavouritesView />
      <Footer />
    </CartProvider>
  );
}
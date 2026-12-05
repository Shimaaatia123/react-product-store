import { CartProvider } from "react-use-cart";
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import Banner from "./Home/Banner";
import Popular from "./Home/Popular";
import Recent from "./Home/Recent";

function App() {
  return (
    <CartProvider className="App">
     <Navbar/>
     <Banner/>
     <Popular/>
     <Recent/>
     <Footer/>
    </CartProvider>
  );
}

export default App;

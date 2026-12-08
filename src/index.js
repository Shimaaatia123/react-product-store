import { createRoot } from "react-dom/client";
import {createBrowserRouter,RouterProvider,Navigate,} from "react-router-dom";
import App from "./App";
import { AllData } from "./Data/AllData";
import AllCategory from "./Category/AllCategory";
import AllContact from "./ContactUs/AllContact";
import AllSingleProduct from "./SingleProduct/AllSingleProduct";
import AllShopping from "./Shopping/AllShopping";
import AllCart from "./Cart/AllCart";
import AllFavourites from "./Favourites/AllFavourites";
import AllAbout from "./About/AllAbout";
import ScrollToTop from "react-scroll-to-top";


const router = createBrowserRouter([
  {
    path: "/",
    element:<App/>,
  },
  {
    path: "Category",
    element: <AllCategory/>,
  },
  {
    path: "ContactUs",
    element: <AllContact/>,
  },
  {
    path: "Products",
    element: <Navigate to="/Shopping" replace />,
  },
  {
    path: "singleproduct/:id",
    element: <AllSingleProduct/>,
  },
  {
    path: "Shopping",
    element: <AllShopping/>,
  },
  {
    path: "Cart",
    element: <AllCart/>,
  },
  {
    path: "Favourites",
    element: <AllFavourites/>,
  },
  {
    path: "About",
    element: <AllAbout/>,
  },
]);

createRoot(document.getElementById("root")).render(
  <AllData>
  <RouterProvider router={router} />
  <ScrollToTop
  smooth
  top={400}
  color="#fff"
  width="18"
  height="18"
  style={{
    right: 20,
    bottom: 20,
    width: 46,
    height: 46,
    borderRadius: 14,
    background: "linear-gradient(135deg, #5b3df5, #2ed3b7)",
    boxShadow: "0 10px 28px rgba(91, 61, 245, 0.4)",
    zIndex: 900,
  }}
/>
  </AllData>
);
import { createRoot } from "react-dom/client";
import {createBrowserRouter,RouterProvider,} from "react-router-dom";
import App from "./App";
import { AllData } from "./Data/AllData";
import AllCategory from "./Category/AllCategory";
import AllListing from "./Listing/AllListing";
import AllContact from "./ContactUs/AllContact";
import AllProducts from "./Products/AllProducts";
import AllSingleProduct from "./SingleProduct/AllSingleProduct";
import AllShopping from "./Shopping/AllShopping";
import AllCart from "./Cart/AllCart";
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
    path: "Listing",
    element: <AllListing/>,
  },
  {
    path: "ContactUs",
    element: <AllContact/>,
  },
  {
    path: "Products",
    element: <AllProducts/>,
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
 

  
]);

createRoot(document.getElementById("root")).render(
  <AllData>
  <RouterProvider router={router} />
  <ScrollToTop smooth
  viewBox="0 0 640 640"
  svgPath="M342.6 73.4C330.1 60.9 309.8 60.9 297.3 73.4L169.3 201.4C156.8 213.9 156.8 234.2 169.3 246.7C181.8 259.2 202.1 259.2 214.6 246.7L288 173.3L288 384C288 401.7 302.3 416 320 416C337.7 416 352 401.7 352 384L352 173.3L425.4 246.7C437.9 259.2 458.2 259.2 470.7 246.7C483.2 234.2 483.2 213.9 470.7 201.4L342.7 73.4zM160 416C160 398.3 145.7 384 128 384C110.3 384 96 398.3 96 416L96 480C96 533 139 576 192 576L448 576C501 576 544 533 544 480L544 416C544 398.3 529.7 384 512 384C494.3 384 480 398.3 480 416L480 480C480 497.7 465.7 512 448 512L192 512C174.3 512 160 497.7 160 480L160 416z"
  color="#00f"
  style={{backgroundColor : "#68e0cc"}} 
 />
  </AllData>
);


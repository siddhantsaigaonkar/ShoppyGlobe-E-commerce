import { createBrowserRouter } from "react-router-dom";

import { lazy } from "react";

const Layout = lazy(()=> import("../layouts/Layout") )
const Home = lazy(() => import("../pages/Home"));
const ProductDetail = lazy(() => import("../pages/ProductDetail"));
const Cart = lazy(() => import("../pages/Cart"));
const Checkout = lazy(() => import("../pages/Checkout"));
const NotFound = lazy(() => import("../pages/NotFound"));
const AboutUS = lazy(() => import("../pages/AboutUS"));
const CategoryProducts = lazy(() => import("../pages/CategoryProducts"));
const Wishlist = lazy(() => import("../pages/Wishlist"));
const AllProduct = lazy(() => import("../pages/AllProduct"));


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "category/:categoryName",
        element: <CategoryProducts />,
      },
      {
        path: "product/:id",
        element: <ProductDetail />,
      },
      {
        path: "about-us",
        element: <AboutUS />,
      },
      {
        path: "cart",
        element: <Cart />,
      },
      {
        path: "checkout",
        element: <Checkout />,
      },
      {
        path: "Wishlist",
        element: <Wishlist />,
      },
      {
        path: "all-products",
        element: <AllProduct />,
      },
    ],
  },
]);

export default router;

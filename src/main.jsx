import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import ErrorPage from "./pages/ErrorPage";
import HomePage from "./pages/HomePage";
import { action as cartAction } from "./components/ProductCard";
import ShopPage, { loader as productsLoader } from "./pages/ShopPage";
import ShoopingCartPage, {
  loader as cartLoader,
} from "./pages/ShoppinCartPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        errorElement: <ErrorPage />,
        children: [
          {
            index: true,
            element: <HomePage />,
          },
          {
            path: "shop",
            element: <ShopPage />,
            loader: productsLoader,
            action: cartAction,
          },
          {
            path: "cart",
            element: <ShoopingCartPage />,
            loader: cartLoader,
          },
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

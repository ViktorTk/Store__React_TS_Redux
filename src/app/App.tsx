import { useEffect } from "react";
import { useAppSelector } from "./store";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { fSetLocalStorageCartProducts } from "../data/locaStorage/localStorageCartProducts";
import Root from "./Root";
import WelcomeScreen from "../pages/WelcomeScreen";
import ProductsPage from "../pages/ProductsPage";
import DetailsOfProduct from "../pages/DetailsOfProduct";
import ErrorPage from "../pages/ErrorPage";
import "./App.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,

    children: [
      { index: true, element: <WelcomeScreen /> },
      {
        path: "/products",
        element: <ProductsPage />,
      },
      {
        path: "/products/:productID",
        element: <DetailsOfProduct />,
      },
    ],
    errorElement: <ErrorPage />,
  },
]);

function App() {
  const cart = useAppSelector((state) => state.cart);

  useEffect(() => {
    fSetLocalStorageCartProducts(cart);
  }, [cart]);

  return <RouterProvider router={router} />;
}

export default App;

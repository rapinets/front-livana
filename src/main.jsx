// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router-dom";
import { router } from "./app/router/router.jsx";
import { Provider } from "react-redux";
import { store } from "./app/store/store.js";
import { AppInit } from "./app/init/AppInit";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <AppInit />
    <RouterProvider router={router} />
  </Provider>,
);

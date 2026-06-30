import { createBrowserRouter } from "react-router-dom";
import {
  appRouterMainRoutes,
  appRouterSecondRoutes,
  appRouterAdminRoutes,
} from "./appRouterRoutes";
import { Mutex } from "async-mutex";
import { authCheckLoader } from "./authCheckLoader";

import MainLayout from "@/widgets/MainLayout/MainLayout";
import SecondLayout from "@/widgets/SecondLayout/SecondLayout";
import GlobalErrorPage from "@/pages/GlobalErrorPage";
import AdminLayout from "@/widgets/AdminLayout/AdminLayout";

// Глобальний м'ютекс для запобігання конкурентним запитам оновлення
const refreshMutex = new Mutex();
// Лоадер для перевірки автентифікації та ролей користувача
const authLoader = authCheckLoader({
  refreshMutex,
});

// console.log("---appRouterRoutes", appRouterRoutes);

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    // loader: ()=>authLoader,
    errorElement: <GlobalErrorPage />,
    children: appRouterMainRoutes.map((route) => ({
      ...route,
      loader: () => authLoader(route),
    })),
  },
  {
    Component: SecondLayout,
    errorElement: <GlobalErrorPage />,
    children: appRouterSecondRoutes.map((route) => ({
      ...route,
      loader: () => authLoader(route),
    })),
  },
  {
    Component: AdminLayout,
    errorElement: <GlobalErrorPage />,
    children: appRouterAdminRoutes.map((route) => ({
      ...route,
      loader: () => authLoader(route),
    })),
  },
  {
    path: "*",
    element: <GlobalErrorPage />,
  },
]);

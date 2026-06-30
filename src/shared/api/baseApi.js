import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { setCredentials, logout } from "@/features/auth/api/authSlice";
import { apiRoutes } from "../config/routes/apiRoutes";
import { frontSecondRoutes } from "../config/routes/frontRoutes";
import { API_BASE_URL } from "@/shared/config/apiUrls";
// import { Mutex } from "async-mutex";

// const mutex = new Mutex();

// "http://localhost:3000/api/v1"

// "https://livana-1.onrender.com/api/v1"

const baseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = getState().auth?.accessToken;
    const authState = getState().auth;

    if (import.meta.env.VITE_API_LOG === "true") {
      console.debug("[API] Auth State:", {
        user: authState?.user,
        token: token ? "present" : "missing",
      });
    }

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
      if (import.meta.env.VITE_API_LOG === "true") {
        console.debug("[API] Authorization header set");
      }
    } else {
      if (import.meta.env.VITE_API_LOG === "true") {
        console.warn(
          "[API] No token available, request will be unauthenticated",
        );
      }
    }
    return headers;
  },
});

export const baseQueryWithReauth = async (args, api, extraOptions) => {
  const API_LOG = import.meta.env.VITE_API_LOG === "true";

  if (API_LOG) {
    console.debug("[API] Request:", {
      method: args.method || "GET",
      url: args.url,
      token: api.getState().auth?.accessToken ? "present" : "missing",
    });
  }

  // await mutex.waitForUnlock();

  // let result = await baseQuery(args, api, extraOptions);

  // if (result?.error?.status === 401) {
  //   if (!mutex.isLocked()) {
  //     const release = await mutex.acquire();

  //     try {
  //       const refreshResult = await baseQuery(
  //         {
  //           url: apiRoutes.auth.refresh,
  //           method: "POST",
  //           credentials: "include",
  //         },
  //         api,
  //         extraOptions,
  //       );

  //       if (refreshResult.data) {
  //         api.dispatch(setCredentials(refreshResult.data));

  //         // повторюємо original request
  //         result = await baseQuery(args, api, extraOptions);
  //       } else {
  //         api.dispatch(logout());
  //       }
  //     } finally {
  //       release();
  //     }
  //   } else {
  //     // якщо refresh уже виконується — чекати
  //     await mutex.waitForUnlock();

  //     result = await baseQuery(args, api, extraOptions);
  //   }
  // }

  let result = await baseQuery(args, api, extraOptions);

  if (result?.error?.status === 401 && extraOptions) {
    // Access token закінчився, пробуємо оновити

    const refreshResult = await baseQuery(
      { url: apiRoutes.auth.refresh, method: "POST" },
      api,
      extraOptions,
    );

    if (refreshResult.data) {
      // Оновлюємо токен у state
      api.dispatch(setCredentials(refreshResult.data));
      // Повторюємо оригінальний запит з новим токеном
      result = await baseQuery(args, api, extraOptions);
    } else {
      // Оновлення токена не вдалось — логаут
      api.dispatch(logout());
      window.location.href = frontSecondRoutes.pages.LoginPage.navigationPath; // Перенаправлення
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["User", "Product", "Cart"],
  endpoints: () => ({}),
});

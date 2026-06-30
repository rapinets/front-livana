import { baseApi } from "@/shared/api/baseApi";
import { apiRoutes } from "@/shared/config/routes/apiRoutes";

export const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    signup: build.mutation({
      query: (userData) => ({
        url: apiRoutes.auth.signup,
        method: "POST",
        body: userData,
      }),
      transformResponse: (response) => {
        try {
          console.debug("[authApi] Signup response raw:", response);
          let user = null;
          let accessToken = null;

          if (response?.user !== undefined) {
            user = response.user;
            accessToken = response.accessToken || response.token;
          } else if (response?.data?.user !== undefined) {
            user = response.data.user;
            accessToken = response.data.accessToken || response.data.token;
          } else if (Array.isArray(response) && response[0]) {
            user = response[0].user;
            accessToken = response[0].accessToken || response[0].token;
          }

          const normalized = { user, accessToken };
          console.debug("[authApi] Signup normalized:", normalized);
          return normalized;
        } catch (err) {
          console.error("[authApi] Signup transformResponse error:", err);
          return { user: null, accessToken: null };
        }
      },
    }),
    login: build.mutation({
      query: (credentials) => ({
        url: apiRoutes.auth.login,
        method: "POST",
        body: credentials,
      }),
      transformResponse: (response) => {
        try {
          console.debug("[authApi] Login response raw:", response);
          console.debug("[authApi] Response type:", typeof response);
          console.debug(
            "[authApi] Response keys:",
            Object.keys(response || {}),
          );

          // Try multiple possible response structures
          let user = null;
          let accessToken = null;

          if (response?.user !== undefined) {
            user = response.user;
            accessToken = response.accessToken || response.token;
          } else if (response?.data?.user !== undefined) {
            user = response.data.user;
            accessToken = response.data.accessToken || response.data.token;
          } else if (Array.isArray(response) && response[0]) {
            user = response[0].user;
            accessToken = response[0].accessToken || response[0].token;
          }

          const normalized = { user, accessToken };
          console.debug("[authApi] Login normalized:", normalized);
          return normalized;
        } catch (err) {
          console.error("[authApi] Login transformResponse error:", err);
          return { user: null, accessToken: null };
        }
      },
    }),
    logout: build.mutation({
      query: () => ({
        url: apiRoutes.auth.logout,
        method: "POST",
      }),
    }),
    refresh: build.mutation({
      query: () => ({
        url: apiRoutes.auth.refresh,
        method: "POST",
      }),
      transformResponse: (response) => {
        try {
          console.debug("[authApi] Refresh response raw:", response);
          let user = null;
          let accessToken = null;

          if (response?.user !== undefined) {
            user = response.user;
            accessToken = response.accessToken || response.token;
          } else if (response?.data?.user !== undefined) {
            user = response.data.user;
            accessToken = response.data.accessToken || response.data.token;
          } else if (Array.isArray(response) && response[0]) {
            user = response[0].user;
            accessToken = response[0].accessToken || response[0].token;
          }

          const normalized = { user, accessToken };
          console.debug("[authApi] Refresh normalized:", normalized);
          return normalized;
        } catch (err) {
          console.error("[authApi] Refresh transformResponse error:", err);
          return { user: null, accessToken: null };
        }
      },
    }),
  }),
});

export const {
  useLoginMutation,
  useLogoutMutation,
  useRefreshMutation,
  useSignupMutation,
} = authApi;

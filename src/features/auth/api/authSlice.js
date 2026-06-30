import { createSlice, isAnyOf } from "@reduxjs/toolkit";

const initialState = {
  user: null,
  accessToken: null,

  loading: true,
  error: null,
};
import { authApi } from "./authApi";

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials(state, action) {
      state.user = action.payload.user ?? state.user;
      state.accessToken = action.payload.accessToken ?? state.accessToken;
    },

    logout(state) {
      state.user = null;
      state.accessToken = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(
        isAnyOf(
          authApi.endpoints.signup.matchPending,
          authApi.endpoints.login.matchPending,
          authApi.endpoints.logout.matchPending,
          authApi.endpoints.refresh.matchPending,
        ),
        (state) => {
          state.loading = true;
          state.error = null;
        },
      )
      .addMatcher(
        isAnyOf(
          authApi.endpoints.signup.matchFulfilled,
          authApi.endpoints.login.matchFulfilled,
          authApi.endpoints.refresh.matchFulfilled,
        ),
        (state, action) => {
          console.debug("[authSlice] Fulfilled matcher triggered", {
            payload: action.payload,
          });
          state.user = action.payload.user ?? state.user;
          state.accessToken = action.payload.accessToken ?? state.accessToken;
          state.loading = false;
          console.debug("[authSlice] State updated:", {
            user: state.user,
            token: state.accessToken ? "present" : "missing",
          });
        },
      )
      .addMatcher(
        isAnyOf(
          authApi.endpoints.signup.matchRejected,
          authApi.endpoints.login.matchRejected,
          authApi.endpoints.refresh.matchRejected,
          authApi.endpoints.logout.matchRejected,
        ),
        (state, action) => {
          state.user = null;
          state.accessToken = null;
          state.loading = false;
          state.error = action.error;
        },
      )

      .addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
        state.user = null;
        state.accessToken = null;
        state.loading = false;
      });
  },
});

export const { setCredentials, logout } = authSlice.actions;

export const selectAuthUser = (state) => state.auth.user;
export const selectAccessToken = (state) => state.auth.accessToken;

export default authSlice.reducer;

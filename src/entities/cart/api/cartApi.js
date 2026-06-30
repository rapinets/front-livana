import { baseApi } from "@/shared/api/baseApi";
import { apiRoutes } from "@/shared/config/routes/apiRoutes";

export const cartApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getCartDetails: build.query({
      query: () => ({
        url: apiRoutes.cart.details,
      }),
      providesTags: ["Cart"],
    }),
    addProductToCart: build.mutation({
      query: (product) => ({
        url: apiRoutes.cart.addProduct,

        method: "POST",
        body: product,
      }),
      invalidatesTags: ["Cart"],
    }),
    updateCartItemAmount: build.mutation({
      query: (payload) => ({
        url: apiRoutes.cart.updateAmount,
        method: "PUT",
        body: payload,
      }),
      invalidatesTags: ["Cart"],
    }),
    removeProductFromCart: build.mutation({
      query: (productId) => ({
        url: apiRoutes.cart.remove,
        method: "DELETE",
        body: { productId },
      }),
      invalidatesTags: ["Cart"],
    }),
  }),
});

export const {
  useGetCartDetailsQuery,
  useAddProductToCartMutation,
  useUpdateCartItemAmountMutation,
  useRemoveProductFromCartMutation,
} = cartApi;

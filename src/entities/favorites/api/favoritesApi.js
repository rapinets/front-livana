import { baseApi } from "@/shared/api/baseApi";
import { apiRoutes } from "@/shared/config/routes/apiRoutes";

export const favoritesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getFavoritesList: build.query({
      query: () => ({
        url: apiRoutes.favorites.list,
      }),
      providesTags: ["Favorites"],
    }),
    addFavorite: build.mutation({
      query: (product) => ({
        url: apiRoutes.favorites.add,
        method: "POST",
        body: product,
      }),
      invalidatesTags: ["Favorites"],
    }),
    removeFavorite: build.mutation({
      query: (productId) => ({
        url: apiRoutes.favorites.remove,
        method: "DELETE",
        body: { productId },
      }),
      invalidatesTags: ["Favorites"],
    }),
  }),
});

export const {
  useGetFavoritesListQuery,
  useAddFavoriteMutation,
  useRemoveFavoriteMutation,
} = favoritesApi;

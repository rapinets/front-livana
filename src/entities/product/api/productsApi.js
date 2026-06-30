import { baseApi } from "@/shared/api/baseApi";
import { apiRoutes } from "@/shared/config/routes/apiRoutes";

export const productApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    getProducts: build.query({
      query: (params = {}) => {
        const { filters = {}, projection = null, populateFields = [] } = params;
        return {
          url: apiRoutes.products.list,
          params: {
            ...filters,
            ...(projection && { projection: JSON.stringify(projection) }),
            ...(populateFields.length && {
              populate: populateFields.join(","),
            }),
          },
        };
      },
      providesTags: ["Product"],
    }),

    getLastByCategory: build.query({
      query: () => ({
        url: apiRoutes.products.getLastByCategory,
      }),
      providesTags: ["Product"],
    }),

    getByCategoryId: build.query({
      query: () => ({
        url: apiRoutes.products.getByCategoryId,
      }),
      providesTags: ["Product"],
    }),

    getById: build.query({
      query: (id) => ({
        url: apiRoutes.products.getById(id),
      }),
      transformResponse: (response) => {
        return response.data || response.product || response;
      },
      providesTags: ["Product"],
    }),

    createProduct: build.mutation({
      query: (productData) => ({
        url: apiRoutes.products.create,
        method: "POST",
        body: productData,
      }),
      invalidatesTags: ["Product"],
    }),

    updateProduct: build.mutation({
      query: ({ id, ...patch }) => ({
        url: apiRoutes.products.update(id),
        method: "PUT",
        body: patch,
      }),
      invalidatesTags: ["Product"],
    }),

    deleteProduct: build.mutation({
      query: (id) => ({
        url: apiRoutes.products.delete(id),
        method: "DELETE",
      }),
      invalidatesTags: ["Product"],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetLastByCategoryQuery,
  useGetByCategoryIdQuery,
  useGetByIdQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productApi;

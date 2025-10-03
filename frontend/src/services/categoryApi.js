// src/services/usersApi.js
import { api } from "./api";

export const categoryApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getAllCategory: builder.mutation({
      query: (body) => ({
        url: `/category/getAll`,
        method: "POST",
        body: body,
      }),
    }),
    addCategory: builder.mutation({
      query: (body) => ({
        url: `/category/add`,
        method: "POST",
        body: body,
      }),
    }),
    getCategoryById: builder.query({
      query: (id) => ({
        url: `/category/getById/${id}`,
        method: "GET",
      }),
    }),
    updateCategory: builder.mutation({
      query: ({ id, body }) => ({
        url: `/category/update/${id}`,
        method: "PUT",
        body,
      }),
    }),
    deActivateCategory: builder.mutation({
      query: (id) => ({
        url: `/category/deActivate/${id}`,
        method: "PATCH",
      }),
    }),
    activateCategory: builder.mutation({
      query: (id) => ({
        url: `/category/activate/${id}`,
        method: "PATCH",
      }),
    }),
  }),
});

export const {
  useGetAllCategoryMutation,
  useAddCategoryMutation,
  useGetCategoryByIdQuery,
  useUpdateCategoryMutation,
  useDeActivateCategoryMutation,
  useActivateCategoryMutation,
} = categoryApi;

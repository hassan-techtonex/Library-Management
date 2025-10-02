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
  }),
});

export const { useGetAllCategoryMutation } = categoryApi;

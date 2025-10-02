// src/services/usersApi.js
import { api } from "./api";

export const usersApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getCategory: builder.query({
      query: () => "/category/getAllActive",
      providesTags: ["activeCategory"],
    }),
    getBookById: builder.query({
      query: (id) => `/book/getById/${id}`,
      providesTags: ["activeCategory"],
    }),
    addBook: builder.mutation({
      query: (body) => ({
        url: `/book/add`,
        method: "POST",
        body: body,
        // credentials: "include",
      }),
    }),
    updateBook: builder.mutation({
      query: ({ id, body }) => ({
        url: `/book/updateBook/${id}`,
        method: "PUT",
        body,
      }),
    }),
    getBooks: builder.mutation({
      query: (body) => ({
        url: `/book/getAll`,
        method: "POST",
        body: body,
      }),
    }),
    deActivateBook: builder.mutation({
      query: (id) => ({
        url: `/book/deActivateBook/${id}`,
        method: "PUT",
      }),
    }),
    activateBook: builder.mutation({
      query: (id) => ({
        url: `/book/activateBook/${id}`,
        method: "PUT",
      }),
    }),
    signUpUser: builder.mutation({
      query: (newUser) => ({
        url: "/user/addUser",
        method: "POST",
        body: newUser,
      }),
      invalidatesTags: ["User"],
    }),
    loginUser: builder.mutation({
      query: (newUser) => ({
        url: "/user/login",
        method: "POST",
        body: newUser,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useSignUpUserMutation,
  useLoginUserMutation,
  useGetCategoryQuery,
  useAddBookMutation,
  useGetBooksMutation,
  useGetBookByIdQuery,
  useUpdateBookMutation,
  useDeActivateBookMutation,
  useActivateBookMutation,
} = usersApi;

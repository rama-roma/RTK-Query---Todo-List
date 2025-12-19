import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const todos = createApi({
  reducerPath: "todosApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://to-dos-api.softclub.tj/api/",
  }),
  tagTypes: ["Todos"],
  endpoints: (builder) => ({
    getUser: builder.query({
      query: () => "to-dos",
      providesTags: ["Todos"],
    }),
    getById: builder.query({
      query: (id) => `to-dos/${id}`,
      providesTags: ["Todos"],
    }),
    deleteUser: builder.mutation({
      query: (id) => ({ url: `to-dos/?id=${id}`, method: "DELETE" }),
      invalidatesTags: ["Todos"],
    }),
    deleteImage: builder.mutation({
      query: (id) => ({
        url: `to-dos/images/${id}`,
        method: "DELETE",
       }),
      invalidatesTags: ["Todos"],
    }),
    addUser: builder.mutation({
      query: (formData) => ({
        url: "to-dos",
        method: "POST",
        body: formData,
      }),
      invalidatesTags: ["Todos"],
    }),
    addImage: builder.mutation({
      query: (obj) => ({
        url: `to-dos/${obj.id}/images`,
        method: "POST",
        headers: {"Content-Type":"multipart/form-data"},
        body: obj.formData
      }),
      invalidatesTags: ["Todos"]
    }),
    editUser: builder.mutation({
      query: (user) => ({
        url: "to-dos",
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      }),
      invalidatesTags: ["Todos"],
    }),
    toggleStatus: builder.mutation({
      query: ({ id, currentStatus }) => ({
        url: `https://to-dos-api.softclub.tj/completed?id=${id}`,
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: { id, status: !currentStatus },
      }),
      invalidatesTags: ["Todos"],
    }),
  }),
});

export const {
  useGetUserQuery,
  useDeleteUserMutation,
  useAddUserMutation,
  useEditUserMutation,
  useGetByIdQuery,
  useToggleStatusMutation,
  useDeleteImageMutation,
  useAddImageMutation
} = todos;

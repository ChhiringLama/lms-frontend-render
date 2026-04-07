import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { userLoggedIn, userLoggedOut } from "../authSlice";

const BASE_USER_API = `${import.meta.env.VITE_API_URL}/api/v1/user/`;

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_USER_API,
    credentials: "include", //Sends cookies like JWT and others to the backend along with request
  }),
  tagTypes: ["Activity", "User"],
  endpoints: (builder) => ({
    //Function
    registerUser: builder.mutation({
      //mutation to post data
      query: (inputData) => ({
        url: "register", //->  ${import.meta.env.VITE_API_URL}/api/v1/user/register
        method: "POST",
        body: inputData,
      }),
    }),
    loginUser: builder.mutation({
      // mutation because login is still post method

      query: (inputData) => ({
        url: "login",
        method: "POST",
        body: inputData,
      }),
      //   async onQueryStarted(arg, { queryFulfilled, dispatch }) {
      async onQueryStarted(_, { queryFulfilled, dispatch }) {
        try {
          const result = await queryFulfilled;
          dispatch(
            userLoggedIn({ user: result.data.user, isAuthenticated: true }),
          );
        } catch (error) {
          console.log(error);
        }
      },
    }),
    loadUser: builder.query({
      query: () => ({
        url: "profile",
        method: "GET",
      }),
      providesTags: ["User"],
      async onQueryStarted(_, { queryFulfilled, dispatch }) {
        try {
          const result = await queryFulfilled;
          dispatch(
            userLoggedIn({ user: result.data.user, isAuthenticated: true }),
          );
        } catch (error) {
          console.log(error);
        }
      },
    }),
    updateUser: builder.mutation({
      query: (formData) => ({
        url: "profile/update",
        method: "PUT",
        body: formData,
      }),
      invalidatesTags: ["User"],
    }),
    logoutUser: builder.mutation({
      query: () => ({
        url: "logout",
        method: "GET",
      }),
      //eslint-disable-next-line
      async onQueryStarted(_, { queryFulfilled, dispatch }) {
        try {
          dispatch(userLoggedOut());
        } catch (error) {
          console.log(error);
        }
      },
    }),
    pushActivity: builder.mutation({
      query: (actionBody) => ({
        url: "/create-activity",
        method: "POST",
        body: actionBody,
      }),
      invalidatesTags: ["Activity"],
    }),
    getActivity: builder.query({
      query: () => ({
        url: `/get-activity`,
        method: "GET",
      }),
      providesTags: ["Activity"],
    }),
    // verifyUser: builder.mutation({
    //   query: (code) => ({
    //     url: `/verify-user`,
    //     method: "POST",
    //     body: { code },
    //   }),
    //   invalidatesTags: ["User"],
    // }),
    getAlarmStatus: builder.query({
      query: () => ({
        url: `/get-alarm-status`,
        method: "GET",
      }),
      providesTags: ["Activity"],
    }),
  }),
});

export const {
  useRegisterUserMutation,
  useLoginUserMutation,
  useLoadUserQuery,
  useUpdateUserMutation,
  usePushActivityMutation,
  useGetActivityQuery,
  useLogoutUserMutation,
  // useVerifyUserMutation,
  useGetAlarmStatusQuery,
} = authApi;

import baseApi from "./baseApi";

export const userApi = baseApi.injectEndpoints({
    endpoints: (builder) => ({
        loginUser: builder.mutation({
            query: (body) => ({
                url: "/auth/login",
                method: "POST",
                body: body
            }),
            invalidatesTags: ["User"],
        }),
        getUsers: builder.query({
            query: () => "/users",
            providesTags: ["User"],
        }),
        registerUser: builder.mutation({
            query: (newUser) => ({
                url: "/users/register",
                method: "POST",
                body: newUser,
            }),
            invalidatesTags: ["User"],
        }),
        forgetPassword: builder.mutation({
            query: (body) => ({
                url: "/auth/forget-password",
                method: "POST",
                body: body
            }),
        }),
        verifyOtp: builder.mutation({
            query: (body) => ({
                url: "/otp/verify-otp",
                method: "POST",
                body: body
            }),
        }),
        resendOtp: builder.mutation({
            query: (body) => ({
                url: "/otp/resend-otp",
                method: "POST",
                body: body
            }),
        })
    }),
});

export const { useLoginUserMutation, useGetUsersQuery, useRegisterUserMutation, useForgetPasswordMutation ,useVerifyOtpMutation, useResendOtpMutation } = userApi;

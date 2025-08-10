import baseApi from "./baseApi";

export const questionApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getQuestions: builder.query({
      query: () => "/questions",
      providesTags: ["Question"],
    }),
    createQuestion: builder.mutation({
      query: (data) => ({
        url: "/questions",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Question"],
    }),
  }),
});

export const { useGetQuestionsQuery, useCreateQuestionMutation } = questionApi;

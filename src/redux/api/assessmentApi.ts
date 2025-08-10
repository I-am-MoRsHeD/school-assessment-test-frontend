import baseApi from "./baseApi";

export const assessmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAssessments: builder.query({
      query: () => "/assessments",
      providesTags: ["Assessment"],
    }),
    createAssessment: builder.mutation({
      query: (data) => ({
        url: "/assessments",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Assessment"],
    }),
  }),
});

export const { useGetAssessmentsQuery, useCreateAssessmentMutation } = assessmentApi;

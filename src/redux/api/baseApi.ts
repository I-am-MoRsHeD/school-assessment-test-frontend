import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";



const baseApi = createApi({
    reducerPath: 'School Assessment Test APIs',
    baseQuery: fetchBaseQuery({
        baseUrl: `${process.env.NEXT_PUBLIC_API_URL}`
    }),
    tagTypes: ['User', 'Question', 'Assessment'],
    endpoints: (builder) => ({
    }),
});

export default baseApi;
import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const productApi = createApi({
	reducerPath: "productApi",
	baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:4001" }),
	endpoints: (builder) => ({
		getAllProducts: builder.query({
			query: () => "/getProducts",
		}),
	}),
});

export const { useGetAllProductsQuery } = productApi;

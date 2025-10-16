import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const paymentDataSlice = createApi({
	reducerPath: "paymentDataSlice",
	baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:4001" }),
	endpoints: (builder) => ({
		addToPayment: builder.mutation({
			query: (products) => ({
				url: "/create-checkout-session",
				method: "POST",
				body: { products },
			}),
		}),
	}),
});

export const { useAddToPaymentMutation } = paymentDataSlice;

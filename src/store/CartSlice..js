import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const cartApi = createApi({
	reducerPath: "cartApi",
	baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:4001" }),
	tagTypes: ["Products"],
	endpoints: (builder) => ({
		getCartItems: builder.query({
			query: () => "/getCartProducts",
			providesTags: ["Products"],
		}),
		addToCart: builder.mutation({
			query: (product) => ({
				url: "/addToCartProduct",
				method: "POST",
				body: product,
			}),
			invalidatesTags: ["Products"],
		}),
		removeFromCart: builder.mutation({
			query: (RealId) => ({
				url: `/removeFromCart/${RealId}`,
				method: "Delete",
			}),
			invalidatesTags: ["Products"],
		}),
	}),
});

export const {
	useGetCartItemsQuery,
	useAddToCartMutation,
	useRemoveFromCartMutation,
} = cartApi;

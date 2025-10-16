import { configureStore } from "@reduxjs/toolkit";
import { productApi } from "./productSlice";
import { cartApi } from "./CartSlice.";
import { paymentDataSlice } from "./paymentDataSlice";

const ProductStore = configureStore({
	reducer: {
		[productApi.reducerPath]: productApi.reducer,
		[cartApi.reducerPath]: cartApi.reducer,
		[paymentDataSlice.reducerPath]: paymentDataSlice.reducer,
	},
	// Middleware for the cart API
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware().concat(
			productApi.middleware,
			cartApi.middleware,
			paymentDataSlice.middleware
		),
});

export default ProductStore;

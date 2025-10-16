import { RouterProvider, createBrowserRouter, ScrollRestoration } from "react-router-dom";
import "./App.css";
import Shop from "./components/Home/Shop";
import ShopCategory from "./routes/ShopCategory";
import Product from "./routes/Product";
import Auth from "./routes/Auth";
import Cart from "./routes/Cart";
import Layout from "./routes/Layout";

import women_banner from "./assets/banner_women.png";
import mens_banner from "./assets/banner_mens.png";
import kids_banner from "./assets/banner_kids.png";
import { Success } from "./routes/success";
import { Cancel } from "./routes/cancel";

const router = createBrowserRouter([
	{
		path: "/",
		element: <Layout />,
		children: [
			{
				path: "/",
				element: <Shop />,
			},
			{
				path: "/men",
				element: <ShopCategory category="men" banner={mens_banner} />,
			},
			{
				path: "/women",
				element: <ShopCategory category="women" banner={women_banner} />,
			},
			{
				path: "/kids",
				element: <ShopCategory category="kid" banner={kids_banner} />,
			},
		],
	},

	//? It's workings
	{
		path: "/product",
		element: <Product />,
		children: [
			{
				path: ":productId",
				element: <Product />,
			},
		],
	},

	//! It's not working
	// { path: "/product:productId", element: <Product /> },

	{
		path: "/cart",
		element: <Cart />,
	},
	{
		path: "/Login",
		element: <Auth />,
	},
	{
		path: "/success",
		element: <Success />
	},
	{
		path: "/cancel",
		element: <Cancel />
	}
]);

function App() {
	return (
		<>
			<RouterProvider router={router} />
		</>
	);
}

export default App;

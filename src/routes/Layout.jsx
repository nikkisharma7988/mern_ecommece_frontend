import { Outlet, ScrollRestoration } from "react-router-dom";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const Layout = () => {

	return (
		<>
			<Navbar />
			<Outlet />
			<Footer />
			<ScrollRestoration />
		</>
	);
};

export default Layout;

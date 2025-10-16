import { useSelector } from "react-redux";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import ProductDetailDisplay from "../components/ProductDetailDisplay/ProductDetailDisplay";
import { useParams } from "react-router";
import { ScrollRestoration } from 'react-router-dom';

const Product = () => {
	const { productId } = useParams();

	return (
		<>
			<Navbar />
			<ProductDetailDisplay productId={productId} />
			<Footer />
			<ScrollRestoration />
		</>
	);
};

export default Product;

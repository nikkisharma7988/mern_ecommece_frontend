import { Outlet } from "react-router";
import Hero from "../Hero/Hero";
import Popular from "../Popular/Popular";
import Offer from "../Offer/Offer";
import NewCollection from "../NewCollection/NewCollection";
import NewsLetter from "../NewsLetter/NewsLetter";

const Shop = () => {
	return (
		<>
			<Hero />
			<Popular />
			<Offer />
			<NewCollection />
			<NewsLetter />
		</>
	);
};

export default Shop;

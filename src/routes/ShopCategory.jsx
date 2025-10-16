import { useState } from "react";

import {
	FaFilter,
	FaChevronDown,
	FaShoppingCart,
	FaHeart,
	FaEye,
	FaStar,
	FaArrowRight,
} from "react-icons/fa";
import "./css/shopCategory.css";
import { Link } from "react-router";
import { useAddToCartMutation } from "../store/CartSlice.";
import { useGetAllProductsQuery } from "../store/productSlice";
import Loader from "../components/loader";

const ShopCategory = ({ category, banner }) => {

	let products;
	const { data, isError, isSuccess, isLoading } = useGetAllProductsQuery()
	if (data) {
		products = data.products;
	}
	const [sortBy, setSortBy] = useState("default");
	const [showSortDropdown, setShowSortDropdown] = useState(false);
	const [favorites, setFavorites] = useState(new Set());

	const handleSortChange = (sortOption) => {
		setSortBy(sortOption);
		setShowSortDropdown(false);
	};

	const [addToCart] = useAddToCartMutation()
	const addItemToServer = (id, name, image, category, new_price, old_price, quantity, size, color) => {
		const product = {
			id, name, image, category, new_price, old_price, quantity, size, color
		}
		addToCart(product).then((res) => console.log(res.data.name))
	};

	if (isLoading) {
		return <Loader />
	}
	if (isSuccess) {
		const reqProducts = products.filter(
			(product) => product.category === category
		)

		const toggleFavorite = (productId) => {
			const newFavorites = new Set(favorites);
			if (newFavorites.has(productId)) {
				newFavorites.delete(productId);
			} else {
				newFavorites.add(productId);
			}
			setFavorites(newFavorites);
		};

		const sortedProducts = [...reqProducts].sort((a, b) => {
			switch (sortBy) {
				case "price-low":
					return a.new_price - b.new_price;
				case "price-high":
					return b.new_price - a.new_price;
				case "name":
					return a.name.localeCompare(b.name);
				default:
					return 0;
			}
		});

		return (
			<div className="shop-category">
				<div className="banner-container">
					<img
						className="category-banner"
						src={banner}
						alt={`${category} banner`}
					/>
					<div className="banner-overlay">
						<h1 className="category-title">{category.toUpperCase()}</h1>
						<p className="category-subtitle">Discover our latest collection</p>
					</div>
				</div>

				<div className="shop-container">
					<div className="shop-header">
						<div className="results-info">
							<span className="results-count">
								Showing {sortedProducts.length} products
							</span>
						</div>

						<div className="shop-controls">
							<div className="sort-dropdown">
								<button
									className="sort-btn"
									onClick={() => setShowSortDropdown(!showSortDropdown)}
								>
									<FaFilter className="sort-icon" />
									Sort By
									<FaChevronDown
										className={`dropdown-arrow ${showSortDropdown ? "open" : ""}`}
									/>
								</button>
								{showSortDropdown && (
									<div className="dropdown-menu">
										<button onClick={() => handleSortChange("default")}>
											Default
										</button>
										<button onClick={() => handleSortChange("price-low")}>
											Price: Low to High
										</button>
										<button type="button" onClick={() => handleSortChange("price-high")}>
											Price: High to Low
										</button>
										<button type="button" onClick={() => handleSortChange("name")}>
											Name: A to Z
										</button>
									</div>
								)}
							</div>
						</div>
					</div>

					<div className="products-grid">
						{sortedProducts.map((prod) => (
							<div key={prod.id} className="product-card">
								<div className="product-image-wrapper">
									<Link to={`/product/${prod.id}`}>
										<img
											src={prod.image}
											alt={prod.name}
											className="prod-image"
										/>
									</Link>
									<div className="product-overlay">
										<button type="button"
											className={`favorite-btn ${favorites.has(prod.id) ? "active" : ""
												}`}
											onClick={() => toggleFavorite(prod.id)}
										>
											<FaHeart />
										</button>
									</div>
									<div className="product-badge">New</div>
								</div>

								<div className="prod-info">
									<h3 className="product-name">{prod.name}</h3>
									<div className="product-rating">
										{[...Array(5)].map((_, i) => (
											<FaStar
												key={i}
												className={`star ${i < 4 ? "filled" : ""}`}
											/>
										))}
										<span className="rating-count">(24)</span>
									</div>
									<div className="product-prices">
										<span className="new-price">${prod.new_price} </span>
										<span className="old-price">${prod.old_price}  </span>
										<span className="discount">

											{Math.round(
												((prod.old_price - prod.new_price) / prod.old_price) * 100
											)}
											% OFF
										</span>
									</div>
									<button type="submit" className="add-to-cart-btn" onClick={() => addItemToServer(prod.id, prod.name, prod.image, prod.category, prod.new_price, prod.old_price, 1, 'XL', 'white')} >
										<FaShoppingCart className="cart-icon" />
										Add to Cart
									</button>
								</div>
							</div>
						))}
					</div>

					<div className="load-more-section">
						<button type="button" className="explore-more-btn">
							Explore More
							<FaArrowRight className="arrow-icon" />
						</button>
					</div>
				</div>
			</div>
		);
	}
};

export default ShopCategory;

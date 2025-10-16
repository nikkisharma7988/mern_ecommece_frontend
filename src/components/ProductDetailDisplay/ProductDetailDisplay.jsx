import { ScrollRestoration } from "react-router-dom";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
	FaStar,
	FaStarHalfAlt,
	FaRegStar,
	FaHeart,
	FaRegHeart,
	FaShoppingCart,
	FaPlus,
	FaMinus,
	FaShare,
	FaTruck,
	FaShieldAlt,
	FaUndo,
	FaCheck,
	FaChevronLeft,
	FaChevronRight,
	FaExpand,
	FaTags,
	FaInfoCircle,
} from "react-icons/fa";
// import { addToCart } from "../../store/cartSlice";
import "./ProductDetailDisplay.css";
import LinksDescription from "../LinksDescription";
import RelatedProducts from "../Relatedproducts/RelatedProducts";
import { useAddToCartMutation } from "../../store/CartSlice.";
import { useGetAllProductsQuery } from "../../store/productSlice";
import Loader from "../loader";
import { useAddToPaymentMutation } from "../../store/paymentDataSlice";

const ProductDetailDisplay = ({ productId }) => {
	const [selectedImage, setSelectedImage] = useState(0);
	const [quantity, setQuantity] = useState(1);
	const [selectedSize, setSelectedSize] = useState("XL");
	const [selectedColor, setSelectedColor] = useState("white");
	const [isFavorite, setIsFavorite] = useState(false);
	const [isImageExpanded, setIsImageExpanded] = useState(false);

	const [isLoader, setIsLoader] = useState(false);
	const [addToCart] = useAddToCartMutation()
	const [addToPayment] = useAddToPaymentMutation()
	const { data, isSuccess, isLoading } = useGetAllProductsQuery()

	let reqProd = {};
	if (isLoading) {
		return <Loader />
	}

	// if (isLoader) {
	// 	return <Loader />
	// }

	if (isSuccess) {
		let arr = data.products
		reqProd = arr.find((item) => item.id == productId)


		const handleCheckOut = async (name, image, price, quantity) => {
			try {

				if (quantity == null) {
					quantity = 1
				}
				const products = [{ name, image, price, quantity }]

				setIsLoader(true); // Show loader

				//! another method
				const res = await addToPayment(products)
				console.log(res)
				const data = await res.data;
				window.location.href = data.url

				//! 1st method
				// const res = await fetch('http://localhost:4001/create-checkout-session', {
				// 	headers: {
				// 		"Content-Type": "application/json",
				// 	},
				// 	method: "POST",
				// 	body: JSON.stringify({ products })
				// })
				// const data = await res.json()
				// // console.log(data)
				// window.location.href = data.url

				setIsLoader(false)

			} catch (error) {
				console.log('error while payment ', error)
				setIsLoader(false);
			}
		}

		if (!reqProd) {
			return (
				<div className="product-not-found">
					<div className="not-found-content">
						<FaInfoCircle className="not-found-icon" />
						<h2>Product Not Found</h2>
						<p>
							The product you're looking for doesn't exist or has been removed.
						</p>
					</div>
				</div>
			);
		}

		const images = [reqProd.image, reqProd.image, reqProd.image, reqProd.image];

		const sizes = ["XS", "S", "M", "L", "XL", "XXL"];
		const colors = ["Black", "White", "Navy", "Gray", "Red"];

		const handleQuantityChange = (type, e) => {
			if (e) e.preventDefault();
			if (type === "increment") {
				setQuantity((prev) => prev + 1);
			} else if (type === "decrement" && quantity > 1) {
				setQuantity((prev) => prev - 1);
			}
		};

		const toggleFavorite = (e) => {
			e.preventDefault();
			setIsFavorite(!isFavorite);
		};

		const renderStars = (rating) => {
			const stars = [];
			const fullStars = Math.floor(rating);
			const hasHalfStar = rating % 1 !== 0;

			for (let i = 0; i < fullStars; i++) {
				stars.push(<FaStar key={i} className="star filled" />);
			}

			if (hasHalfStar) {
				stars.push(<FaStarHalfAlt key="half" className="star half" />);
			}

			const remainingStars = 5 - Math.ceil(rating);
			for (let i = 0; i < remainingStars; i++) {
				stars.push(<FaRegStar key={`empty-${i}`} className="star empty" />);
			}

			return stars;
		};

		const nextImage = () => {
			setSelectedImage((prev) => (prev + 1) % images.length);
		};

		const prevImage = () => {
			setSelectedImage((prev) => (prev - 1 + images.length) % images.length);
		};

		const addItemToServer = (id, name, image, category, new_price, old_price, quantity, size, color) => {
			const product = {
				id, name, image, category, new_price, old_price, quantity, size, color
			}
			addToCart(product).then((res) => console.log(res.data.name))
		};


		return (<>
			{isLoader ? <Loader /> :

				<div className="product-detail-container" >
					<LinksDescription product={reqProd} />

					<div className="product-detail-wrapper">
						{/* Image Gallery Section */}
						<div className="product-images">
							<div className="main-image-container">
								<div className="main-image-wrapper">
									<img
										src={images[selectedImage]}
										alt={reqProd.name}
										className="main-image"
									/>
									<button
										type="button"
										className="expand-btn"
										onClick={() => setIsImageExpanded(true)}
									>
										<FaExpand />
									</button>
									<button
										type="button"
										className="nav-btn prev-btn"
										onClick={prevImage}
									>
										<FaChevronLeft />
									</button>
									<button
										type="button"
										className="nav-btn next-btn"
										onClick={nextImage}
									>
										<FaChevronRight />
									</button>
								</div>

								<div className="thumbnail-container">
									{images.map((image, index) => (
										<div
											key={index}
											className={`thumbnail ${selectedImage === index ? "active" : ""
												}`}
											onClick={() => setSelectedImage(index)}
										>
											<img src={image} alt={`${reqProd.name} ${index + 1}`} />
										</div>
									))}
								</div>
							</div>
						</div>

						{/* Product Info Section */}
						<div className="product-info">
							<div className="product-header">
								<div className="product-category">
									<FaTags className="category-icon" />
									<span>{reqProd.category}</span>
								</div>
								<button
									type="button"
									className={`favorite-btn ${isFavorite ? "active" : ""}`}
									onClick={toggleFavorite}
								>
									{isFavorite ? <FaHeart /> : <FaRegHeart />}
								</button>
							</div>

							<h1 className="product-title">{reqProd.name}</h1>

							<div className="product-rating">
								<div className="stars">{renderStars(4.5)}</div>
								<span className="rating-text">(4.5)</span>
								<span className="review-count">• 128 reviews</span>
							</div>

							<div className="product-pricing">
								<span className="current-price">${reqProd.new_price}</span>
								<span className="original-price">${reqProd.old_price}</span>
								<span className="discount">
									{Math.round(
										((reqProd.old_price - reqProd.new_price) / reqProd.old_price) *
										100
									)}
									% OFF
								</span>
							</div>

							<div className="product-description">
								<p>
									Premium quality product with exceptional comfort and style. Made
									from high-grade materials ensuring durability and long-lasting
									wear. Perfect for both casual and formal occasions.
								</p>
							</div>

							{/* Size Selection */}
							<div className="product-options">
								<div className="option-group">
									<label className="option-label">Size</label>
									<div className="size-options">
										{sizes.map((size) => (
											<button
												type="button"
												key={size}
												className={`size-btn ${selectedSize === size ? "selected" : ""
													}`}
												onClick={() => setSelectedSize(size)}
											>
												{size}
											</button>
										))}
									</div>
								</div>

								{/* Color Selection */}
								<div className="option-group">
									<label className="option-label">Color</label>
									<div className="color-options">
										{colors.map((color) => (
											<button
												type="button"
												key={color}
												className={`color-btn ${selectedColor === color ? "selected" : ""
													}`}
												onClick={() => {
													setSelectedColor(color);
												}}
												style={{ backgroundColor: color.toLowerCase() }}
											>
												{selectedColor === color && <FaCheck />}
											</button>
										))}
									</div>
								</div>
							</div>

							{/* Quantity and Add to Cart */}
							<div className="purchase-section">
								<div className="quantity-selector">
									<label className="quantity-label">Quantity</label>
									<div className="quantity-controls">
										<button
											type="button"
											className="quantity-btn"
											onClick={(e) => handleQuantityChange("decrement", e)}
											disabled={quantity <= 1}
										>
											<FaMinus />
										</button>
										<span className="quantity-display">{quantity}</span>
										<button
											type="button"
											className="quantity-btn"
											onClick={(e) => handleQuantityChange("increment", e)}
										>
											<FaPlus />
										</button>
									</div>
								</div>

								<div className="action-buttons">
									<button
										type="button"
										className="add-to-cart-btn"
										// onClick={handleAddToCart}
										onClick={() => { addItemToServer(reqProd.id, reqProd.name, reqProd.image, reqProd.category, reqProd.new_price, reqProd.old_price, quantity, selectedSize, selectedColor) }}
									>
										<FaShoppingCart />
										<span>Add to Cart</span>
									</button>
									<button onClick={() => handleCheckOut(reqProd.name, reqProd.image, reqProd.new_price, quantity)} type="button" className="buy-now-btn">
										Buy Now
									</button>
									<button type="button" className="share-btn">
										<FaShare />
									</button>
								</div>
							</div>

							{/* Product Features */}
							<div className="product-features">
								<div className="feature-item">
									<FaTruck className="feature-icon" />
									<div className="feature-content">
										<span className="feature-title">Free Shipping</span>
										<span className="feature-desc">On orders over $50</span>
									</div>
								</div>
								<div className="feature-item">
									<FaShieldAlt className="feature-icon" />
									<div className="feature-content">
										<span className="feature-title">Secure Payment</span>
										<span className="feature-desc">100% secure checkout</span>
									</div>
								</div>
								<div className="feature-item">
									<FaUndo className="feature-icon" />
									<div className="feature-content">
										<span className="feature-title">Easy Returns</span>
										<span className="feature-desc">30-day return policy</span>
									</div>
								</div>
							</div>
						</div>
					</div>

					{/* Image Modal */}
					{
						isImageExpanded && (
							<div className="image-modal" onClick={() => setIsImageExpanded(false)}>
								<div className="modal-content">
									<img src={images[selectedImage]} alt={reqProd.name} />
									<button
										type="button"
										className="modal-close"
										onClick={() => setIsImageExpanded(false)}
									>
										×
									</button>
								</div>
							</div>
						)
					}
					<RelatedProducts />
				</div>
			}
			<ScrollRestoration />
		</>
		);
	}

};

export default ProductDetailDisplay;

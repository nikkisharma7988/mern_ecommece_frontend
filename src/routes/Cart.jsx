import CartProduct from "../components/CartProduct/Cartproduct";
import { FaShoppingCart, FaArrowLeft } from "react-icons/fa";
import { MdShoppingCartCheckout } from "react-icons/md";
import { Link } from "react-router-dom";
import "./css/cart.css";
import Loader from "../components/loader";
import { useGetCartItemsQuery } from "../store/CartSlice.";
import { useAddToPaymentMutation } from "../store/paymentDataSlice";
import { useState } from "react";

const Cart = () => {
	const { data: items, isSuccess, isError, isLoading, } = useGetCartItemsQuery()
	const [addToPayment] = useAddToPaymentMutation()
	const [isLoader, setIsLoader] = useState(false);

	// if (isSuccess) {
	// 	console.log(items.products)
	// }

	if (isError) {
		return console.log(`error while reaching to cart section`)
	}

	if (isLoading) {
		return <Loader />
	}

	if (isSuccess) {
		const cartItems = items.products
		const handleCheckOut = async () => {
			try {
				setIsLoader(true); // Show loader

				//! another method
				const products = cartItems;
				const res = await addToPayment(products)
				// console.log(res)
				const data = await res.data;
				window.location.href = data.url

				//! 1st method
				// const products = cartItems;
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
				setIsLoader(false)
			}
		}

		// console.log(cartItems.length)

		if (cartItems.length === 0) {
			return (
				<div className="cart-page">
					<div className="cart-container">
						<div className="empty-cart">
							<FaShoppingCart className="empty-cart-icon" />
							<h2>Your Cart is Empty</h2>
							<p>Looks like you haven't added anything to your cart yet.</p>
							<Link to="/" className="continue-shopping-btn">
								<FaArrowLeft />
								Continue Shopping
							</Link>
						</div>
					</div>
				</div>
			);
		}

		let totalItems = 0;
		for (const item of cartItems) {
			totalItems += item.quantity
		}
		// console.log(totalItems)
		let totalPrice = 0;
		for (const item of cartItems) {
			totalPrice += item.new_price * item.quantity
		}
		// console.log(totalPrice)

		return (<>
			{isLoader ? <Loader /> :

				<div className="cart-page">
					<div className="cart-container">
						<div className="cart-header">
							<div className="cart-title-section">
								<h1 className="cart-title">
									<FaShoppingCart className="cart-title-icon" />
									Shopping Cart
								</h1>
								<span className="cart-items-count">({totalItems} items)</span>
							</div>
							<Link to="/" className="back-to-shop btn-grad">
								<FaArrowLeft />
								Continue Shopping
							</Link>
						</div>

						<div className="cart-content">
							<div className="cart-items-section">
								<div className="cart-items-header">
									<span className="header-product">Product</span>
									<span className="header-price">Price</span>
									<span className="header-quantity">Quantity</span>
									<span className="header-color">Color</span>
									<span className="header-total">Total</span>
									<span className="header-action">Remove</span>
								</div>

								<div className="cart-items-list">
									{cartItems.map((item, index) => {
										return (<CartProduct
											key={`${item.id}-${item.color}-${index}`}
											item={item}
										/>)
									})}
								</div>
							</div>

							<div className="cart-summary">
								<div className="summary-card">
									<h3 className="summary-title">Order Summary</h3>

									<div className="summary-details">
										<div className="summary-row">
											<span>Subtotal ({totalItems} cartItems):</span>
											<span className="summary-value">${totalPrice}</span>
										</div>

										<div className="summary-row">
											<span>Shipping:</span>
											<span className="summary-value free">Free</span>
										</div>

										<div className="summary-row">
											<span>Tax:</span>
											<span className="summary-value">$0.00</span>
										</div>

										<hr className="summary-divider" />

										<div className="summary-row total-row">
											<span>Total:</span>
											<span className="summary-value total-value">${totalPrice}</span>
										</div>
									</div>

									<div className="summary-actions">
										<button onClick={handleCheckOut} className="checkout-btn">
											<MdShoppingCartCheckout />
											Proceed to Checkout
										</button>

										<Link to="/" className="continue-shopping-link">
											Continue Shopping
										</Link>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			}
		</>
		);
	}
};

export default Cart;
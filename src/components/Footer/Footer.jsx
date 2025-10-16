import { useEffect, useState } from "react";
import "./Footer.css";
import {
	FaFacebookF,
	FaTwitter,
	FaInstagram,
	FaLinkedinIn,
	FaYoutube,
	FaMapMarkerAlt,
	FaPhoneAlt,
	FaEnvelope,
	FaCreditCard,
	FaPaypal,
	FaApplePay,
	FaGooglePay,
	FaHeart,
	FaArrowUp,
} from "react-icons/fa";
import {
	MdSecurity,
	MdLocalShipping,
	MdHeadset,
	MdHdrOffSelect,
} from "react-icons/md";
import { RiVisaLine, RiMastercardLine } from "react-icons/ri";

const Footer = () => {
	const [showScrollTop, setShowScrollTop] = useState(false);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	useEffect(() => {
		const toggleTopBtn = () => {
			if (window.pageYOffset > 100) {
				setShowScrollTop(true);
			} else {
				setShowScrollTop(false);
			}
		};

		window.addEventListener("scroll", toggleTopBtn);

		return () => {
			window.removeEventListener("scroll", toggleTopBtn);
		};
	}, []);

	return (
		<footer className="footer-main">
			<div className="footer-top">
				<div className="footer-grid">
					<div className="footer-col">
						<div className="brand-section">
							<h2 className="brand-logo">SHOPPER</h2>
							<p className="brand-desc">
								Your ultimate destination for fashion and lifestyle. We bring
								you the latest trends with quality products at affordable
								prices.
							</p>
							<div className="social-links">
								<a href="#" className="social-link facebook">
									<FaFacebookF />
								</a>
								<a href="#" className="social-link twitter">
									<FaTwitter />
								</a>
								<a href="#" className="social-link instagram">
									<FaInstagram />
								</a>
								<a href="#" className="social-link linkedin">
									<FaLinkedinIn />
								</a>
								<a href="#" className="social-link youtube">
									<FaYoutube />
								</a>
							</div>
						</div>
					</div>

					<div className="footer-col">
						<h3 className="footer-heading">Quick Links</h3>
						<ul className="footer-links">
							<li>
								<a href="#">Home</a>
							</li>
							<li>
								<a href="#">Shop</a>
							</li>
							<li>
								<a href="#">About Us</a>
							</li>
							<li>
								<a href="#">Contact</a>
							</li>
							<li>
								<a href="#">Blog</a>
							</li>
							<li>
								<a href="#">FAQ</a>
							</li>
						</ul>
					</div>

					<div className="footer-col">
						<h3 className="footer-heading">Categories</h3>
						<ul className="footer-links">
							<li>
								<a href="#">Men's Fashion</a>
							</li>
							<li>
								<a href="#">Women's Fashion</a>
							</li>
							<li>
								<a href="#">Kids Collection</a>
							</li>
							<li>
								<a href="#">Accessories</a>
							</li>
							<li>
								<a href="#">Shoes</a>
							</li>
							<li>
								<a href="#">Sale Items</a>
							</li>
						</ul>
					</div>

					<div className="footer-col">
						<h3 className="footer-heading">Customer Service</h3>
						<ul className="footer-links">
							<li>
								<a href="#">Track Your Order</a>
							</li>
							<li>
								<a href="#">Returns & Exchanges</a>
							</li>
							<li>
								<a href="#">Shipping Info</a>
							</li>
							<li>
								<a href="#">Size Guide</a>
							</li>
							<li>
								<a href="#">Privacy Policy</a>
							</li>
							<li>
								<a href="#">Terms of Service</a>
							</li>
						</ul>
					</div>

					<div className="footer-col">
						<h3 className="footer-heading">Contact Info</h3>
						<div className="contact-info">
							<div className="contact-item">
								<FaMapMarkerAlt className="contact-icon" />
								<span>123 Fashion Street, Style City, SC 12345</span>
							</div>
							<div className="contact-item">
								<FaPhoneAlt className="contact-icon" />
								<span>+1 (555) 123-4567</span>
							</div>
							<div className="contact-item">
								<FaEnvelope className="contact-icon" />
								<span>info@shopper.com</span>
							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="footer-features">
				<div className="feature-item">
					<MdLocalShipping className="feature-icon" />
					<div className="feature-text">
						<h4>Free Shipping</h4>
						<p>On orders over $50</p>
					</div>
				</div>
				<div className="feature-item">
					<MdSecurity className="feature-icon" />
					<div className="feature-text">
						<h4>Secure Payment</h4>
						<p>100% secure transactions</p>
					</div>
				</div>
				<div className="feature-item">
					<MdHeadset className="feature-icon" />
					<div className="feature-text">
						<h4>24/7 Support</h4>
						<p>Dedicated customer service</p>
					</div>
				</div>
			</div>

			<div className="footer-bottom">
				<div className="footer-bottom-content">
					<div className="payment-methods">
						<span className="payment-text">We Accept:</span>
						<div className="payment-icons">
							<RiVisaLine className="payment-icon" />
							<RiMastercardLine className="payment-icon" />
							<FaCreditCard className="payment-icon" />
							<FaPaypal className="payment-icon" />
							<FaApplePay className="payment-icon" />
							<FaGooglePay className="payment-icon" />
						</div>
					</div>
					<div className="copyright">
						<p>
							© 2024 SHOPPER. Made with <FaHeart className="heart-icon" /> by
							Your Team. All rights reserved.
						</p>
					</div>
				</div>
			</div>

			<button
				className={`scroll-top-btn  ${showScrollTop ? "show" : ""}`}
				onClick={scrollToTop}
			>
				<FaArrowUp />
			</button>
		</footer>
	);
};

export default Footer;

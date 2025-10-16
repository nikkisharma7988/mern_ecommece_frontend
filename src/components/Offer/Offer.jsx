import "./Offer.css";
import exclusive_image from "../../assets/exclusive_image.png";

const Offer = () => {
	return (
		<section className="offer">
			<div className="offer-container">
				<div className="offer-content">
					<div className="offer-text">
						<h1 className="offer-title">
							<span className="title-line">Exclusive</span>
							<span className="title-line highlight">Offers For You</span>
						</h1>
						<p className="offer-subtitle">ONLY ON BEST SELLER PRODUCTS</p>
						<button className="offer-button">
							<span>Check Now</span>
							<div className="button-shine"></div>
						</button>
					</div>
					<div className="offer-image">
						<div className="image-wrapper">
							<img
								src={exclusive_image}
								alt="Exclusive Offer"
								className="exclusive-image"
							/>
							<div className="image-glow"></div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default Offer;

import { FaLongArrowAltRight } from "react-icons/fa";
import "./Hero.css";
import heroImage from "../../assets/hero_image.png";
import hand_icon from "../../assets/hand_icon.png";

const Hero = () => {
	return (
		<section className="hero">
			<div className="hero-left">
				<h2 className="hero-subtitle">NEW ARRIVALS ONLY</h2>
				<div className="hero-title-container">
					<h1 className="hero-title">
						new
						<div className="hand-icon-wrapper">
							<img src={hand_icon} alt="hand icon" className="hand-icon" />
						</div>
					</h1>
					<h1 className="hero-title">collections</h1>
					<h1 className="hero-title">for everyone</h1>
				</div>
				<button className="hero-button">
					<span>Latest Collection</span>
					<FaLongArrowAltRight className="arrow-icon" />
				</button>
			</div>
			<div className="hero-right">
				<img src={heroImage} alt="hero" className="hero-image" />
			</div>
		</section>
	);
};

export default Hero;

import "./NewsLetter.css";

const NewsLetter = () => {
	return (
		<section className="newsletter-section">
			<div className="newsletter-wrapper">
				<div className="newsletter-box">
					<h1 className="newsletter-heading">
						Get Exclusive Offers On Your Email
					</h1>
					<p className="newsletter-description">
						Subscribe to our newsletter and stay updated
					</p>
					<div className="subscription-form">
						<input
							type="email"
							name="email"
							id="email"
							placeholder="Enter your email address"
							className="email-field"
						/>
						<button type="submit" className="submit-button">
							<span>Subscribe</span>
						</button>
					</div>
				</div>
			</div>
		</section>
	);
};

export default NewsLetter;

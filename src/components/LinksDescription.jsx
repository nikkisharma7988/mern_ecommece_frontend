import { IoIosArrowForward } from "react-icons/io";
import { Link } from "react-router";

const LinksDescription = ({ product }) => {
	const containerStyle = {
		margin: "20px 0",
		padding: "15px 20px",
		background: "#f8fafc",
		borderRadius: "10px",
		border: "1px solid #e2e8f0",
		display: "flex",
		alignItems: "center",
		gap: "8px",
		flexWrap: "wrap",
		fontSize: "14px",
		fontWeight: "500",
	};

	const linkStyle = {
		color: "#64748b",
		textDecoration: "none",
		padding: "4px 8px",
		borderRadius: "6px",
		transition: "all 0.3s ease",
		cursor: "pointer",
	};

	const linkHoverStyle = {
		color: "#667eea",
		background: "#f1f5f9",
	};

	const activeLinkStyle = {
		color: "#667eea",
		fontWeight: "600",
	};

	const arrowStyle = {
		color: "#94a3b8",
		fontSize: "12px",
		margin: "0 4px",
	};

	return (
		<div style={containerStyle}>
			<Link
				to="/"
				style={linkStyle}
				onMouseEnter={(e) => {
					Object.assign(e.target.style, linkHoverStyle);
				}}
				onMouseLeave={(e) => {
					Object.assign(e.target.style, linkStyle);
				}}
			>
				Home
			</Link>
			<IoIosArrowForward style={arrowStyle} />
			<Link
				to={`/${product.category}`}
				style={linkStyle}
				onMouseEnter={(e) => {
					Object.assign(e.target.style, linkHoverStyle);
				}}
				onMouseLeave={(e) => {
					Object.assign(e.target.style, linkStyle);
				}}
			>
				{product.category}
			</Link>
			<IoIosArrowForward style={arrowStyle} />
			<span style={{ ...linkStyle, ...activeLinkStyle, cursor: "default" }}>
				{product.name}
			</span>
		</div>
	);
};

export default LinksDescription;

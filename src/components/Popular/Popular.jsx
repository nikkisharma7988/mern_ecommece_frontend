import "./Popular.css";
import { Link } from "react-router";
import { useGetAllProductsQuery } from "../../store/productSlice";

const Popular = () => {
	const { data, isSuccess, isLoading } = useGetAllProductsQuery()
	let data_product = []
	if (isSuccess) {
		const arr = data.products;
		data_product = arr.slice(0, 4);

		return (
			<section className="popular">
				<div className="popular-container">
					<div className="popular-header">
						<h2 className="popular-title">Popular in Women</h2>
						<div className="title-underline"></div>
					</div>
					<div className="popular-items">
						{data_product.map((item) => {
							return (
								<div key={item.id} className="popular-item">
									<div className="item-image-wrapper">
										<Link to={`/product/${item.id}`}>
											<img
												src={item.image}
												alt={item.name}
												className="item-image"
											/>
										</Link>
									</div>
									<div className="item-details">
										<h3 className="item-name">{item.name}</h3>
										<div className="item-prices">
											<span className="new-price">Rs.{item.new_price}</span>
											<span className="old-price">Rs.{item.old_price}</span>
										</div>
									</div>
								</div>
							);
						})}
					</div>
				</div>
			</section>
		);
	}
};

export default Popular;

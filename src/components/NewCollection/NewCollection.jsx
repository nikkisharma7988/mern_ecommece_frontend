import "./NewCollection.css";
// import new_collections from "../../assets/new_collections";
import { Link } from "react-router";
import { useGetAllProductsQuery } from "../../store/productSlice";

const NewCollection = () => {
	const { data, isLoading, isSuccess } = useGetAllProductsQuery()

	let new_collections = []
	if (isSuccess) {
		let arr = data.products;
		new_collections = arr.slice(-8)

		return (
			<section className="popular">
				<div className="popular-container">
					<div className="popular-header">
						<h2 className="popular-title"> Our New Collection</h2>
						<div className="title-underline"></div>
					</div>
					<div className="popular-items">
						{new_collections.map((item) => {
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

export default NewCollection;

import { Link } from "react-router"
import styles from "./RelatedProducts.module.css"
import { useGetAllProductsQuery } from "../../store/productSlice.js"

const RelatedProducts = () => {

  const { data, isSuccess, isLoading } = useGetAllProductsQuery()
  let data_product = []
  if (isSuccess) {
    const arr = data.products;
    data_product = arr.slice(0, 4);

    return (
      <div className={styles.relatedProducts}>
        <h2 className={styles.title}>Related Products</h2>
        <div className={styles.scrollContainer}>
          <div className={styles.productsGallery}>
            {data_product.map((item) => {
              return (
                <div key={item.id} className={styles.productCard}>
                  <div className={styles.imageWrapper}>
                    <Link to={`/product/${item.id}`}>
                      <img
                        src={item.image}
                        alt={item.name}
                        className={styles.productImage}
                      />
                    </Link>
                  </div>
                  <div className={styles.productDetails}>
                    <h3 className={styles.productName}>{item.name}</h3>
                    <div className={styles.priceContainer}>
                      <span className={styles.newPrice}>Rs.{item.new_price}</span>
                      <span className={styles.oldPrice}>Rs.{item.old_price}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    )
  }
}

export default RelatedProducts;

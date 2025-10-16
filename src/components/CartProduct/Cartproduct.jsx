import { GiSplitCross } from "react-icons/gi";
import "./CartProduct.css";
import { useRemoveFromCartMutation } from "../../store/CartSlice.";

const CartProduct = ({ item }) => {
  // console.log(item)
  if (!item) {
    return null;
  }
  const itemTotal = (item.new_price * item.quantity).toFixed(2);
  const [removeFromCart] = useRemoveFromCartMutation()

  const removeHandling = (RealId) => {
    removeFromCart(RealId).then((res) => console.log(res.data.RealId))
  }

  return (
    <div className="cart-product-card">
      <div className="product-image-section">
        <img
          src={item.image}
          alt={item.name}
          className="product-image"
        />
      </div>

      <div className="product-info-section">
        <h4 className="product-name">{item.name}</h4>
        <div className="product-meta">
          <span className="product-color">Color: {item.color}</span>
        </div>
      </div>

      <div className="product-price-section">
        <div className="current-price">${item.new_price}</div>
        {item.old_price && (
          <div className="old-price">${item.old_price}</div>
        )}
      </div>

      <div className="product-quantity-section">
        <span className="quantity-value">{item.quantity}</span>
      </div>

      <div className="product-color-section">
        <span className="color-value">{item.color}</span>
      </div>

      <div className="product-total-section">
        <span className="total-price">${itemTotal}</span>
      </div>

      <div className="product-action-section">
        <button className="remove-btn" title="Remove item" onClick={() => removeHandling(item.RealId)}>
          <GiSplitCross />
        </button>
      </div>

      {/* Mobile layout */}
      <div className="mobile-product-details">
        <div className="mobile-price-quantity">
          <div className="mobile-price">
            <span className="price-label">Price:</span>
            <div className="price-values">
              <span className="current-price">${item.new_price}</span>
              {item.old_price && (
                <span className="old-price">${item.old_price}</span>
              )}
            </div>
          </div>

          <div className="mobile-quantity">
            <span className="quantity-label">Qty:</span>
            <span className="quantity-value">{item.quantity}</span>
          </div>

          <div className="mobile-total">
            <span className="total-label">Total:</span>
            <span className="total-price">${itemTotal}</span>
          </div>
        </div>

        <button onClick={() => removeHandling(item.RealId)} className="mobile-remove-btn" title="Remove item">
          <GiSplitCross />
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartProduct;
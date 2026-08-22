import { useCart } from "../CartContext"

const Card = ({ product }) => {
  const { cart, addToCart, increment, decrement } = useCart()
  const quantity = cart[product.id]?.quantity ?? 0
  const { title, image, price, description } = product

  return (
    <article className="product-card">
      <div className="product-card-image">
        <img src={image} alt={title} />
      </div>
      <h3>{title}</h3>
      <p className="price">${price}</p>
      <p>{description}</p>
      <div className="card-actions">
        {quantity > 0 ? (
          <div className="quantity-controls" role="group" aria-label={`Quantity for ${title}`}>
            <button type="button" onClick={() => decrement(product.id)} aria-label={`Decrease quantity of ${title}`}>
              -
            </button>
            <span aria-live="polite">{quantity}</span>
            <button type="button" onClick={() => increment(product.id)} aria-label={`Increase quantity of ${title}`}>
              +
            </button>
          </div>
        ) : (
          <button type="button" className="add-to-cart" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        )}
      </div>
    </article>
  )
}

export default Card;

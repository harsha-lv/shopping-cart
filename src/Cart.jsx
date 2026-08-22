import Card from "./components/Card"
import { useCart } from "./CartContext"

const Cart = () => {
  const { cart } = useCart()
  const items = Object.values(cart)

  return (
    <div className="page-body">
      <h1>Cart</h1>
      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="product-grid">
          {items.map((item) => (
            <Card key={item.id} product={item} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Cart;

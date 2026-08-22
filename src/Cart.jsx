import { useOutletContext } from "react-router"
import Card from "./components/Card"
import { useCart } from "./CartContext"

const Cart = () => {
  const { cart, totalPrice } = useCart()
  const { items } = useOutletContext()
  const cartItems = Object.values(cart)
  const suggested = items.filter((item) => !cart[item.id]).slice(0, 4)

  return (
    <div className="page-body">
      <h1>Cart</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="product-grid">
            {cartItems.map((item) => (
              <Card key={item.id} product={item} />
            ))}
          </div>
          <p className="cart-total" aria-live="polite">
            Total: ${totalPrice.toFixed(2)}
          </p>
        </>
      )}
      {suggested.length > 0 && (
        <>
          <h2>You might also like</h2>
          <div className="product-grid">
            {suggested.map((item) => (
              <Card key={item.id} product={item} />
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default Cart;

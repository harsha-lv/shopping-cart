import { Link } from "react-router"

const Cart = () => {
  return (
    <div>
      <div>Cart test</div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="../shop">Shop</Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Cart;
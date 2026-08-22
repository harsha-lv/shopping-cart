import { Link } from "react-router"
import { useCart } from "../CartContext"

const Navbar = () => {
  const { itemCount } = useCart()

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Store</Link>
      <ul className="navbar-links">
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/shop">Shop</Link>
        </li>
        <li>
          <Link to="/cart" aria-label={`Cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}>
            Cart {itemCount>0 && <span>({itemCount})</span>}
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar;

import { Link } from "react-router"

const Shop = () => {
  return (
    <div>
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
            <Link to="/cart">Cart</Link>
          </li>
        </ul>
      </nav>
      <div className="page-body">Shop test</div>
    </div>
  )
}

export default Shop;

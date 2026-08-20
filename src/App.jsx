import { Link } from "react-router";

const App = () => {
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
      <main className="home">
        <h1>Welcome to the store</h1>
        <p>Browse products, add items to your cart, and check out.</p>
      </main>
    </div>
  )
};

export default App;

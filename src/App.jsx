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
        <h2>Featured products</h2>
        <div className="product-grid">
          <article className="product-card">
            <h3>T-Shirt</h3>
            <p className="price">$20</p>
            <p>Cotton t-shirt available in multiple sizes.</p>
          </article>
          <article className="product-card">
            <h3>Headphones</h3>
            <p className="price">$60</p>
            <p>Over-ear headphones with a 3.5mm cable.</p>
          </article>
          <article className="product-card">
            <h3>Backpack</h3>
            <p className="price">$40</p>
            <p>Everyday backpack with a laptop sleeve.</p>
          </article>
        </div>
        <p className="about">
          Free shipping on orders over $50. Returns accepted within 30 days.
        </p>
      </main>
    </div>
  )
};

export default App;

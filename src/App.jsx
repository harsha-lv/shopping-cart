import { Link } from "react-router";

const App = () => {
  return (
    <div>
      <div>Test home</div>
      <nav>
        <ul>
          <li>
            <Link to="cart">Cart</Link>
          </li>
          <li>
            <Link to="shop">Shop</Link>
          </li>
        </ul>
      </nav>
    </div>
  )
};

export default App;

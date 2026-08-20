import { Link } from "react-router"

const Shop = () => {
  return (
    <div>
      <div>Shop test</div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="../cart">Cart</Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Shop;
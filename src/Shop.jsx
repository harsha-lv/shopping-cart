import { Link } from "react-router"
import { useEffect, useState } from "react"
import Card from "./components/Card"
import { useCart } from "./CartContext"


const Shop = () => {
  const [items, setItems] = useState([])
  const { cart, addToCart, increment, decrement } = useCart()
  
  useEffect(() =>  {
    fetch('https://fakestoreapi.com/products')
    .then((resp) => resp.json()) 
    .then((data) => setItems(data))
  }, []);

  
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
      <div className="page-body">
        <h1>Shop</h1>
        <div className="product-grid">
          {items.map((item) => (
            <Card
              key={item.id}
              title={item.title}
              imgUrl={item.image}
              price={item.price}
              desc={item.description}
              quantity={cart[item.id]?.quantity ?? 0}
              onAdd={() => addToCart(item)}
              onIncrement={() => increment(item.id)}
              onDecrement={() => decrement(item.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Shop;

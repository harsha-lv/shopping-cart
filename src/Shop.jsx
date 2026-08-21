import { useEffect, useState } from "react"
import Card from "./components/Card"
import Navbar from "./components/Navbar"


const Shop = () => {
  const [items, setItems] = useState([])
  
  useEffect(() =>  {
    fetch('https://fakestoreapi.com/products')
    .then((resp) => resp.json()) 
    .then((data) => setItems(data))
  }, []);

  
  return (
    <div>
      <Navbar />
      <div className="page-body">
        <h1>Shop</h1>
        <div className="product-grid">
          {items.map((item) => (
            <Card key={item.id} product={item} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default Shop;

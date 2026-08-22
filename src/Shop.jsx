import { useOutletContext } from "react-router"
import Card from "./components/Card"

const Shop = () => {
  const { items } = useOutletContext()

  return (
    <div className="page-body">
      <h1>Shop</h1>
      <div className="product-grid">
        {items.map((item) => (
          <Card key={item.id} product={item} />
        ))}
      </div>
    </div>
  )
}

export default Shop;

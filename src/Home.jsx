import { useOutletContext } from "react-router"
import Card from "./components/Card"

const Home = () => {
  const { items } = useOutletContext()
  const featured = items.slice(0, 4)

  return (
    <main className="home">
      <h1>Welcome to the store</h1>
      <p>Browse products, add items to your cart, and check out.</p>
      {featured.length > 0 && (
        <>
          <h2>Featured</h2>
          <div className="product-grid">
            {featured.map((item) => (
              <Card key={item.id} product={item} />
            ))}
          </div>
        </>
      )}
    </main>
  )
}

export default Home

import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div>
      <Navbar />
      <main className="home">
        <h1>Welcome to the store</h1>
        <p>Browse products, add items to your cart, and check out.</p>
      </main>
    </div>
  )
};

export default App;

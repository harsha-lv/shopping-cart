import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import Navbar from "./components/Navbar";

const App = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((resp) => resp.json())
      .then((data) => setItems(data));
  }, []);

  return (
    <div>
      <Navbar />
      <Outlet context={{ items }} />
    </div>
  )
};

export default App;

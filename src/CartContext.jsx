import { createContext, useCallback, useContext, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      if (prev[product.id]) return prev;
      return {
        ...prev,
        [product.id]: { ...product, quantity: 1 },
      };
    });
  }, []);

  const increment = useCallback((id) => {
    setCart((prev) => {
      const item = prev[id];
      if (!item) return prev;
      return {
        ...prev,
        [id]: { ...item, quantity: item.quantity + 1 },
      };
    });
  }, []);

  const decrement = useCallback((id) => {
    setCart((prev) => {
      const item = prev[id];
      if (!item) return prev;
      if (item.quantity <= 1) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return {
        ...prev,
        [id]: { ...item, quantity: item.quantity - 1 },
      };
    });
  }, []);

  const itemCount = useMemo(
    () => Object.values(cart).reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const totalPrice = useMemo(
    () => Object.values(cart).reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const value = useMemo(
    () => ({ cart, itemCount, totalPrice, addToCart, increment, decrement }),
    [cart, itemCount, totalPrice, addToCart, increment, decrement]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

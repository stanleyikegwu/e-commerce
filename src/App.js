import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Checkout from "./pages/Checkout";
import AuthForm from "./components/AuthForm";
import useLocalStorage from "./hooks/useLocalStorage";

function App() {
  const [user, setUser] = useLocalStorage("user", null);
  const [cart, setCart] = useLocalStorage("cart", []);
  const [page, setPage] = useState("home");

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((p) => p.id === product.id);
      if (exists) {
        return prev.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="app">
      <Navbar
        cartCount={cart.length}
        setPage={setPage}
        user={user}
        setUser={setUser}
      />

      {!user ? (
        <AuthForm setUser={setUser} />
      ) : page === "home" ? (
        <Home />
      ) : page === "products" ? (
        <Products addToCart={addToCart} />
      ) : (
        <Checkout cart={cart} removeFromCart={removeFromCart} />
      )}
    </div>
  );
}

export default App;
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import NavigationBar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import ProductDetails from "./pages/ProductDetails";

const App = () => {
  const [cart, setCart] = useState([]); // shared cart state

  // Add product to cart
  const addToCart = (product) => {
    setCart((prevCart) => {
      const existing = prevCart.find((p) => p.id === product.id);
      if (existing) {
        return prevCart.map((p) =>
          p.id === product.id ? { ...p, qty: p.qty + 1 } : p
        );
      } else {
        return [...prevCart, { ...product, qty: 1 }];
      }
    });
  };

  return (
    <Router>
      <NavigationBar cart={cart} />
      <Routes>
        {/* Pass cart + addToCart to HomePage if needed */}
        <Route path="/" element={<HomePage addToCart={addToCart} cart={cart} />} />

        {/* CartPage can manage cart (remove/update items) */}
        <Route path="/cart" element={<CartPage cart={cart} setCart={setCart} />} />

        {/* ProductDetails should also allow adding to cart */}
        <Route path="/product/:id" element={<ProductDetails addToCart={addToCart} />} />
      </Routes>
    </Router>
  );
};

export default App;

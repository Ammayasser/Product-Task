import { useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import ProductDetails from "./ProductDetails";

const products = [
  { id: 1, name: "Headphones", price: 79.99, category: "Electronics" },
  { id: 2, name: "Sneakers", price: 120.0, category: "Footwear" },
  { id: 3, name: "Smart Watch", price: 199.99, category: "Electronics" },
  { id: 4, name: "Backpack", price: 89.99, category: "Bags" },
  { id: 5, name: "Sunglasses", price: 55.0, category: "Accessories" },
  { id: 6, name: "Keyboard", price: 149.99, category: "Electronics" },
];

function ProductList() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <h2>Store</h2>
      <p>Cart: {cart.length} items</p>

      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ddd", margin: 10, padding: 10 }}>
          <h3>{p.name}</h3>
          <p>{p.category}</p>
          <p>${p.price}</p>
          <button onClick={() => navigate(`/product/${p.id}`)}>Details</button>
          <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
      </Routes>
    </BrowserRouter>
  );
}

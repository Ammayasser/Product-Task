import { useState } from "react";

const products = [
  { id: 1, name: "Headphones", price: 79.99, category: "Electronics" },
  { id: 2, name: "Sneakers", price: 120.0, category: "Footwear" },
  { id: 3, name: "Smart Watch", price: 199.99, category: "Electronics" },
  { id: 4, name: "Backpack", price: 89.99, category: "Bags" },
  { id: 5, name: "Sunglasses", price: 55.0, category: "Accessories" },
  { id: 6, name: "Keyboard", price: 149.99, category: "Electronics" },
];

export default function App() {
  const [cart, setCart] = useState([]);
  const [selected, setSelected] = useState(null);
  const [view, setView] = useState("list"); // "list" | "cart"

  // --- Cart logic ---
  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((i) => i.id !== id));

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);

  // ==================== PRODUCT DETAILS ====================
  if (selected) {
    return (
      <div style={styles.page}>
        <button onClick={() => setSelected(null)} style={styles.backBtn}>← Back</button>
        <h2>{selected.name}</h2>
        <p style={{ color: "#888" }}>Category: {selected.category}</p>
        <p style={{ fontSize: 24, fontWeight: "bold", margin: "12px 0" }}>${selected.price.toFixed(2)}</p>
        <button onClick={() => { addToCart(selected); setSelected(null); }} style={styles.btn}>
          Add to Cart
        </button>
      </div>
    );
  }

  // ==================== CART ====================
  if (view === "cart") {
    return (
      <div style={styles.page}>
        <button onClick={() => setView("list")} style={styles.backBtn}>← Back to Products</button>
        <h2>Cart</h2>
        {cart.length === 0 ? (
          <p style={{ color: "#888" }}>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div key={item.id} style={styles.cartItem}>
                <span>{item.name} × {item.qty}</span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
                <button onClick={() => removeFromCart(item.id)} style={styles.removeBtn}>Remove</button>
              </div>
            ))}
            <hr />
            <p style={{ fontWeight: "bold" }}>Total: ${total.toFixed(2)}</p>
            <button style={styles.btn}>Checkout</button>
          </>
        )}
      </div>
    );
  }

  // ==================== PRODUCT LIST ====================
  return (
    <div style={styles.page}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <h2>Store</h2>
        <button onClick={() => setView("cart")} style={styles.btn}>
          🛒 Cart ({totalItems})
        </button>
      </div>

      <div style={styles.grid}>
        {products.map((p) => (
          <div key={p.id} style={styles.card}>
            <h3>{p.name}</h3>
            <p style={{ color: "#888", fontSize: 13 }}>{p.category}</p>
            <p style={{ fontWeight: "bold", margin: "8px 0" }}>${p.price.toFixed(2)}</p>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => setSelected(p)} style={styles.outlineBtn}>Details</button>
              <button onClick={() => addToCart(p)} style={styles.btn}>Add</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    maxWidth: 700,
    margin: "40px auto",
    padding: "0 20px",
    fontFamily: "sans-serif",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: 16,
  },
  card: {
    border: "1px solid #ddd",
    borderRadius: 8,
    padding: 16,
  },
  btn: {
    background: "#333",
    color: "#fff",
    border: "none",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
  },
  outlineBtn: {
    background: "transparent",
    border: "1px solid #333",
    padding: "8px 14px",
    borderRadius: 6,
    cursor: "pointer",
  },
  backBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    marginBottom: 16,
    fontSize: 14,
    color: "#555",
  },
  cartItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 0",
    borderBottom: "1px solid #eee",
    gap: 10,
  },
  removeBtn: {
    background: "none",
    border: "none",
    color: "red",
    cursor: "pointer",
  },
};

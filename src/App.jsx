import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import ProductDetails from "./ProductDetails";
import PageHeader from "./PageHeader";

// ======= GET ALL PRODUCTS =======
function ProductList() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="page">
      <PageHeader title="All Products" subtitle="Browse our full collection" color="#007bff" />
      <div className="grid">
        {products.map((p) => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.title} />
            <h3>{p.title}</h3>
            <p>${p.price}</p>
            <button onClick={() => navigate(`/product/${p.id}`)}>Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// ======= CREATE A PRODUCT =======
function CreateProduct() {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    fetch("https://fakestoreapi.com/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, price }),
    })
      .then((res) => res.json())
      .then((data) => setResult(data));
  };

  return (
    <div className="create-page">
      <h2>Create Product</h2>
      <form onSubmit={handleSubmit}>
        <input placeholder="Product name" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input placeholder="Price" value={price} onChange={(e) => setPrice(e.target.value)} />
        <button type="submit">Create</button>
      </form>

      {result && (
        <div className="result-box">
          <p>✅ Product created!</p>
          <p>ID: {result.id}</p>
          <p>Name: {result.title}</p>
          <p>Price: ${result.price}</p>
        </div>
      )}
    </div>
  );
}

// ======= APP + ROUTES =======
export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <a href="/">All Products</a>
        <a href="/create">Create Product</a>
      </nav>

      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/create" element={<CreateProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

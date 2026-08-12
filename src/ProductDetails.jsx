import { useParams, useNavigate } from "react-router-dom";

const products = [
  { id: 1, name: "Headphones", price: 79.99, category: "Electronics" },
  { id: 2, name: "Sneakers", price: 120.0, category: "Footwear" },
  { id: 3, name: "Smart Watch", price: 199.99, category: "Electronics" },
  { id: 4, name: "Backpack", price: 89.99, category: "Bags" },
  { id: 5, name: "Sunglasses", price: 55.0, category: "Accessories" },
  { id: 6, name: "Keyboard", price: 149.99, category: "Electronics" },
];

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === Number(id));

  return (
    <div>
      <button onClick={() => navigate("/")}>← Back</button>
      <h2>{product.name}</h2>
      <p>{product.category}</p>
      <p>${product.price}</p>
    </div>
  );
}

export default ProductDetails;

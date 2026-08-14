import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import PageHeader from "./PageHeader";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);

  if (!product) return <p className="page">Loading...</p>;

  return (
    <div className="details-page">
      <button className="back-btn" onClick={() => navigate("/")}>← Back</button>
      <PageHeader title={product.title} subtitle={product.category} color="#28a745" />
      <img src={product.image} alt={product.title} />
      <p>${product.price}</p>
      <p>{product.description}</p>
    </div>
  );
}

export default ProductDetails;

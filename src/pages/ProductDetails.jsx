import React from "react";
import { useParams } from "react-router-dom";

const ProductDetails = ({ addToCart }) => {
  const { id } = useParams();
  const product = { id, name: "Sample Product", brand: "BrandX", price: 999 }; // mock, fetch in real app

  return (
    <div className="container mt-4">
      <h2>{product.name}</h2>
      <p>{product.brand}</p>
      <p>₹{product.price}</p>
      <button className="btn btn-primary" onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  );
};

export default ProductDetails;

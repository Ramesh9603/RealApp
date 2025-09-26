

import React from "react";
import { useCart } from "../Context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="card">
      <img src={product.image} alt={product.title} className="card-img" />
      <div className="card-body">
        <h3>{product.title}</h3>
        <p className="muted">{product.description}</p>
        <div className="card-footer">
          <strong>₹{product.price}</strong>
          <button className="btn" onClick={() => addToCart(product)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

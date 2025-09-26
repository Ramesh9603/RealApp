

import React from "react";
import { useCart } from "../Context/CartContext";

export default function Cart({ onCheckout }) {
  const { items, removeFromCart, updateQty } = useCart();

  const total = items.reduce((s, it) => s + it.qty * it.price, 0);

  if (items.length === 0) {
    return (
      <section>
        <h2 className="section-title">Your Cart</h2>
        <p>Your cart is empty. Add some products to continue.</p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="section-title">Your Cart</h2>
      <div className="cart-list">
        {items.map((it) => (
          <div key={it.id} className="cart-item">
            <img src={it.image} alt={it.title} />
            <div className="cart-item-info">
              <h4>{it.title}</h4>
              <p className="muted">₹{it.price} each</p>
              <div className="qty-control">
                <button onClick={() => updateQty(it.id, it.qty - 1)}>-</button>
                <span>{it.qty}</span>
                <button onClick={() => updateQty(it.id, it.qty + 1)}>+</button>
              </div>
            </div>
            <div className="cart-item-actions">
              <p>₹{it.qty * it.price}</p>
              <button className="btn-link" onClick={() => removeFromCart(it.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="cart-summary">
        <h3>Total: ₹{total}</h3>
        <button className="btn primary" onClick={onCheckout}>
          Proceed to Checkout
        </button>
      </div>
    </section>
  );
}



import React, { useState } from "react";
import { useCart } from "../Context/CartContext";
import { playOrderSound } from "../utils/Sound";

export default function Checkout({ onOrderComplete, onBack }) {
  const { items, clearCart } = useCart();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    paymentMethod: "",
  });

  const total = items.reduce((s, it) => s + it.qty * it.price, 0);

  function handlePlaceOrder(e) {
    e.preventDefault();
    if (!form.name || !form.phone || !form.address) {
      alert("Please fill name, phone, and address.");
      return;
    }
    setLoading(true);
    // simulate network delay & order processing
    setTimeout(() => {
      const order = {
        id: "ORD" + Date.now(),
        createdAt: new Date().toISOString(),
        items: items,
        total,
        customer: { ...form },
      };
      setLoading(false);
      // clear cart
      clearCart();
      // play confirmation sound
      playOrderSound();
      onOrderComplete(order);
    }, 1400);
  }

  return (
    <section>
      <h2 className="section-title">Checkout</h2>
      <div className="checkout-grid">
        <form className="checkout-form" onSubmit={handlePlaceOrder}>
          <label>
            Full name
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label>
            Phone
            <input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </label>
          <label>
            Address
            <textarea
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
            />
          </label>
          <label>
            Payment method
            <select
              value={form.paymentMethod}
              onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}
            >
              <option value="cod">Cash on Delivery</option>
              <option value="card">Card</option>
              <option value="upi">UPI</option>
            </select>
          </label>

          <div className="checkout-actions">
            <button type="button" className="btn-link" onClick={onBack}>
              Back to Cart
            </button>
            <button className="btn primary" disabled={loading}>
              {loading ? "Placing order..." : `Place Order · ₹${total}`}
            </button>
          </div>
        </form>

        <aside className="checkout-summary">
          <h3>Order Summary</h3>
          <ul>
            {items.map((it) => (
              <li key={it.id}>
                {it.title} × {it.qty} <span>₹{it.qty * it.price}</span>
              </li>
            ))}
          </ul>
          <hr />
          <h4>Total: ₹{total}</h4>
        </aside>
      </div>
    </section>
  );
}

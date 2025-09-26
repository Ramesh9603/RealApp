

import React from "react";

export default function OrderSuccess({ order, onContinue }) {
  if (!order) {
    return (
      <section>
        <h2 className="section-title">No recent order</h2>
        <p>It looks like you haven't placed an order yet.</p>
      </section>
    );
  }

  return (
    <section className="success">
      <div className="success-card">
        <h2>🎉 Your Order is Confirmed!</h2>
        <p className="muted">Order ID: <strong>{order.id}</strong></p>
        <p>Placed on: {new Date(order.createdAt).toLocaleString()}</p>

        <div className="order-items">
          {order.items.map((it) => (
            <div key={it.id} className="order-item">
              <img src={it.image} alt={it.title} />
              <div>
                <h4>{it.title}</h4>
                <p className="muted">Qty: {it.qty}</p>
              </div>
              <div>₹{it.qty * it.price}</div>
            </div>
          ))}
        </div>

        <div className="success-footer">
          <h3>Total paid: ₹{order.total}</h3>
          <button className="btn primary" onClick={onContinue}>
            Continue shopping
          </button>
        </div>
      </div>
    </section>
  );
}

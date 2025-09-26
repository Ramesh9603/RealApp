

import React from "react";
import { useCart } from "../Context/CartContext";

export default function Header({ route, setRoute }) {
  const { items } = useCart();
  const count = items.reduce((s, it) => s + it.qty, 0);

  return (
    <header className="header">
      <div className="container header-inner">
        <div className="brand" onClick={() => setRoute("home")}>
          <h1>RAM GROCERIES SHOP</h1>
          <small>With pure love</small>
        </div>
        <nav className="nav">
          <button
            className={`btn-link ${route === "home" ? "active" : ""}`}
            onClick={() => setRoute("home")}
          >
            Products
          </button>
          <button
            className={`btn-link ${route === "cart" ? "active" : ""}`}
            onClick={() => setRoute("cart")}
          >
            Cart ({count})
          </button>
        </nav>
      </div>
    </header>
  );
}

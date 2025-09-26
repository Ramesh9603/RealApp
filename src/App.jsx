


import React, { useState } from "react";
import Header from "./Components/Header";
import ProductList from "./Components/ProductList";
import Cart from "./Components/Cart";
import Checkout from "./Components/CheckOut";
import OrderSuccess from "./Components/OrderSuccess";

export default function App() {
  // simple route state (no react-router required)
  const [route, setRoute] = useState("home"); // 'home' | 'cart' | 'checkout' | 'success'
  const [lastOrder, setLastOrder] = useState(null);

  return (
    <div className="app">
      <Header route={route} setRoute={setRoute} />
      <main className="container">
        {route === "home" && <ProductList />}
        {route === "cart" && <Cart onCheckout={() => setRoute("checkout")} />}
        {route === "checkout" && (
          <Checkout
            onOrderComplete={(order) => {
              setLastOrder(order);
              setRoute("success");
            }}
            onBack={() => setRoute("cart")}
          />
        )}
        {route === "success" && (
          <OrderSuccess order={lastOrder} onContinue={() => setRoute("home")} />
        )}
      </main>
      <footer className="footer">
        Built with ❤️ — Ramesh G
      </footer>
    </div>
  );
}










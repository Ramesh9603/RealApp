

import React from "react";
import products from "../data/Products";
import ProductCard from "./ProductCard";

export default function ProductList() {
  return (
    <section>
      <h2 className="section-title">Products</h2>
      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}

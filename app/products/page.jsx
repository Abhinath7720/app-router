"use client";

import { products } from "../lib/products";
import { useCart } from "../lib/cart-store";
import ProductCard from "../components/ProductCard";

export const dynamic = "force-static";

export default function Page() {
  const add = useCart((s) => s.add);
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} onAdd={add} />
      ))}
    </div>
  );
}

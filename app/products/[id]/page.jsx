"use client";

import { products } from "../../lib/products";
import { notFound } from "next/navigation";
import { useCart } from "../../lib/cart-store";

export default function Page({ params }) {
  const product = products.find((p) => p.id === params.id);
  if (!product) return notFound();

  const add = useCart((s) => s.add);

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <img
        src={product.image}
        alt={product.title}
        className="w-full  object-cover rounded-2xl border"
      />
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="text-neutral-600">{product.description}</p>
        <div className="text-xl font-semibold">₹{product.price}</div>
        <button
          onClick={() => add(product)}
          className="px-4 py-2 border rounded-xl"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

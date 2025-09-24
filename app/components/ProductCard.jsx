"use client";

import Link from "next/link";

export default function ProductCard({ product, onAdd }) {
  return (
    <div className="rounded-2xl overflow-hidden border shadow-sm hover:shadow-md transition">
      <img
        src={product.image}
        alt={product.title}
        className="w-full object-cover"
      />
      <div className="p-4 space-y-2">
        <h3 className="font-semibold line-clamp-1">{product.title}</h3>
        <p className="text-sm text-neutral-500 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between pt-2">
          <span className="font-bold">₹{product.price}</span>
          <div className="flex gap-2">
            <Link
              href={`/products/${product.id}`}
              className="text-sm underline"
            >
              View
            </Link>
            <button
              onClick={() => onAdd(product)}
              className="text-sm px-3 py-1 border rounded-lg"
            >
              Add
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

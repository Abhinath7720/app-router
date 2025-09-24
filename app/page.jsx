"use client";

import Link from "next/link";
import { products } from "./lib/products";
import ProductCard from "./components/ProductCard";
import { useCart } from "./lib/cart-store";

export default function Page() {
  const add = useCart((s) => s.add);

  return (
    <main className="space-y-16">
      <section className="relative bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-3xl overflow-hidden">
        <div className="container py-24 text-center space-y-6">
          <h1 className="text-4xl sm:text-5xl font-bold">Welcome to MyShop</h1>
          <p className="text-lg text-white/90">
            Find the best products at unbeatable prices.
          </p>
          <Link
            href="/products"
            className="inline-block px-6 py-3 bg-white text-indigo-600 font-medium rounded-xl shadow hover:shadow-md"
          >
            Shop Now
          </Link>
        </div>
      </section>

      <section className="container space-y-8">
        <h2 className="text-2xl font-bold text-center">Featured Products</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.slice(0, 3).map((p) => (
            <ProductCard key={p.id} product={p} onAdd={add} />
          ))}
        </div>
        <div className="text-center">
          <Link
            href="/products"
            className="inline-block px-4 py-2 border rounded-xl"
          >
            View All Products
          </Link>
        </div>
      </section>

      <section className="container text-center space-y-4">
        <h2 className="text-2xl font-bold">Why Shop With Us?</h2>
        <p className="text-neutral-600 max-w-2xl mx-auto">
          We bring you a curated selection of high-quality products, excellent
          customer service, and fast shipping. Shop with confidence today.
        </p>
      </section>
    </main>
  );
}

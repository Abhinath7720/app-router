"use client";
import Link from "next/link";
import { useCart } from "../lib/cart-store";

export default function Navbar() {
  const items = useCart((s) => s.items);
  const count = items.reduce((n, i) => n + i.qty, 0);
  return (
    <header className="border-b sticky top-0 bg-white/70 dark:bg-neutral-950/70 backdrop-blur z-50">
      <nav className="container flex items-center justify-between py-4">
        <Link href="/" className="font-bold text-xl">MyShop</Link>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/products">Products</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/cart" className="inline-flex items-center px-3 py-1 rounded-full border">
            Cart <span className="ml-2 text-xs px-2 py-0.5 rounded-full border">{count}</span>
          </Link>
        </div>
      </nav>
    </header>
  );
}

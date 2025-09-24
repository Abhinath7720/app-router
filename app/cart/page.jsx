"use client";
import { useCart } from "../lib/cart-store";

export default function Page() {
  const { items, add, remove, clear, total } = useCart();

  return (
    <section className="container py-12 space-y-8">
      <h1 className="text-3xl font-bold text-center">Your Shopping Cart</h1>

      {items.length === 0 ? (
        <div className="text-center py-20 border rounded-2xl bg-neutral-50 dark:bg-neutral-900">
          <p className="text-lg text-neutral-600 dark:text-neutral-300">
            Your cart is empty. Start shopping to add items here!
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          <ul className="space-y-4">
            {items.map((i) => (
              <li
                key={i.id}
                className="flex items-center justify-between p-4 border rounded-xl shadow-sm bg-white dark:bg-neutral-950"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={i.image}
                    className="w-20 h-20 rounded-lg object-cover border"
                    alt={i.title}
                  />
                  <div>
                    <h2 className="font-semibold text-lg">{i.title}</h2>

                    <div className="flex items-center gap-3 mt-2">
                      <button
                        onClick={() => remove(i.id)}
                        className="w-8 h-8 flex items-center justify-center border rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
                      >
                        –
                      </button>
                      <span className="px-2 font-medium">{i.qty}</span>
                      <button
                        onClick={() => add(i)}
                        className="w-8 h-8 flex items-center justify-center border rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <span className="font-semibold text-indigo-600">
                    ₹{i.price * i.qty}
                  </span>
                  <button
                    onClick={() => remove(i.id, true)}
                    className="text-sm px-3 py-1 border rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-600 transition"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="p-6 border rounded-2xl shadow-md bg-white dark:bg-neutral-950">
            <div className="flex items-center justify-between mb-4">
              <span className="text-lg font-medium">Subtotal</span>
              <span className="text-xl font-bold text-indigo-600">
                ₹{total()}
              </span>
            </div>

            <div className="flex items-center justify-between gap-4">
              <button
                onClick={clear}
                className="w-1/3 px-4 py-2 border rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
              >
                Clear Cart
              </button>
              <button className="w-2/3 px-4 py-2 bg-indigo-600 text-white rounded-xl shadow hover:bg-indigo-700 transition">
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

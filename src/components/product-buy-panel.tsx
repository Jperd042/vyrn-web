"use client";

import { useEffect, useState } from "react";
import { formatPrice, type Product } from "@/lib/products";

type ProductBuyPanelProps = {
  product: Product;
};

export function ProductBuyPanel({ product }: ProductBuyPanelProps) {
  const [size, setSize] = useState(product.sizes[0] ?? "OS");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  useEffect(() => {
    setSize(product.sizes[0] ?? "OS");
    setQuantity(1);
    setMessage("");
  }, [product.id, product.sizes]);

  function decreaseQuantity() {
    setQuantity((current) => Math.max(1, current - 1));
  }

  function increaseQuantity() {
    setQuantity((current) => current + 1);
  }

  function prepareCheckout() {
    setMessage(`${product.name} in ${size} is ready for checkout integration.`);
  }

  return (
    <section className="grid gap-6 border border-white/10 bg-smoke p-5 sm:p-6" aria-label={`${product.name} purchase options`}>
      <div>
        <p className="text-xs font-bold uppercase text-ash">{product.category}</p>
        <p className="mt-2 text-2xl font-black text-bone">{formatPrice(product)}</p>
      </div>

      <div>
        <h2 className="text-sm font-black uppercase text-bone">Size</h2>
        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
          {product.sizes.map((option) => (
            <button
              key={option}
              type="button"
              aria-label={`Select size ${option}`}
              aria-pressed={size === option}
              className={`focus-ring min-h-11 border px-3 text-sm font-black uppercase transition ${
                size === option ? "border-steel bg-steel text-ink" : "border-white/15 bg-ink text-bone hover:border-steel"
              }`}
              onClick={() => setSize(option)}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div role="group" aria-label="Quantity" className="grid gap-3">
        <h2 className="text-sm font-black uppercase text-bone">Quantity</h2>
        <div className="grid w-full grid-cols-[3rem_1fr_3rem] border border-white/15 bg-ink">
          <button
            type="button"
            aria-label="Decrease quantity"
            className="focus-ring min-h-12 text-xl font-bold text-bone transition hover:bg-white/10"
            onClick={decreaseQuantity}
          >
            -
          </button>
          <span className="grid min-h-12 place-items-center border-x border-white/15 text-base font-black text-bone">
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            className="focus-ring min-h-12 text-xl font-bold text-bone transition hover:bg-white/10"
            onClick={increaseQuantity}
          >
            +
          </button>
        </div>
      </div>

      <button
        type="button"
        className="focus-ring min-h-12 border border-steel bg-steel px-5 text-sm font-black uppercase text-ink transition hover:bg-bone"
        onClick={prepareCheckout}
      >
        Prepare checkout
      </button>

      <div className="grid gap-2 text-sm leading-6 text-ash" aria-live="polite">
        {message ? <p className="text-bone">{message}</p> : null}
        <p>Live payment processing is not enabled in this preview build.</p>
      </div>
    </section>
  );
}

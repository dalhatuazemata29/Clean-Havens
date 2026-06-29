"use client";

import { useState } from "react";
import { useCart, type CartItem } from "@/lib/cart-context";

type Props = {
  item: Omit<CartItem, "quantity">;
  quantity?: number;
  className?: string;
  label?: string;
  fullWidth?: boolean;
};

export function AddToCartButton({
  item,
  quantity = 1,
  className = "",
  label = "Add to cart",
  fullWidth = true,
}: Props) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <button
      onClick={() => {
        addItem(item, quantity);
        setAdded(true);
        setTimeout(() => setAdded(false), 1400);
      }}
      className={`group relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-full bg-heaven-600 px-7 text-sm font-semibold text-white transition-all hover:bg-heaven-700 active:scale-[0.98] ${
        fullWidth ? "w-full" : ""
      } ${className}`}
    >
      <span
        className={`flex items-center gap-2 transition-transform duration-300 ${
          added ? "-translate-y-10" : "translate-y-0"
        }`}
      >
        {label}
      </span>
      <span
        className={`absolute inset-0 flex items-center justify-center gap-2 transition-transform duration-300 ${
          added ? "translate-y-0" : "translate-y-10"
        }`}
      >
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M5 12.5l4 4 10-10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Added to cart
      </span>
    </button>
  );
}

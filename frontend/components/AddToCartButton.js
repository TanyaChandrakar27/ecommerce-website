"use client";

import { useCart } from "../context/CartContext";

export default function AddToCartButton({ product, label = "Add to Cart" }) {
  const { addToCart } = useCart();

  return (
    <button
      type="button"
      className="btn btn-primary"
      onClick={() => addToCart(product)}
    >
      {label}
    </button>
  );
}

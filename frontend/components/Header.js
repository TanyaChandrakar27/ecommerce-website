"use client";

import Link from "next/link";
import { useCart } from "../context/CartContext";
import "./Header.css";

export default function Header() {
  const { cartCount } = useCart();

  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo">
          ShopEase
        </Link>

        <nav className="nav">
          <Link href="/">Home</Link>
          <Link href="/products">Shop</Link>
          <Link href="/cart" className="cart-link">
            Cart
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>
        </nav>
      </div>
    </header>
  );
}

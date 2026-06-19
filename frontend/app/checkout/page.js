"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import { placeOrder } from "../../lib/api";
import "./checkout.css";

export default function CheckoutPage() {
  const { cart, total, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    setFormData((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const result = await placeOrder({
        ...formData,
        items: cart,
      });

      clearCart();
      setStatus({
        type: "success",
        message: `${result.message} Your order ID is ${result.orderId}.`,
      });
      setFormData({ name: "", email: "", address: "" });
    } catch {
      setStatus({
        type: "error",
        message: "Could not place order. Make sure the backend server is running.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (cart.length === 0 && status.type !== "success") {
    return (
      <div className="empty-state">
        <h1 className="page-title">Checkout</h1>
        <p>Your cart is empty. Add items before checking out.</p>
        <Link href="/products" className="hero-btn">
          Go to Shop
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">Checkout</h1>
      <p className="page-subtitle">Enter your details to complete the order.</p>

      {status.message && (
        <div
          className={
            status.type === "success" ? "success-message" : "error-message"
          }
        >
          {status.message}
        </div>
      )}

      {status.type !== "success" && (
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <label>
              Full Name
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </label>

            <label>
              Shipping Address
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                rows={4}
                required
              />
            </label>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Placing Order..." : "Place Order"}
            </button>
          </form>

          <aside className="checkout-summary">
            <h2>Order Total</h2>
            <p className="checkout-total">${total.toFixed(2)}</p>
            <ul className="checkout-items">
              {cart.map((item) => (
                <li key={item.id}>
                  {item.name} x {item.quantity}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      )}

      {status.type === "success" && (
        <Link href="/products" className="hero-btn">
          Continue Shopping
        </Link>
      )}
    </div>
  );
}

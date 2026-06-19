import "./globals.css";
import Header from "../components/Header";
import { CartProvider } from "../context/CartContext";

export const metadata = {
  title: "ShopEase - Simple E-Commerce",
  description: "A simple online store built with Next.js and Node.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Header />
          <main className="main-content">{children}</main>
          <footer className="footer">
            <p>&copy; 2026 ShopEase. Built with Next.js and Node.js.</p>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}

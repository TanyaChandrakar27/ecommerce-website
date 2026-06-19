import Link from "next/link";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../lib/api";

export default async function Home() {
  let products = [];

  try {
    products = await getProducts();
  } catch {
    products = [];
  }

  const featuredProducts = products.slice(0, 3);

  return (
    <div>
      <section className="hero">
        <h1>Welcome to ShopEase</h1>
        <p>
          Discover quality gadgets and accessories at great prices. Browse our
          collection and shop with ease.
        </p>
        <Link href="/products" className="hero-btn">
          Shop Now
        </Link>
      </section>

      <section>
        <h2 className="section-title">Featured Products</h2>

        {featuredProducts.length === 0 ? (
          <div className="empty-state">
            <p>Could not load products. Make sure the backend server is running.</p>
            <Link href="/products" className="hero-btn">
              Try Again
            </Link>
          </div>
        ) : (
          <div className="product-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

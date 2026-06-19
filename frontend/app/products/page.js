import ProductCard from "../../components/ProductCard";
import { getProducts } from "../../lib/api";

export default async function ProductsPage() {
  let products = [];
  let error = false;

  try {
    products = await getProducts();
  } catch {
    error = true;
  }

  return (
    <div>
      <h1 className="page-title">All Products</h1>
      <p className="page-subtitle">Browse our full collection of items.</p>

      {error ? (
        <div className="error-message">
          Could not load products. Start the backend with{" "}
          <code>npm run dev</code> in the backend folder.
        </div>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

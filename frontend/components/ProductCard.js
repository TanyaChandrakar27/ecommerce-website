import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "./AddToCartButton";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link href={`/products/${product.id}`} className="product-image-link">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={400}
          className="product-image"
        />
      </Link>

      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <Link href={`/products/${product.id}`}>
          <h3>{product.name}</h3>
        </Link>
        <p className="product-price">${product.price.toFixed(2)}</p>
        <AddToCartButton product={product} />
      </div>
    </article>
  );
}

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "../../../components/AddToCartButton";
import { getProduct } from "../../../lib/api";
import "./product-detail.css";

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="product-detail">
      <Link href="/products" className="back-link">
        &larr; Back to Shop
      </Link>

      <div className="product-detail-grid">
        <div className="product-detail-image">
          <Image
            src={product.image}
            alt={product.name}
            width={500}
            height={500}
          />
        </div>

        <div className="product-detail-info">
          <span className="product-category">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="product-detail-price">${product.price.toFixed(2)}</p>
          <p className="product-detail-description">{product.description}</p>
          <AddToCartButton product={product} label="Add to Cart" />
        </div>
      </div>
    </div>
  );
}

import type { Product } from "../types/product";
import { formatRupiah } from "../utils/format";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const isOutOfStock = product.stock === 0;

  return (
    <article className="product-card">
      <div className="product-card-header">
        <h3>{product.name}</h3>
        {product.status === "draft" && <span className="badge">Draft</span>}
      </div>

      <p className="product-description">{product.description}</p>

      <p className="product-price">{formatRupiah(product.price)}</p>

      <p className={isOutOfStock ? "stock-warning" : ""}>
        {isOutOfStock ? "Stok habis" : `Stok: ${product.stock}`}
      </p>

      <footer className="product-footer">
        <span>UMKM: {product.merchant_name}</span>
        <span className="product-sku">{product.sku}</span>
      </footer>
    </article>
  );
}

export default ProductCard;

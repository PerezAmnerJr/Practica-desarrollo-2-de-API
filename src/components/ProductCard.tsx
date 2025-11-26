import type { Product } from '../types'
import './ProductCard.css'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const handleAddToCart = () => {
    alert(`"${product.title}" agregado al carrito`)
  }

  return (
    <div className="product-card">
      <div className="product-image-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </div>
      <div className="product-content">
        <h3 className="product-title">{product.title}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description.substring(0, 80)}...</p>

        <div className="product-footer">
          <div className="product-price-rating">
            <span className="product-price">${product.price.toFixed(2)}</span>
            {product.rating && (
              <div className="product-rating">
                <span className="stars">⭐</span>
                <span className="rating-value">{product.rating.rate}</span>
                <span className="rating-count">({product.rating.count})</span>
              </div>
            )}
          </div>
          <button
            className="add-to-cart-btn"
            onClick={handleAddToCart}
          >
            🛒 Agregar
          </button>
        </div>
      </div>
    </div>
  )
}

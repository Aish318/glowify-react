import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import { useCatalog } from '../context/CatalogContext'
import ProductImage from './ProductImage'
import { CartIcon, StarIcon } from './Icons'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  const { categoryLabel } = useCatalog()
  const navigate = useNavigate()

  // Dono buttons product cart mein daal kar Cart page khol dete hain
  const handleAdd = () => {
    addToCart(product.id)
    navigate('/cart')
  }

  return (
    <article className="product-card">
      <div className="product-image">
        <ProductImage src={product.image} alt={product.name} />
        <span className="badge">{product.badge}</span>
      </div>
      <div className="product-body">
        <span className="eyebrow">{categoryLabel(product.category)}</span>
        <h3>{product.name}</h3>
        <p className="desc">{product.desc}</p>
        <div className="rating">
          {Array.from({ length: 5 }).map((_, i) => <StarIcon key={i} />)}
          <span>{product.rating} ({product.reviews} reviews)</span>
        </div>
        <div className="price-row">
          <strong>{formatPrice(product.price)}</strong>
          <span>{product.size}</span>
        </div>
        <div className="card-buttons">
          <button className="btn btn-primary" onClick={handleAdd}>
            <CartIcon size={15} /> Add to Cart
          </button>
          <button className="btn btn-outline" onClick={handleAdd}>Shop Now</button>
        </div>
      </div>
    </article>
  )
}

import { Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import { ArrowIcon } from '../components/Icons'
import { bestSellerIds, categories, products } from '../data/products'

const categoryImages = {
  cleanser: '/images/cat-cleanser.jpg',
  serums: '/images/cat-serums.jpg',
  moisturizer: '/images/cat-moisturizer.jpg',
}

export default function Home() {
  const bestSellers = bestSellerIds.map((id) => products.find((p) => p.id === id))

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <p className="kicker">SKINCARE.BEAUTY.SELFCARE</p>
            <h1>Your Skin,<br />Your Natural Glow</h1>
            <p className="muted">Discover skincare that makes you feel beautiful, confident and glowing every day.</p>
            <Link to="/category/serums" className="btn btn-primary btn-pill">Shop Now</Link>
          </div>
          <ProductImage src="/images/hero.jpg" alt="GlowiFy serums" className="hero-image" />
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">........SHOP BY CATEGORY........</h2>
        <div className="category-grid">
          {categories.map((c) => (
            <Link key={c.slug} to={`/category/${c.slug}`} className="category-card">
              <ProductImage src={categoryImages[c.slug]} alt={c.name} label={c.title} />
              <h3>{c.title}</h3>
              <span className="explore">EXPLORE <ArrowIcon /></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">........OUR BEST SELLERS........</h2>
        <div className="product-grid">
          {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  )
}

import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import ProductImage from '../components/ProductImage'
import { useCatalog } from '../context/CatalogContext'
import NotFound from './NotFound'

const sorters = {
  popular: (a, b) => b.reviews - a.reviews,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
}

export default function Category() {
  const { slug } = useParams()
  const { categories, products } = useCatalog()
  const [sort, setSort] = useState('popular')
  const category = categories.find((c) => c.slug === slug)

  const list = useMemo(
    () => products.filter((p) => p.category === slug).sort(sorters[sort]),
    [slug, sort, products]
  )

  if (!category) return <NotFound />

  return (
    <>
      <section className="banner">
        <div className="container banner-inner">
          <div className="banner-text">
            <p className="breadcrumb">
              <Link to="/">Home</Link> / <span>Skin Care</span> / <span>{category.name}</span>
            </p>
            <p className="kicker">SKINCARE.BEAUTY.SELFCARE</p>
            <h1>{category.title}</h1>
            <p className="muted">{category.description}</p>
          </div>
          <ProductImage src={category.banner} alt={category.name} className="banner-image" label={category.title} />
        </div>
      </section>

      <section className="container section">
        <div className="toolbar">
          <h2 className="section-title left">........OUR {category.title} COLLECTION........</h2>
          <div className="toolbar-right">
            <span className="muted">{list.length} Products</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort products">
              <option value="popular">Sort by: Popular</option>
              <option value="rating">Sort by: Rating</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>
          </div>
        </div>
        <div className="product-grid">
          {list.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  )
}

import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useState } from 'react'
import { formatPrice } from '../data/products'
import { useCatalog } from '../context/CatalogContext'
import { api } from '../api'
import ProductImage from '../components/ProductImage'
import Steps from '../components/Steps'
import { BackIcon, LockIcon, MinusIcon, PlusIcon, TrashIcon, TruckIcon } from '../components/Icons'

export default function Cart() {
  const { items, count, subtotal, shipping, discount, promoCode, total, increase, decrease, removeItem, setPromo } = useCart()
  const { categoryLabel } = useCatalog()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [promoMsg, setPromoMsg] = useState({ type: '', text: '' })

  const applyPromo = async () => {
    try {
      const r = await api.validatePromo(code, subtotal)
      setPromo({ code: r.code, discount: r.discount, forSubtotal: subtotal })
      setPromoMsg({ type: 'ok', text: `${r.code} applied — you save ${formatPrice(r.discount)}` })
    } catch (e) {
      setPromo(null)
      setPromoMsg({ type: 'err', text: e.message })
    }
  }

  return (
    <div className="container page">
      <div className="page-head">
        <h1 className="section-title">........YOUR SHOPPING CART........</h1>
        <Steps active={0} />
      </div>

      {items.length === 0 ? (
        <div className="empty box">
          <h2>Your cart is empty</h2>
          <p className="muted">Looks like you haven’t added anything yet.</p>
          <Link to="/category/serums" className="btn btn-primary btn-pill">Start Shopping</Link>
        </div>
      ) : (
        <div className="two-col">
          <div>
            <div className="box cart-box">
              <div className="cart-head">
                <span>PRODUCT</span><span>PRICE</span><span>QUANTITY</span><span>TOTAL</span>
              </div>
              {items.map((item) => (
                <div className="cart-row" key={item.id}>
                  <div className="cart-product">
                    <ProductImage src={item.image} alt={item.name} className="thumb" label="" />
                    <div>
                      <span className="eyebrow">{categoryLabel(item.category)}</span>
                      <h3>{item.name}</h3>
                      <p className="muted small">Size: {item.size}</p>
                      <button className="remove" onClick={() => removeItem(item.id)}>
                        <TrashIcon /> Remove
                      </button>
                    </div>
                  </div>
                  <span className="cart-price" data-label="Price">{formatPrice(item.price)}</span>
                  <div className="stepper" data-label="Quantity">
                    <button onClick={() => decrease(item.id)} disabled={item.qty <= 1} aria-label="Decrease quantity">
                      <MinusIcon />
                    </button>
                    <span aria-live="polite">{item.qty}</span>
                    <button className="plus" onClick={() => increase(item.id)} aria-label="Increase quantity">
                      <PlusIcon />
                    </button>
                  </div>
                  <strong className="cart-total" data-label="Total">{formatPrice(item.lineTotal)}</strong>
                </div>
              ))}
            </div>
            <Link to="/" className="text-link"><BackIcon /> CONTINUE SHOPPING</Link>
          </div>

          <aside className="box summary">
            <h2>ORDER SUMMARY</h2>
            <hr />
            <div className="line"><span>Subtotal ({count} items)</span><span>{formatPrice(subtotal)}</span></div>
            <div className="line"><span>Shipping</span><span className={shipping ? '' : 'free'}>{shipping ? formatPrice(shipping) : 'FREE'}</span></div>
            <div className="promo">
              <input placeholder="Promo code" aria-label="Promo code" value={code} onChange={(e) => setCode(e.target.value)} />
              <button className="btn btn-outline" onClick={applyPromo} disabled={!code.trim()}>Apply</button>
            </div>
            {promoMsg.text && <p className={promoMsg.type === 'err' ? 'form-error' : 'muted small'}>{promoMsg.text}</p>}
            {discount > 0 && (
              <div className="line"><span>Discount ({promoCode})</span><span className="free">- {formatPrice(discount)}</span></div>
            )}
            <hr />
            <div className="line total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/checkout')}>
              <LockIcon /> Proceed to Checkout
            </button>
            <div className="note">
              <TruckIcon />
              <span>Free delivery on orders above Rs. 3,000. Cash on delivery available all over Pakistan.</span>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}

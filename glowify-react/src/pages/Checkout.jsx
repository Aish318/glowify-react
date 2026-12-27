import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import ProductImage from '../components/ProductImage'
import Steps from '../components/Steps'
import { api } from '../api'
import { BackIcon, CardIcon, CashIcon, LockIcon } from '../components/Icons'

const empty = {
  fullName: '', email: '', mobile: '',
  address: '', city: '', province: '', postal: '',
  cardNumber: '', cardName: '', expiry: '', cvv: '',
}

function validate(f, payment) {
  const e = {}
  if (f.fullName.trim().length < 3) e.fullName = 'Please enter your full name'
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Please enter a valid email'
  if (!/^(\+92|0)3\d{9}$/.test(f.mobile.replace(/[\s-]/g, ''))) e.mobile = 'Enter a valid number e.g. 03XX XXXXXXX'
  if (f.address.trim().length < 6) e.address = 'Please enter your complete address'
  if (!f.city.trim()) e.city = 'Required'
  if (!f.province.trim()) e.province = 'Required'
  if (payment === 'card') {
    if (f.cardNumber.replace(/\s/g, '').length !== 16) e.cardNumber = 'Card number must be 16 digits'
    if (!f.cardName.trim()) e.cardName = 'Required'
    if (!/^(0[1-9]|1[0-2])\s?\/\s?\d{2}$/.test(f.expiry)) e.expiry = 'Use MM / YY'
    if (!/^\d{3,4}$/.test(f.cvv)) e.cvv = '3 or 4 digits'
  }
  return e
}

// backend ke 'customer.email' jaise keys ko form ke 'email' mein badalta hai
function flatten(fields) {
  return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k.replace(/^customer\./, ''), v]))
}

function Field({ label, name, value, onChange, error, placeholder, type = 'text', ...rest }) {
  return (
    <label className={`field ${error ? 'has-error' : ''}`}>
      <span>{label}</span>
      <input name={name} type={type} value={value} onChange={onChange} placeholder={placeholder} {...rest} />
      {error && <small>{error}</small>}
    </label>
  )
}

export default function Checkout() {
  const { items, subtotal, shipping, discount, promoCode, total, clearCart, setLastOrder } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState(empty)
  const [payment, setPayment] = useState('card')
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState('')

  if (items.length === 0) return <Navigate to="/cart" replace />

  const onChange = (e) => {
    let { name, value } = e.target
    if (name === 'cardNumber') value = value.replace(/\D/g, '').slice(0, 16).replace(/(\d{4})(?=\d)/g, '$1  ')
    if (name === 'cvv') value = value.replace(/\D/g, '').slice(0, 4)
    setForm((f) => ({ ...f, [name]: value }))
  }

  const confirm = async (e) => {
    e.preventDefault()
    const errs = validate(form, payment)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.querySelector('.has-error input')?.focus()
      return
    }
    setServerError('')
    setSubmitting(true)
    try {
      // Card details backend ko nahi bheje jate; sirf payment method.
      const order = await api.placeOrder({
        items: items.map((i) => ({ id: i.id, qty: i.qty })),
        customer: {
          fullName: form.fullName, email: form.email, mobile: form.mobile,
          address: form.address, city: form.city, province: form.province, postal: form.postal,
        },
        paymentMethod: payment,
        promoCode: promoCode || undefined,
      })
      setLastOrder(order)
      clearCart()
      navigate('/order-confirmed')
    } catch (err) {
      setServerError(err.message)
      if (err.fields) setErrors((prev) => ({ ...prev, ...flatten(err.fields) }))
    } finally {
      setSubmitting(false)
    }
  }

  const f = (name) => ({ name, value: form[name], onChange, error: errors[name] })

  return (
    <div className="container page">
      <div className="page-head">
        <h1 className="section-title">........CHECKOUT........</h1>
        <Steps active={1} />
      </div>

      <form className="two-col" onSubmit={confirm} noValidate>
        <div className="stack">
          <section className="box form-box">
            <h2 className="sec"><span>1</span>CONTACT INFORMATION</h2>
            <Field label="Full Name" placeholder="e.g. Ayesha Khan" autoComplete="name" {...f('fullName')} />
            <div className="row">
              <Field label="Email Address" type="email" placeholder="you@example.com" autoComplete="email" {...f('email')} />
              <Field label="Mobile Number" type="tel" placeholder="+92 3XX XXXXXXX" autoComplete="tel" {...f('mobile')} />
            </div>
          </section>

          <section className="box form-box">
            <h2 className="sec"><span>2</span>SHIPPING ADDRESS</h2>
            <Field label="Complete Address" placeholder="House #, Street, Area" autoComplete="street-address" {...f('address')} />
            <div className="row three">
              <Field label="City" placeholder="Lahore" {...f('city')} />
              <Field label="Province" placeholder="Punjab" {...f('province')} />
              <Field label="Postal Code" placeholder="54000" {...f('postal')} />
            </div>
          </section>

          <section className="box form-box">
            <h2 className="sec"><span>3</span>PAYMENT METHOD</h2>

            <div className={`pay-option ${payment === 'card' ? 'selected' : ''}`}>
              <label className="pay-head">
                <input type="radio" name="payment" checked={payment === 'card'} onChange={() => setPayment('card')} />
                <CardIcon />
                <span><b>Credit / Debit Card</b><small>Visa, Mastercard, UnionPay — secure payment</small></span>
              </label>
              {payment === 'card' && (
                <div className="pay-body">
                  <Field label="Card Number" placeholder="1234  5678  9012  3456" inputMode="numeric" autoComplete="cc-number" {...f('cardNumber')} />
                  <Field label="Name on Card" placeholder="As written on card" autoComplete="cc-name" {...f('cardName')} />
                  <div className="row">
                    <Field label="Expiry Date" placeholder="MM / YY" autoComplete="cc-exp" {...f('expiry')} />
                    <Field label="CVV" type="password" placeholder="•••" inputMode="numeric" autoComplete="cc-csc" {...f('cvv')} />
                  </div>
                </div>
              )}
            </div>

            <div className={`pay-option ${payment === 'cod' ? 'selected' : ''}`}>
              <label className="pay-head">
                <input type="radio" name="payment" checked={payment === 'cod'} onChange={() => setPayment('cod')} />
                <CashIcon />
                <span><b>Cash on Delivery</b><small>Pay in cash when your order arrives at your door</small></span>
              </label>
            </div>
          </section>

          <Link to="/cart" className="text-link"><BackIcon /> BACK TO CART</Link>
        </div>

        <aside className="box summary">
          <h2>YOUR ORDER</h2>
          <hr />
          {items.map((i) => (
            <div className="mini-item" key={i.id}>
              <ProductImage src={i.image} alt={i.name} className="thumb sm" label="" />
              <div><h3>{i.name}</h3><p className="muted small">Qty: {i.qty}</p></div>
              <span>{formatPrice(i.lineTotal)}</span>
            </div>
          ))}
          <hr />
          <div className="line"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
          {discount > 0 && <div className="line"><span>Discount ({promoCode})</span><span className="free">- {formatPrice(discount)}</span></div>}
          <div className="line"><span>Shipping</span><span className={shipping ? '' : 'free'}>{shipping ? formatPrice(shipping) : 'FREE'}</span></div>
          <hr />
          <div className="line total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          {serverError && <p className="form-error">{serverError}</p>}
          <button type="submit" className="btn btn-primary btn-lg" disabled={submitting}>
            <LockIcon /> {submitting ? 'Placing order…' : 'Confirm Order'}
          </button>
          <p className="muted small center">By placing your order you agree to GlowiFy’s Terms and Conditions and Privacy Policy.</p>
        </aside>
      </form>
    </div>
  )
}

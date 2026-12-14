import { Link, Navigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../data/products'
import { CheckIcon } from '../components/Icons'

export default function OrderConfirmed() {
  const { lastOrder } = useCart()
  if (!lastOrder) return <Navigate to="/" replace />

  const rows = [
    ['Order Number', '#' + lastOrder.number],
    ['Payment Method', lastOrder.payment],
    ['Order Total', formatPrice(lastOrder.total)],
    ['Estimated Delivery', '3 – 5 working days'],
  ]

  return (
    <div className="container page confirm-page">
      <div className="box confirm-card">
        <div className="success"><CheckIcon /></div>
        <h1>THANK YOU, BEAUTIFUL!</h1>
        <p className="muted">
          {lastOrder.name.split(' ')[0]}, your order has been confirmed. A confirmation has been sent to your email and mobile number.
        </p>
        <div className="details">
          {rows.map(([k, v]) => (
            <div className="line" key={k}><span>{k}</span><b>{v}</b></div>
          ))}
        </div>
        <Link to="/" className="btn btn-primary btn-pill">Continue Shopping</Link>
        <p className="tagline pink">your SKIN &nbsp;your STORY &nbsp;your GLOW</p>
      </div>
    </div>
  )
}

import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { api, getToken } from '../api'
import { useAuth } from '../context/AuthContext'
import { formatPrice } from '../data/products'

export default function Orders() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [orders, setOrders] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!getToken()) return
    api.myOrders().then(setOrders).catch((e) => setError(e.message))
  }, [])

  if (!getToken()) return <Navigate to="/login" replace />

  return (
    <div className="container page">
      <div className="page-head">
        <h1 className="section-title">........MY ORDERS........</h1>
        {user && <p className="muted center">Signed in as {user.name} ({user.email})</p>}
      </div>

      {error && <p className="form-error">{error}</p>}
      {orders === null && !error && <p className="muted center">Loading…</p>}
      {orders?.length === 0 && (
        <div className="empty box">
          <h2>No orders yet</h2>
          <p className="muted">Your orders will show up here once you place one.</p>
          <Link to="/category/serums" className="btn btn-primary btn-pill">Start Shopping</Link>
        </div>
      )}

      <div className="stack">
        {orders?.map((o) => (
          <section className="box form-box" key={o.number}>
            <div className="line"><b>#{o.number}</b><span>{new Date(o.createdAt + 'Z').toLocaleDateString('en-PK')} · {o.status}</span></div>
            {o.items.map((i) => (
              <div className="line" key={i.id}><span>{i.name} × {i.qty}</span><span>{formatPrice(i.lineTotal)}</span></div>
            ))}
            <hr />
            <div className="line total"><span>Total ({o.payment})</span><strong>{formatPrice(o.total)}</strong></div>
          </section>
        ))}
      </div>

      <p className="center">
        <button className="btn btn-outline" onClick={() => { logout(); navigate('/') }}>Sign out</button>
      </p>
    </div>
  )
}

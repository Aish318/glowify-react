import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProductImage from '../components/ProductImage'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const submit = (e) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Please enter a valid email address.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    setError('')
    // TODO: yahan apna backend / auth API lagayein
    navigate('/')
  }

  return (
    <div className="login">
      <div className="login-image">
        <ProductImage src="/images/login.jpg" alt="GlowiFy skincare" label="GlowiFy`" />
      </div>
      <div className="login-side">
        <form className="login-form" onSubmit={submit} noValidate>
          <Link to="/" className="logo">GlowiFy`</Link>
          <h1>HELLO BEAUTIFUL!</h1>
          <p className="muted">Sign in to discover your glow</p>

          <label className="field">
            <span>Email Address</span>
            <input type="email" placeholder="you@example.com" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label className="field">
            <span>Password</span>
            <input type="password" placeholder="••••••••" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </label>

          <a href="#" className="forgot">Forgot password?</a>
          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn-primary btn-lg">Sign In</button>

          <div className="or"><span>OR</span></div>

          <button type="button" className="btn btn-white btn-lg" onClick={() => navigate('/')}>
            <span className="g">G</span> Continue with Google
          </button>

          <p className="muted small">
            New to GlowiFy? <a href="#" className="link">Create an account</a>
          </p>
          <p className="tagline pink">your SKIN &nbsp;your STORY &nbsp;your GLOW</p>
        </form>
      </div>
    </div>
  )
}

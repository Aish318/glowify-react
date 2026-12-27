import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import ProductImage from '../components/ProductImage'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const navigate = useNavigate()
  const { login, register } = useAuth()
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const isRegister = mode === 'register'

  const submit = async (e) => {
    e.preventDefault()
    if (isRegister && form.name.trim().length < 2) return setError('Please enter your name.')
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Please enter a valid email address.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    setError('')
    setBusy(true)
    try {
      if (isRegister) await register(form.name.trim(), form.email, form.password)
      else await login(form.email, form.password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const switchMode = (e) => {
    e.preventDefault()
    setMode(isRegister ? 'login' : 'register')
    setError('')
  }

  return (
    <div className="login">
      <div className="login-image">
        <ProductImage src="/images/login.jpg" alt="GlowiFy skincare" label="GlowiFy`" />
      </div>
      <div className="login-side">
        <form className="login-form" onSubmit={submit} noValidate>
          <Link to="/" className="logo">GlowiFy`</Link>
          <h1>{isRegister ? 'JOIN GLOWIFY!' : 'HELLO BEAUTIFUL!'}</h1>
          <p className="muted">{isRegister ? 'Create your account to start glowing' : 'Sign in to discover your glow'}</p>

          {isRegister && (
            <label className="field">
              <span>Full Name</span>
              <input type="text" placeholder="e.g. Ayesha Khan" autoComplete="name" value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </label>
          )}
          <label className="field">
            <span>Email Address</span>
            <input type="email" placeholder="you@example.com" autoComplete="email" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          <label className="field">
            <span>Password</span>
            <input type="password" placeholder="••••••••" autoComplete={isRegister ? 'new-password' : 'current-password'} value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </label>

          {!isRegister && <a href="#" className="forgot">Forgot password?</a>}
          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="btn btn-primary btn-lg" disabled={busy}>
            {busy ? 'Please wait…' : isRegister ? 'Create Account' : 'Sign In'}
          </button>

          <div className="or"><span>OR</span></div>

          <button type="button" className="btn btn-white btn-lg" onClick={() => navigate('/')}>
            Continue as guest
          </button>

          <p className="muted small">
            {isRegister ? 'Already have an account? ' : 'New to GlowiFy? '}
            <a href="#" className="link" onClick={switchMode}>{isRegister ? 'Sign in' : 'Create an account'}</a>
          </p>
          <p className="tagline pink">your SKIN &nbsp;your STORY &nbsp;your GLOW</p>
        </form>
      </div>
    </div>
  )
}

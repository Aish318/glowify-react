import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container page">
      <div className="empty box">
        <h2>Page not found</h2>
        <p className="muted">The page you are looking for doesn’t exist.</p>
        <Link to="/" className="btn btn-primary btn-pill">Go Home</Link>
      </div>
    </div>
  )
}

import { useState } from 'react'

// Image na mile to khoobsurat pink placeholder dikhata hai
export default function ProductImage({ src, alt, className = '', label }) {
  const [failed, setFailed] = useState(false)

  if (failed || !src) {
    return (
      <div className={`img-placeholder ${className}`} role="img" aria-label={alt}>
        <span>{label ?? alt}</span>
      </div>
    )
  }
  return <img src={src} alt={alt} className={className} loading="lazy" onError={() => setFailed(true)} />
}

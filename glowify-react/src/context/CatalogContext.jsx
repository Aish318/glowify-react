import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { api } from '../api'

const CatalogContext = createContext(null)

export function CatalogProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', categories: [], products: [], error: '' })

  const load = useCallback(() => {
    setState((s) => ({ ...s, status: 'loading' }))
    Promise.all([api.categories(), api.products()])
      .then(([categories, products]) => setState({ status: 'ready', categories, products, error: '' }))
      .catch((e) => setState({ status: 'error', categories: [], products: [], error: e.message }))
  }, [])

  useEffect(load, [load])

  const value = useMemo(() => ({
    categories: state.categories,
    products: state.products,
    bestSellers: state.products.filter((p) => p.bestSeller),
    categoryLabel: (slug) => state.categories.find((c) => c.slug === slug)?.label ?? '',
  }), [state])

  if (state.status === 'loading') {
    return <div className="container page"><p className="muted center">Loading GlowiFy…</p></div>
  }
  if (state.status === 'error') {
    return (
      <div className="container page">
        <div className="empty box">
          <h2>Server not reachable</h2>
          <p className="muted">{state.error}</p>
          <button className="btn btn-primary btn-pill" onClick={load}>Try again</button>
        </div>
      </div>
    )
  }
  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>
}

export const useCatalog = () => useContext(CatalogContext)

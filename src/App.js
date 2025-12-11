import React, { useEffect, useMemo, useState } from 'react'
import ProductTable from './components/ProductTable'
import ProductGrid from './components/ProductGrid'
import ProductForm from './components/ProductForm'
import Pagination from './components/Pagination'
import initialProducts from './data/products'
import useDebounce from './utils/useDebounce'

/*
  Main app
  - toggles view (table/card)
  - search with debounce 500ms
  - add/edit modal
  - pagination
*/

const ITEMS_PER_PAGE = 8

export default function App() {
  const [products, setProducts] = useState([])
  const [view, setView] = useState('table') // 'table' | 'card'
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounce(query, 500)

  const [editing, setEditing] = useState(null) // product to edit
  const [isFormOpen, setFormOpen] = useState(false)

  const [page, setPage] = useState(1)

  // load initial data (simulate fetch)
  useEffect(() => {
    // clone to avoid accidental mutations during development
    setProducts(initialProducts.map(p => ({ ...p })))
  }, [])

  // filter by debounced query
  const filtered = useMemo(() => {
    const q = (debouncedQuery || '').trim().toLowerCase()
    if (!q) return products
    return products.filter(p => p.name.toLowerCase().includes(q))
  }, [products, debouncedQuery])

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE))
  useEffect(() => {
    if (page > totalPages) setPage(totalPages)
  }, [totalPages, page])

  const displayed = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  function openAdd() {
    setEditing(null)
    setFormOpen(true)
  }

  function openEdit(product) {
    setEditing(product)
    setFormOpen(true)
  }

  function handleSave(data) {
    if (editing && editing.id) {
      // update
      setProducts(prev => prev.map(p => (p.id === editing.id ? { ...p, ...data } : p)))
    } else {
      // add new: choose next id
      const nextId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1
      const newProduct = { id: nextId, isActive: true, createdAt: new Date().toISOString(), ...data }
      setProducts(prev => [newProduct, ...prev])
      setPage(1)
    }
    setFormOpen(false)
    setEditing(null)
  }

  return (
    <div className="app-root">
      <header className="topbar">
        <div className="brand">
          <div className="logo-wrap">
            <img
              src="https://cdn.prod.website-files.com/67fcc7f7adda3bf7cd2b667b/67fcff30e3e09d6326b6076e_White%20G-p-2000.png"
              alt="Logo"
              className="logo-img"
            />
            <div className="brand-text">
              <h1>Gamyam</h1>
              <p className="muted small">Product Dashboard</p>
            </div>
          </div>
        </div>

        <div className="controls">
          <div className="search">
            <input
              value={query}
              onChange={e => { setQuery(e.target.value); setPage(1) }}
              placeholder="Search products by name..."
              aria-label="Search products"
            />
            {/* <small className="muted">debounce 500ms</small> */}
          </div>

          <div className="view-toggle">
            <button className={view === 'table' ? 'active' : ''} onClick={() => setView('table')}>Table</button>
            <button className={view === 'card' ? 'active' : ''} onClick={() => setView('card')}>Card</button>
          </div>

          <button className="btn primary" onClick={openAdd}>Add Product</button>
        </div>
      </header>

      <main className="main-area">
        {view === 'table' ? (
          <ProductTable products={displayed} onEdit={openEdit} />
        ) : (
          <ProductGrid products={displayed} onEdit={openEdit} />
        )}

        <Pagination page={page} totalPages={totalPages} onPage={setPage} />
      </main>

      {isFormOpen && (
        <div className="modal-backdrop" onMouseDown={() => { setFormOpen(false); setEditing(null) }}>
          <div className="modal" onMouseDown={e => e.stopPropagation()}>
            <ProductForm initial={editing} onCancel={() => { setFormOpen(false); setEditing(null) }} onSave={handleSave} />
          </div>
        </div>
      )}

      <footer className="footer">
        <small>• @Gamyam, Built with plain React • Memory state only </small>
      </footer>
    </div>
  )
}

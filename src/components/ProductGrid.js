import React from 'react'

export default function ProductGrid({ products, onEdit }) {
  return (
    <div className="grid">
      {products.length === 0 && <div className="empty">No products found.</div>}
      {products.map(p => (
        <div className="card product-card" key={p.id}>
          <div className="product-top">
            <div className="product-title">{p.name}</div>
            <div className="muted">#{p.id}</div>
          </div>

          <div className="product-desc">{p.description || 'No description'}</div>

          <div className="product-bottom">
            <div>
              <div className="muted small">{p.category}</div>
              <div className="price">₹{p.price}</div>
            </div>

            <div className="right">
              <div className="muted small">Stock: {p.stock}</div>
              <button className="btn" onClick={() => onEdit(p)}>Edit</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

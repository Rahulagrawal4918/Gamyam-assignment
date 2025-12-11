import React from 'react'
// import './product.css' // optional small file-scoped CSS or you can keep all css in index.css

export default function ProductTable({ products, onEdit }) {
  return (
 <div className="card table-wrapper">
  <div className="table-responsive">
    <table className="table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Category</th>
            <th className="right">Price</th>
            <th className="right">Stock</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {products.length === 0 && (
            <tr>
              <td colSpan="6" className="empty">No products found.</td>
            </tr>
          )}
          {products.map(p => (
            <tr key={p.id}>
              <td>
                <div className="product-meta">
                  <div className="avatar">{p.name.charAt(0).toUpperCase()}</div>
                  <div>
                    <div className="product-name">{p.name}</div>
                    <div className="muted small">#{p.id} • {p.description ? p.description.slice(0, 60) + (p.description.length > 60 ? '...' : '') : 'No description'}</div>
                  </div>
                </div>
              </td>
              <td>{p.category}</td>
              <td className="right">₹{p.price}</td>
              <td className="right">{p.stock}</td>
              <td>
                {p.isActive ? <span className="badge active">Active</span> : <span className="badge inactive">Inactive</span>}
              </td>
              <td>
                <button className="btn" onClick={() => onEdit(p)}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
     </table>
  </div>
</div>
  )
}

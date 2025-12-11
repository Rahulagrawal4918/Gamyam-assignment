import React from 'react'

export default function Pagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null
  const pages = []
  // show up to 5 pages around current
  const start = Math.max(1, page - 2)
  const end = Math.min(totalPages, page + 2)
  for (let i = start; i <= end; i++) pages.push(i)

  return (
    <div className="pagination">
      <button className="btn" onClick={() => onPage(Math.max(1, page - 1))} disabled={page === 1}>Prev</button>
      {start > 1 && <button className="btn" onClick={() => onPage(1)}>1</button>}
      {start > 2 && <span className="dots">...</span>}
      {pages.map(p => (
        <button key={p} className={`btn ${p === page ? 'active' : ''}`} onClick={() => onPage(p)}>{p}</button>
      ))}
      {end < totalPages - 1 && <span className="dots">...</span>}
      {end < totalPages && <button className="btn" onClick={() => onPage(totalPages)}>{totalPages}</button>}
      <button className="btn" onClick={() => onPage(Math.min(totalPages, page + 1))} disabled={page === totalPages}>Next</button>
    </div>
  )
}

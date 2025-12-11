import React, { useEffect, useState } from 'react'

function validate(values) {
  const errors = {}
  if (!values.name || !values.name.toString().trim()) errors.name = 'Name is required'
  if (values.price === undefined || values.price === '') errors.price = 'Price is required'
  else if (isNaN(Number(values.price))) errors.price = 'Price must be a number'
  if (!values.category || !values.category.toString().trim()) errors.category = 'Category is required'
  if (values.stock !== '' && values.stock !== undefined && isNaN(Number(values.stock))) errors.stock = 'Stock must be a number'
  return errors
}

export default function ProductForm({ initial = null, onCancel, onSave }) {
  const [form, setForm] = useState({
    name: '',
    price: '',
    category: '',
    stock: '',
    description: ''
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initial) {
      setForm({
        name: initial.name || '',
        price: initial.price ?? '',
        category: initial.category || '',
        stock: initial.stock ?? '',
        description: initial.description || ''
      })
      setErrors({})
    } else {
      setForm({ name: '', price: '', category: '', stock: '', description: '' })
    }
  }, [initial])

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function submit(e) {
    e.preventDefault()
    const validation = validate(form)
    setErrors(validation)
    if (Object.keys(validation).length) return
    // normalize numbers for price and stock
    const payload = {
      name: String(form.name).trim(),
      price: Number(form.price),
      category: String(form.category).trim(),
      stock: form.stock === '' ? 0 : Number(form.stock),
      description: String(form.description).trim()
    }
    onSave(payload)
  }

  return (
    <form onSubmit={submit} className="form">
      <h3>{initial ? 'Edit Product' : 'Add Product'}</h3>

      <label>
        Name *
        <input name="name" value={form.name} onChange={handleChange} />
        {errors.name && <div className="form-error">{errors.name}</div>}
      </label>

      <label>
        Price (₹) *
        <input name="price" value={form.price} onChange={handleChange} />
        {errors.price && <div className="form-error">{errors.price}</div>}
      </label>

      <label>
        Category *
        <input name="category" value={form.category} onChange={handleChange} />
        {errors.category && <div className="form-error">{errors.category}</div>}
      </label>

      <label>
        Stock
        <input name="stock" value={form.stock} onChange={handleChange} />
        {errors.stock && <div className="form-error">{errors.stock}</div>}
      </label>

      <label>
        Description
        <textarea name="description" value={form.description} onChange={handleChange} />
      </label>

      <div className="form-actions">
        <button type="button" className="btn" onClick={onCancel}>Cancel</button>
        <button type="submit" className="btn primary">{initial ? 'Update' : 'Create'}</button>
      </div>
    </form>
  )
}

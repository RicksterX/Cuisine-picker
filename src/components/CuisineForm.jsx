import React, { useState } from 'react'

export default function CuisineForm({ onAdd }) {
  const [name, setName] = useState('')
  const [imageUrl, setImageUrl] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!name) return
    onAdd({ name, imageUrl })
    setName('')
    setImageUrl('')
  }

  return (
    <form onSubmit={handleSubmit} style={{display:'grid',gap:8}}>
      <label>
        Name
        <input value={name} onChange={(e)=>setName(e.target.value)} placeholder="e.g. Thai" />
      </label>
      <label>
        Image URL (optional)
        <input value={imageUrl} onChange={(e)=>setImageUrl(e.target.value)} placeholder="https://..." />
      </label>
      <div style={{display:'flex',gap:8}}>
        <button type="submit">Add Cuisine</button>
      </div>
    </form>
  )
}

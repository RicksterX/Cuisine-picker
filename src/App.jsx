import React, { useEffect, useState } from 'react'
import CuisineWheel from './components/CuisineWheel'
import CuisineForm from './components/CuisineForm'

function App() {
  const [cuisines, setCuisines] = useState([])

  useEffect(() => {
    fetch('/api/cuisines')
      .then((r) => r.json())
      .then((data) => setCuisines(data))
      .catch(() => {
        setCuisines([
          { id: 1, name: 'Italian', imageUrl: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800' },
          { id: 2, name: 'Sushi', imageUrl: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800' },
          { id: 3, name: 'Mexican', imageUrl: 'https://images.unsplash.com/photo-1601924582971-3b1f3b1f0a7b?w=800' }
        ])
      })
  }, [])

  async function addCuisine(entry) {
    const res = await fetch('/api/cuisines', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(entry)
    })
    const newItem = await res.json()
    setCuisines((s) => [...s, newItem])
  }

  async function removeCuisine(id) {
    await fetch(`/api/cuisines/${id}`, { method: 'DELETE' })
    setCuisines((s) => s.filter((c) => c.id !== id))
  }

  return (
    <div className="app">
      <header>
        <h1>Cuisine Picker</h1>
        <p>Spin the wheel to decide tonight's cuisine 🍽️</p>
      </header>

      <main>
        <CuisineWheel cuisines={cuisines} />

        <aside className="controls">
          <CuisineForm onAdd={addCuisine} />
          <h3>Current choices</h3>
          <ul className="choices">
            {cuisines.map((c) => (
              <li key={c.id}>
                <img src={c.imageUrl} alt={c.name} />
                <span>{c.name}</span>
                <button onClick={() => removeCuisine(c.id)}>Remove</button>
              </li>
            ))}
          </ul>
        </aside>
      </main>
    </div>
  )
}

export default App

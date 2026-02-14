const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')
const sqlite3 = require('sqlite3').verbose()

const app = express()
app.use(cors())
app.use(express.json())

const DB_PATH = path.join(__dirname, 'data.sqlite')
const db = new sqlite3.Database(DB_PATH)

db.serialize(() => {
  db.run(
    `CREATE TABLE IF NOT EXISTS cuisines (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      imageUrl TEXT,
      createdAt INTEGER
    )`
  )
})

app.get('/api/cuisines', (req, res) => {
  db.all('SELECT * FROM cuisines ORDER BY id', (err, rows) => {
    if (err) return res.status(500).json({ error: err.message })
    res.json(rows)
  })
})

app.post('/api/cuisines', (req, res) => {
  const { name, imageUrl } = req.body
  const createdAt = Date.now()
  db.run(
    'INSERT INTO cuisines (name, imageUrl, createdAt) VALUES (?,?,?)',
    [name, imageUrl || '', createdAt],
    function (err) {
      if (err) return res.status(500).json({ error: err.message })
      db.get('SELECT * FROM cuisines WHERE id = ?', [this.lastID], (err2, row) => {
        if (err2) return res.status(500).json({ error: err2.message })
        res.json(row)
      })
    }
  )
})

app.delete('/api/cuisines/:id', (req, res) => {
  const id = Number(req.params.id)
  db.run('DELETE FROM cuisines WHERE id = ?', [id], function (err) {
    if (err) return res.status(500).json({ error: err.message })
    res.json({ deleted: this.changes })
  })
})

// Simple image-search proxy: uses UNSPLASH_ACCESS_KEY if set, otherwise returns sample images
app.get('/api/search-image', async (req, res) => {
  const q = req.query.q || 'food'
  const key = process.env.UNSPLASH_ACCESS_KEY
  if (!key) {
    return res.json([
      { url: 'https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?w=800', source: 'sample' },
      { url: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=800', source: 'sample' }
    ])
  }

  try {
    const fetch = require('node-fetch')
    const u = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(q)}&per_page=6&client_id=${key}`
    const r = await fetch(u)
    const j = await r.json()
    const results = (j.results || []).map((it) => ({ url: it.urls.small, source: 'unsplash', author: it.user.name }))
    res.json(results)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

const port = process.env.PORT || 3333
// If a built frontend exists, serve it (allows deploying a single app)
const staticPath = path.join(__dirname, '..', 'dist')
if (fs.existsSync(staticPath)) {
  app.use(express.static(staticPath))
  app.get('*', (req, res) => {
    res.sendFile(path.join(staticPath, 'index.html'))
  })
}

app.listen(port, () => console.log(`Server listening on http://localhost:${port}`))

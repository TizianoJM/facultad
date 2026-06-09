const express = require('express')
const fs = require('fs')
const path = require('path')
const cors = require('cors')

const app = express()
const PORT = 3001
const DATA_DIR = path.join(__dirname, 'data')
const PROGRESS_FILE = path.join(DATA_DIR, 'progress.json')

app.use(cors({ origin: ['http://localhost:5173', 'http://localhost:4173'] }))
app.use(express.json())
app.use(express.static(path.join(__dirname, 'dist')))

const defaultProgress = {
  perfiles: {
    p1: { nombre: 'Perfil 1', avatar: 'P1' },
    p2: { nombre: 'Perfil 2', avatar: 'P2' }
  },
  progreso: {
    p1: { algebra: { completados: [] }, analisis: { completados: [] } },
    p2: { algebra: { completados: [] }, analisis: { completados: [] } }
  }
}

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })
if (!fs.existsSync(PROGRESS_FILE)) {
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(defaultProgress, null, 2))
}

app.get('/api/progress', (req, res) => {
  try {
    const data = JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf8'))
    res.json(data)
  } catch {
    res.json(defaultProgress)
  }
})

app.post('/api/progress', (req, res) => {
  try {
    fs.writeFileSync(PROGRESS_FILE, JSON.stringify(req.body, null, 2))
    res.json({ ok: true })
  } catch (err) {
    res.status(500).json({ error: 'Error al guardar progreso' })
  }
})

app.get('*', (req, res) => {
  const indexPath = path.join(__dirname, 'dist', 'index.html')
  if (fs.existsSync(indexPath)) {
    res.sendFile(indexPath)
  } else {
    res.status(404).send('Ejecutá "npm run build" primero para producción.')
  }
})

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`)
})

import express from 'express'
import cors from 'cors'
import { items } from './routes/items'
import path from 'path'

const app = express()
app.use(cors({ origin: 'http://localhost:5173' })) // adjust for your frontend
app.use(express.json())
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')))

app.use('/items', items)

const PORT = process.env.PORT || 3001
app.listen(PORT, () => console.log(`API running at http://localhost:${PORT}`))

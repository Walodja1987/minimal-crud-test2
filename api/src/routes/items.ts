import { Router } from 'express'
import { prisma } from '../prisma'
import { upload } from '../upload'

export const items = Router()

// Get all items
items.get('/', async (_req, res) => {
  const data = await prisma.item.findMany({ orderBy: { id: 'desc' } })
  res.json(data)
})

// Create new item with optional file
items.post('/', upload.single('file'), async (req, res) => {
  const { name } = req.body ?? {}
  if (!name) return res.status(400).json({ error: 'name required' })

  const filePath = req.file ? req.file.filename : null
  const item = await prisma.item.create({
    data: { name, filePath }
  })

  res.status(201).json(item)
})

// Update item
items.put('/:id', async (req, res) => {
  const id = Number(req.params.id)
  const { name } = req.body ?? {}
  try {
    const item = await prisma.item.update({
      where: { id },
      data: { ...(name && { name }) }
    })
    res.json(item)
  } catch {
    res.status(404).json({ error: 'not found' })
  }
})

// Delete item
items.delete('/:id', async (req, res) => {
  const id = Number(req.params.id)
  try {
    await prisma.item.delete({ where: { id } })
    res.json({ ok: true })
  } catch {
    res.status(404).json({ error: 'not found' })
  }
})

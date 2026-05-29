const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const db = require('../database/db')
const { authenticateToken, authorizeRedator } = require('../middlewares/authMiddlewares')
const router = express.Router()

// POST /posts - Criar um novo post do blog, apenas redatores

router.post('/posts', authenticateToken, authorizeRedator, async (req, res) => {
  const { title, content } = req.body

  if (!title || !content) {
    return res.status(400)
      .json({ message: "Os campos: title e content são obrigatórios." })
  } else if (title.length < 5 || title.length > 100) {
    return res.status(400)
      .json({ message: "O campo title deve conter entre 5 e 100 caracteres." })
  } else if (content.length < 20) {
    return res.status(400)
      .json({ message: "O campo content deve conter no mínimo 20 caracteres." })
  }

  try {
    const result = db.prepare(
      'INSERT INTO posts (title, content, created_by, created_at) VALUES (?, ?, ?, ?)')
      .run(title, content, req.user.username, new Date().toISOString())
    res.status(201)
      .json({
        id: result.lastInsertRowid,
        title,
        content,
        created_by: req.user.username,
        created_at: new Date().toISOString()
      })
  } catch (error) {
    res.status(500)
      .json({ message: "Erro ao criar um post." })
  }
})

module.exports = router
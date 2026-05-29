const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const db = require('../database/db')

const router = express.Router()

// POST /auth/register
router.post('/register', async (req, res) => {
  const { username, password, email, role } = req.body

  if (!username || !password || !email || !role) {
    return res.status(400).json({ message: "Os campos: username, password, email e role são obrigatórios." })
  } else if (role !== 'leitor' && role !== 'redator') {
    return res.status(400).json({ message: "O campo role, deve receber os valores: 'leitor' ou 'redator'." })
  }

  const hashedPassword = await bcrypt.hash(password, 10)

  try {
    const result = db.prepare(
      'INSERT INTO users (username, password, email, role) VALUES (?, ?, ?, ?)')
      .run(username, hashedPassword, email, role)
    res.status(201).json({ id: result.lastInsertRowid, username, email, role })
  } catch (error) {
    res.status(500).json({ message: "Erro ao registrar usuário." })
  }
})

// POST /auth/login
router.post('/login', async (req, res) => {
  const { username, email, password } = req.body

  if ((!username || !email) && !password) {
    return res.status(400).json({ message: "Os campos: username ou email e password são obrigatórios." })
  }

  const user = db.prepare('SELECT * FROM users WHERE username = ? OR email = ?').get(username, email)

  const correctPassword = await bcrypt.compare(password, user.password)

  if (!correctPassword) {
    return res.status(401).json({ message: "Credenciais inválidas." })
  }

  const token = jwt.sign(
    { id: user.id, username: user.username, email: user.email, role: user.role },
    process.env.JWT_SECRETE_KEY,
    { expiresIn: '24h' }
  )
  res.json({ token, user: { username: user.username, email: user.email, role: user.role } })
})

module.exports = router

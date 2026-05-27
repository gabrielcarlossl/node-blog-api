// Toda API com node usando a biblioteca Express deve importar o modulo express usando o "require" do node.

// Deve usar o "require" ao inves do "import" do JavaScript, pois o node não tem suporte nativo para o "import" e sim para o "require".

const express = require('express')
const Database = require('better-sqlite3')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const paths = require('./routes/paths')
require('dotenv').config()

// Sempre que for criar um banco de dados usando o "better-sqlite3", é necessário criar uma instância do banco de dados, passando o caminho do arquivo do banco de dados como argumento. O "better-sqlite3" irá criar o arquivo do banco de dados se ele não existir, e irá abrir o arquivo se ele já existir.

// Se for criar com outro banco de dados ex: postgres, mysql, etc, é necessário usar a biblioteca específica para esse banco de dados, e seguir a documentação da biblioteca para criar a conexão com o banco de dados.
const db = new Database('./src/database/blog.db')

db.exec(`
  CREATE TABLE IF NOT EXISTS posts(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  deleted_at DATETIME,
  is_archived BOOLEAN DEFAULT 0,
  created_by TEXT NOT NULL,
  updated_by TEXT NOT NULL
  )
`)

db.exec(`
  CREATE TABLE IF NOT EXISTS users(
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL,
  password TEXT NOT NULL,
  email TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('leitor', 'redator'))
  )
`)

// O "express" é uma função, e quando a chamamos, ela retorna um objeto que representa a nossa aplicação. Esse objeto tem métodos para configurar rotas, middlewares, etc.

const app = express()

// O "app" é o objeto que representa a aplicação, e é a partir dele que configuramos as rotas e os middlewares.


// app.use() é um método do objeto "app" que serve para configurar middlewares. Middlewares são funções que são executadas antes de chegar na rota, e podem ser usadas para fazer coisas como autenticação, validação, etc.

// é possível usar app. alguma coisa para configurar middlewares que são executandos antes de chegar na rota, outros middlewares mais usados são: 
// app.use(express.urlencoded({ extended: true })) - para processar dados de formulários
// app.use(express.static('public')) - para servir arquivos estáticos da pasta "public"
// O middleware express.json() é usado para processar o corpo das requisições que estão no formato JSON. Ele converte o corpo da requisição em um objeto JavaScript, que pode ser acessado através de req.body nas rotas.

app.use(express.json())

const JWT_SECRETE_KEY = process.env.JWT_SECRETE_KEY

// ===== ROTAS DE AUTENTICAÇÃO =====

// ===== ROTAS DE POSTS =====

app.post(paths.REGISTER_ROUTES, async (req, res) => {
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
      .run(username, hashedPassword,email, role)
    res.status(201).json({ id: result.lastInsertRowid, username, email, role })
  } catch (error) {
    res.status(500).json({ message: "Erro ao registrar usuário." })
  }
})

app.post(paths.LOGIN_ROUTES, async (req, res) => {
  const { username, email, password } = req.body

  const user = db.prepare('SELECT * FROM users WHERE username = ? OR email = ?').get(username, email)

  if ((!username || !email) && !password) {
    return res.status(400).json({ message: "Os campos: username ou email e password são obrigatórios." })
  }

  const correctPassword = await bcrypt.compare(password, user.password)

  if (!correctPassword) {
    return res.status(401).json({ message: "Credenciais inválidas." })
  }

  const token = jwt.sign({ id: user.id, username: user.username, email: user.email, role: user.role}, JWT_SECRETE_KEY, { expiresIn: '24h' })
  res.json({ token, user: { username: user.username, email: user.email, role: user.role } })
})

app.listen(7777, ()=> {
  console.log('API Blog Simples, running em: http://localhost:7777')
})
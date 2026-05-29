// Toda API com node usando a biblioteca Express deve importar o modulo express usando o "require" do node.

// Deve usar o "require" ao inves do "import" do JavaScript, pois o node não tem suporte nativo para o "import" e sim para o "require".

const express = require('express')
const authRoutes = require('./routes/authRoutes')
const postsRoutes = require('./routes/postsRoutes')
require('dotenv').config()


// O "express" é uma função, e quando a chamamos, ela retorna um objeto que representa a nossa aplicação. Esse objeto tem métodos para configurar rotas, middlewares, etc.

const app = express()

// O "app" é o objeto que representa a aplicação, e é a partir dele que configuramos as rotas e os middlewares.

// app.use() é um método do objeto "app" que serve para configurar middlewares. Middlewares são funções que são executadas antes de chegar na rota, e podem ser usadas para fazer coisas como autenticação, validação, etc.

// é possível usar app. alguma coisa para configurar middlewares que são executandos antes de chegar na rota, outros middlewares mais usados são: 
// app.use(express.urlencoded({ extended: true })) - para processar dados de formulários
// app.use(express.static('public')) - para servir arquivos estáticos da pasta "public"
// O middleware express.json() é usado para processar o corpo das requisições que estão no formato JSON. Ele converte o corpo da requisição em um objeto JavaScript, que pode ser acessado através de req.body nas rotas.

app.use(express.json())

// ===== ROTAS DE AUTENTICAÇÃO =====
app.use('/auth', authRoutes)

// ===== ROTAS DE POSTS =====
app.use('/posts', postsRoutes)

app.listen(7777, ()=> {
  console.log('API Blog Simples, running em: http://localhost:7777')
})
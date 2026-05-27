// Toda API com node usando a biblioteca Express deve importar o modulo express usando o "require" do node.

// Deve usar o "require" ao inves do "import" do JavaScript, pois o node não tem suporte nativo para o "import" e sim para o "require".

const express = require('express')
const Database = require('better-sqlite3')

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

// O "express" é uma função, e quando a chamamos, ela retorna um objeto que representa a nossa aplicação. Esse objeto tem métodos para configurar rotas, middlewares, etc.

const app = express()

// O "app" é o objeto que representa a aplicação, e é a partir dele que configuramos as rotas e os middlewares.


// app.use() é um método do objeto "app" que serve para configurar middlewares. Middlewares são funções que são executadas antes de chegar na rota, e podem ser usadas para fazer coisas como autenticação, validação, etc.

// é possível usar app. alguma coisa para configurar middlewares que são executandos antes de chegar na rota, outros middlewares mais usados são: 
// app.use(express.urlencoded({ extended: true })) - para processar dados de formulários
// app.use(express.static('public')) - para servir arquivos estáticos da pasta "public"
// O middleware express.json() é usado para processar o corpo das requisições que estão no formato JSON. Ele converte o corpo da requisição em um objeto JavaScript, que pode ser acessado através de req.body nas rotas.

app.use(express.json())




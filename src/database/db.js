const Database = require('better-sqlite3')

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

module.exports = db

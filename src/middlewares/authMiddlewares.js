// Middlewares de autenticação para proteger rotas que exigem autenticação. 
// Esses middlewares verificam se o token JWT enviado na requisição é válido e se o usuário tem as permissões necessárias para acessar a rota.

const jwt = require('jsonwebtoken')
const JWT_SECRETE_KEY = process.env.JWT_SECRETE_KEY

// Verificar se está autenticado

function authenticateToken(req, res, next) {
  const token = req.headers.authorization?.replace('Bearer ', '')

  if (!token) {
    return res.status(401).json({ message: "Token de autenticação não fornecido." })
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRETE_KEY)
    req.user = decoded
    next()
  } catch (error) {
    res.status(401).json({ message: "Token de autenticação inválido." })
  }
}

// Verificar se tem permissão de redator

function authorizeRedator(req, res, next) {
  if ( req.user.role !== 'redator') {
    return res.status(403).json({ message: "Acesso negado. Permissão de redator necessária." })
  }
  next()
}

module.exports = {
  authenticateToken,
  authorizeRedator
}
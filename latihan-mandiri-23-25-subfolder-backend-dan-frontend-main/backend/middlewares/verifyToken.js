// Mini Project - Pertemuan 13-14: Middleware Verifikasi Token

const jwt = require("jsonwebtoken");

function verifyToken(req, res, next) {
  const header = req.headers.authorization;
  if (!header) throw { status: 401, message: 'Token tidak ditemukan' };

  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) {
    throw { status: 401, message: 'Token tidak ditemukan' };
  }
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    throw { status: 401, message: 'Token tidak valid/kedaluwarsa' };
  }
}

module.exports = verifyToken;

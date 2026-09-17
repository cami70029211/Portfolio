const Database = require('better-sqlite3');
const path = require('path');

const dbPath = path.join(__dirname, 'data', 'portfolio.db');
const db = new Database(dbPath);

db.exec(`
  CREATE TABLE IF NOT EXISTS proyectos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre TEXT NOT NULL,
    tecnologias TEXT NOT NULL,
    url TEXT NOT NULL
  )
`);

const contar = db.prepare('SELECT COUNT(*) as total FROM proyectos').get();

if (contar.total === 0) {
  const insertar = db.prepare(
    'INSERT INTO proyectos (nombre, tecnologias, url) VALUES (?, ?, ?)'
  );
  insertar.run('Donar 713', 'html css', 'https://github.com/cami70029211/carrusel');
  insertar.run('Portfolio', 'html css', 'https://github.com/cami70029211/Portfolio');
}

module.exports = db;
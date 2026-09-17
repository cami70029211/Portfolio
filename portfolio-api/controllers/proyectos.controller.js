const db = require('../db');

function obtenerProyectos(req, res) {
  const proyectos = db.prepare('SELECT * FROM proyectos').all();
  res.json(proyectos);
}

function obtenerProyectoPorId(req, res) {
  const proyecto = db.prepare('SELECT * FROM proyectos WHERE id = ?').get(req.params.id);

  if (!proyecto) {
    return res.status(404).json({ mensaje: 'Proyecto no encontrado' });
  }

  res.json(proyecto);
}

function crearProyecto(req, res) {
  const { nombre, tecnologias, url } = req.body;

  if (!nombre || !tecnologias || !url) {
    return res.status(400).json({
      mensaje: 'Faltan datos obligatorios: nombre, tecnologias, url',
    });
  }

  const insertar = db.prepare(
    'INSERT INTO proyectos (nombre, tecnologias, url) VALUES (?, ?, ?)'
  );
  const resultado = insertar.run(nombre, tecnologias, url);

  const nuevoProyecto = db
    .prepare('SELECT * FROM proyectos WHERE id = ?')
    .get(resultado.lastInsertRowid);

  res.status(201).json(nuevoProyecto);
}

function actualizarProyecto(req, res) {
  const proyecto = db.prepare('SELECT * FROM proyectos WHERE id = ?').get(req.params.id);

  if (!proyecto) {
    return res.status(404).json({ mensaje: 'Proyecto no encontrado' });
  }

  const nombre = req.body.nombre || proyecto.nombre;
  const tecnologias = req.body.tecnologias || proyecto.tecnologias;
  const url = req.body.url || proyecto.url;

  db.prepare(
    'UPDATE proyectos SET nombre = ?, tecnologias = ?, url = ? WHERE id = ?'
  ).run(nombre, tecnologias, url, req.params.id);

  const actualizado = db.prepare('SELECT * FROM proyectos WHERE id = ?').get(req.params.id);

  res.json(actualizado);
}

function eliminarProyecto(req, res) {
  const proyecto = db.prepare('SELECT * FROM proyectos WHERE id = ?').get(req.params.id);

  if (!proyecto) {
    return res.status(404).json({ mensaje: 'Proyecto no encontrado' });
  }

  db.prepare('DELETE FROM proyectos WHERE id = ?').run(req.params.id);

  res.json({ mensaje: 'Proyecto eliminado', proyecto });
}

module.exports = {
  obtenerProyectos,
  obtenerProyectoPorId,
  crearProyecto,
  actualizarProyecto,
  eliminarProyecto,
};

const express = require('express');
const router = express.Router();
const controller = require('../controllers/proyectos.controller');

router.get('/', controller.obtenerProyectos);
router.get('/:id', controller.obtenerProyectoPorId);
router.post('/', controller.crearProyecto);
router.put('/:id', controller.actualizarProyecto);
router.delete('/:id', controller.eliminarProyecto);

module.exports = router;

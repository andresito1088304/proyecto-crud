const express = require('express');
const router = express.Router();
const asignaturaController = require('../controllers/asignaturaController');

// Middleware para pasar la instancia de io a los controladores
router.use((req, res, next) => {
  req.io = req.app.get('io');
  next();
});

router.get('/asignaturas', asignaturaController.getAllAsignaturas);
router.get('/asignaturas/:id', asignaturaController.getAsignaturaById);
router.post('/asignaturas', asignaturaController.createAsignatura);
router.put('/asignaturas/:id', asignaturaController.updateAsignatura);
router.delete('/asignaturas/:id', asignaturaController.deleteAsignatura);

module.exports = router;
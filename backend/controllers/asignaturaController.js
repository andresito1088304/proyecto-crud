const Asignatura = require('../models/asignaturaModel');

exports.getAllAsignaturas = (req, res) => {
  Asignatura.getAll((err, results) => {
    if (err) {
      res.status(500).json({ error: 'Error al obtener las asignaturas' });
    } else {
      res.json(results);
    }
  });
};

exports.getAsignaturaById = (req, res) => {
  const id = req.params.id;
  Asignatura.getById(id, (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Error al obtener la asignatura' });
    } else if (results.length === 0) {
      res.status(404).json({ error: 'Asignatura no encontrada' });
    } else {
      res.json(results[0]);
    }
  });
};

exports.createAsignatura = (req, res) => {
  const { nombre, año, profesor } = req.body;
  
  if (!nombre || !año || !profesor) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  const nuevaAsignatura = { nombre, año, profesor };
  Asignatura.create(nuevaAsignatura, (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Error al crear la asignatura' });
    } else {
      // Emitir evento de Socket.IO para actualización en tiempo real
      req.io.emit('asignaturaCreada', { id: results.insertId, ...nuevaAsignatura });
      res.status(201).json({ id: results.insertId, ...nuevaAsignatura });
    }
  });
};

exports.updateAsignatura = (req, res) => {
  const id = req.params.id;
  const { nombre, año, profesor } = req.body;
  
  if (!nombre || !año || !profesor) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios' });
  }

  const asignaturaActualizada = { nombre, año, profesor };
  Asignatura.update(id, asignaturaActualizada, (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Error al actualizar la asignatura' });
    } else if (results.affectedRows === 0) {
      res.status(404).json({ error: 'Asignatura no encontrada' });
    } else {
      // Emitir evento de Socket.IO para actualización en tiempo real
      req.io.emit('asignaturaActualizada', { id: parseInt(id), ...asignaturaActualizada });
      res.json({ id: parseInt(id), ...asignaturaActualizada });
    }
  });
};

exports.deleteAsignatura = (req, res) => {
  const id = req.params.id;
  Asignatura.delete(id, (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Error al eliminar la asignatura' });
    } else if (results.affectedRows === 0) {
      res.status(404).json({ error: 'Asignatura no encontrada' });
    } else {
      // Emitir evento de Socket.IO para actualización en tiempo real
      req.io.emit('asignaturaEliminada', id);
      res.json({ message: 'Asignatura eliminada correctamente' });
    }
  });
};
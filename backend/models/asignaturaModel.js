const db = require('../config/database');

const Asignatura = {
  getAll: (callback) => {
    db.query('SELECT * FROM asignaturas ORDER BY created_at DESC', callback);
  },

  getById: (id, callback) => {
    db.query('SELECT * FROM asignaturas WHERE id = ?', [id], callback);
  },

  create: (data, callback) => {
    db.query('INSERT INTO asignaturas SET ?', data, callback);
  },

  update: (id, data, callback) => {
    db.query('UPDATE asignaturas SET ? WHERE id = ?', [data, id], callback);
  },

  delete: (id, callback) => {
    db.query('DELETE FROM asignaturas WHERE id = ?', [id], callback);
  }
};

module.exports = Asignatura;
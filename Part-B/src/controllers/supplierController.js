const db = require('../db/connection');

const createSupplier = (req, res) => {
  const { name, city } = req.body;

  if (!name || !city) {
    return res.status(400).json({ message: 'Name and city are required' });
  }

  const sql = 'INSERT INTO suppliers (name, city) VALUES (?, ?)';
  db.run(sql, [name, city], function(err) {
    if (err) {
      return res.status(500).json({ message: 'Error creating supplier', error: err.message });
    }
    res.status(201).json({ id: this.lastID, name, city });
  });
};

module.exports = { createSupplier };
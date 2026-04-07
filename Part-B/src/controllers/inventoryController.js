const db = require('../db/connection');

const createInventory = (req, res) => {
  const { supplier_id, product_name, quantity, price } = req.body;

  if (!supplier_id || !product_name || quantity === undefined || price === undefined) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (quantity < 0) {
    return res.status(400).json({ message: 'Quantity must be 0 or more' });
  }

  if (price <= 0) {
    return res.status(400).json({ message: 'Price must be greater than 0' });
  }

  // Check if supplier exists
  const supplierSql = 'SELECT * FROM suppliers WHERE id = ?';
  db.get(supplierSql, [supplier_id], (err, row) => {
    if (err) {
      return res.status(500).json({ message: 'Error checking supplier', error: err.message });
    }
    if (!row) {
      return res.status(400).json({ message: 'Invalid supplier_id' });
    }

    // Insert inventory
    const insertSql = 'INSERT INTO inventory (supplier_id, product_name, quantity, price) VALUES (?, ?, ?, ?)';
    db.run(insertSql, [supplier_id, product_name, quantity, price], function(err) {
      if (err) {
        return res.status(500).json({ message: 'Error creating inventory', error: err.message });
      }
      res.status(201).json({ id: this.lastID, supplier_id, product_name, quantity, price });
    });
  });
};

const getInventory = (req, res) => {
  const sql = `
    SELECT
      s.id as supplier_id,
      s.name as supplier_name,
      s.city,
      i.id as inventory_id,
      i.product_name,
      i.quantity,
      i.price
    FROM suppliers s
    JOIN inventory i ON s.id = i.supplier_id
    ORDER BY s.name, i.product_name
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching inventory', error: err.message });
    }
    res.json(rows);
  });
};

const getInventoryGroupedBySupplier = (req, res) => {
  const sql = `
    SELECT
      s.id,
      s.name,
      SUM(i.quantity * i.price) AS total_inventory_value
    FROM suppliers s
    JOIN inventory i ON s.id = i.supplier_id
    GROUP BY s.id, s.name
    ORDER BY total_inventory_value DESC
  `;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ message: 'Error fetching grouped inventory', error: err.message });
    }
    res.json(rows);
  });
};

module.exports = { createInventory, getInventory, getInventoryGroupedBySupplier };
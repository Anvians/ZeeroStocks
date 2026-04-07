const db = require('./connection');

const suppliers = [
  { name: 'ABC Traders', city: 'New York' },
  { name: 'Tech Supplies Inc.', city: 'San Francisco' },
  { name: 'Paper World', city: 'Chicago' },
  { name: 'Home Essentials', city: 'Boston' },
  { name: 'Gadget Hub', city: 'Los Angeles' },
  { name: 'Office Depot', city: 'Seattle' }
];

const inventory = [
  { supplier_id: 1, product_name: 'Office Chair', quantity: 50, price: 120 },
  { supplier_id: 2, product_name: 'Laptop', quantity: 10, price: 800 },
  { supplier_id: 3, product_name: 'Notebook', quantity: 200, price: 5 },
  { supplier_id: 1, product_name: 'Desk Lamp', quantity: 30, price: 45 },
  { supplier_id: 2, product_name: 'Wireless Mouse', quantity: 75, price: 25 },
  { supplier_id: 3, product_name: 'Pen Set', quantity: 150, price: 10 },
  { supplier_id: 1, product_name: 'Bookshelf', quantity: 20, price: 150 },
  { supplier_id: 5, product_name: 'Tablet', quantity: 15, price: 300 },
  { supplier_id: 6, product_name: 'Whiteboard', quantity: 25, price: 50 },
  { supplier_id: 2, product_name: 'Ergonomic Keyboard', quantity: 40, price: 75 },
  { supplier_id: 1, product_name: 'Filing Cabinet', quantity: 12, price: 200 },
  { supplier_id: 3, product_name: 'Printer Paper', quantity: 100, price: 15 },
  { supplier_id: 5, product_name: 'Monitor', quantity: 8, price: 250 },
  { supplier_id: 1, product_name: 'Conference Table', quantity: 5, price: 500 },
  { supplier_id: 6, product_name: 'Stapler', quantity: 60, price: 8 }
];

suppliers.forEach(supplier => {
  const sql = 'INSERT INTO suppliers (name, city) VALUES (?, ?)';
  db.run(sql, [supplier.name, supplier.city], (err) => {
    if (err) console.error('Error inserting supplier:', err.message);
  });
});

inventory.forEach(item => {
  const sql = 'INSERT INTO inventory (supplier_id, product_name, quantity, price) VALUES (?, ?, ?, ?)';
  db.run(sql, [item.supplier_id, item.product_name, item.quantity, item.price], (err) => {
    if (err) console.error('Error inserting inventory:', err.message);
  });
});

console.log('Seeding complete!');
db.close();
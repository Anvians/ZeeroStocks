const express = require('express');
const supplierRoutes = require('./routes/supplierRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');
require('./db/connection'); // Initialize database

const app = express();
const PORT = 3001; // Different port from Part A

app.use(express.json());

app.use('/supplier', supplierRoutes);
app.use('/inventory', inventoryRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
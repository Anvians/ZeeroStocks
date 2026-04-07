const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: [
    'https://zeero-stocks.vercel.app',
    'https://zeerostocks.onrender.com'
  ]
}));

// Load inventory data
const inventoryPath = path.join(__dirname, 'data', 'inventory.json');
const inventory = JSON.parse(fs.readFileSync(inventoryPath, 'utf8'));

app.get('/search', (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;

  // Validate price range
  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
    return res.status(400).json({ message: 'Invalid price range' });
  }

  let results = inventory;

  // Filter by product name with case-insensitive search
  if (q && q.trim() !== '') {
    const query = q.toLowerCase();
    results = results.filter(item =>
      item.productName.toLowerCase().includes(query)
    );
  }

  // Filter by category
  if (category) {
    results = results.filter(item => item.category === category);
  }

  // Filter by minPrice
  if (minPrice) {
    const min = Number(minPrice);
    results = results.filter(item => item.price >= min);
  }

  // Filter by maxPrice
  if (maxPrice) {
    const max = Number(maxPrice);
    results = results.filter(item => item.price <= max);
  }

  res.json(results);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
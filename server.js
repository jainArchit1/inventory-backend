const express = require('express');
const cors = require('cors');
const { inventory } = require('./data/inventory');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Root route to verify API is live
app.get('/', (req, res) => {
  res.send('Inventory Search API is running!');
});

// GET /search
app.get('/search', (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;
  
  let results = [...inventory];

  // Filter by query (partial, case-insensitive)
  if (q) {
    const searchTerm = q.toLowerCase();
    results = results.filter(item => item.product_name.toLowerCase().includes(searchTerm));
  }

  // Filter by category (case-insensitive or exact, ignoring "All")
  if (category && category.toLowerCase() !== 'all') {
    results = results.filter(item => item.category.toLowerCase() === category.toLowerCase());
  }

  // Filter by minPrice
  if (minPrice !== undefined && minPrice !== '') {
    const min = parseFloat(minPrice);
    if (!isNaN(min)) {
      results = results.filter(item => item.price >= min);
    }
  }

  // Filter by maxPrice
  if (maxPrice !== undefined && maxPrice !== '') {
    const max = parseFloat(maxPrice);
    if (!isNaN(max)) {
      results = results.filter(item => item.price <= max);
    }
  }

  res.json({ results });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

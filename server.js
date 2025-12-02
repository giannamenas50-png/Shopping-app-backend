const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const products = {
  "shoes": [
    { "id": 1, "name": "Nike Air Max 270", "price": 150, "description": "Comfortable running shoes", "image": "https://via.placeholder.com/280x260/FF6B6B/FFFFFF?text=Nike" },
    { "id": 2, "name": "Adidas Ultraboost", "price": 180, "description": "Premium running shoes", "image": "https://via.placeholder.com/280x260/4ECDC4/FFFFFF?text=Adidas" }
  ],
  "headphones": [
    { "id": 3, "name": "Sony WH-1000XM5", "price": 399, "description": "Noise canceling headphones", "image": "https://via.placeholder.com/280x260/667EEA/FFFFFF?text=Sony" },
    { "id": 4, "name": "Bose QuietComfort 45", "price": 329, "description": "Premium comfort headphones", "image": "https://via.placeholder.com/280x260/764BA2/FFFFFF?text=Bose" }
  ],
  "laptop": [
    { "id": 5, "name": "MacBook Pro 14", "price": 1999, "description": "Powerful M3 chip", "image": "https://via.placeholder.com/280x260/A8E6CF/FFFFFF?text=MacBook" },
    { "id": 6, "name": "Dell XPS 15", "price": 1599, "description": "Premium Windows laptop", "image": "https://via.placeholder.com/280x260/FFD3B6/FFFFFF?text=Dell" }
  ]
};

app.post('/api/search', function(req, res) {
  const query = req.body.query;
  console.log('Search query:', query);

  if (!query) {
    return res.status(400).json({ "error": "Query required" });
  }

  let results = [];
  const searchTerm = query.toLowerCase();

  for (const category in products) {
    if (searchTerm.includes(category) || category.includes(searchTerm)) {
      results = results.concat(products[category]);
    } else {
      const items = products[category];
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        if (item.name.toLowerCase().includes(searchTerm) || item.description.toLowerCase().includes(searchTerm)) {
          results.push(item);
        }
      }
    }
  }

  console.log('Found', results.length, 'products');
  res.json({ "products": results });
});

app.get('/api/health', function(req, res) {
  res.json({ "status": "OK" });
});

app.listen(PORT, function() {
  console.log('Server running on http://localhost:' + PORT);
});

# Inventory Search API + UI

This project implements a simple inventory search system allowing buyers to find surplus products from multiple suppliers. It includes a backend API and a frontend interface for searching by product name, category, and price range.

## Features

- **Backend API**: GET `/search` endpoint with query parameters for filtering
- **Frontend**: HTML/CSS/JS interface with search form and results display
- **Filtering Options**:
  - Product name (partial match, case-insensitive)
  - Category (exact match)
  - Minimum price
  - Maximum price
- **Edge Cases Handling**:
  - Empty search queries
  - Invalid price ranges (min > max)
  - No matching results

## Project Structure

```
inventory-search-project/
├── backend/
│   ├── data/
│   │   └── inventory.json
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## Setup Instructions

### Backend

1. Navigate to the `backend` directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```
   The server will run on `http://localhost:3000`.

### Frontend

1. Open `frontend/index.html` in a web browser.

2. Ensure the backend is running for API calls to work.

## API Usage

### GET /search

Query parameters:
- `q`: Product name search (partial match, case-insensitive)
- `category`: Exact category match
- `minPrice`: Minimum price (numeric)
- `maxPrice`: Maximum price (numeric)

Examples:
- `/search` - Returns all items
- `/search?q=chair` - Search for products containing "chair"
- `/search?category=Furniture` - Filter by Furniture category
- `/search?minPrice=100&maxPrice=500` - Price range filter
- `/search?q=desk&category=Furniture&minPrice=100&maxPrice=300` - Combined filters

## Search Logic Explanation

The search functionality works by applying filters sequentially to the inventory data:

1. **Product Name Filter**: Converts both the search query and product names to lowercase, then checks if the query string is included in the product name.
2. **Category Filter**: Performs exact string matching on the category field.
3. **Price Filters**: Converts price values to numbers and checks if they fall within the specified range.
4. **Combined Filters**: All filters are applied in sequence, so results must match all provided criteria.

If no filters are specified, all inventory items are returned. Invalid price ranges (minPrice > maxPrice) return a 400 Bad Request error.

## Performance Improvement for Large Datasets

For larger datasets, implementing a database with indexing would significantly improve performance:

- Use a database like MongoDB or PostgreSQL instead of a static JSON file
- Create indexes on frequently searched fields (productName, category, price)
- For text search, implement full-text search capabilities
- Add pagination to limit the number of results returned per request
- Consider caching frequently accessed results

This would reduce search times from O(n) to O(log n) for indexed fields and handle much larger inventories efficiently.
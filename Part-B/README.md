# Inventory Database + APIs

This project implements a small inventory system with suppliers and inventory items, providing APIs to add and fetch data. It includes validation rules and a grouped query for inventory analysis.

## Features

- **Database Schema**: Suppliers and Inventory tables with foreign key relationship
- **APIs**:
  - `POST /supplier` - Create a new supplier
  - `POST /inventory` - Create inventory item (with validations)
  - `GET /inventory` - Fetch all inventory items
  - `GET /inventory/grouped` - Get inventory grouped by supplier, sorted by total value
- **Validations**:
  - Inventory must belong to a valid supplier
  - Quantity must be >= 0
  - Price must be > 0

## Tech Stack

- **Backend**: Node.js + Express
- **Database**: SQLite (using better-sqlite3)
- **Why SQLite?**: Chosen for its simplicity, no setup required, and suitability for small projects. SQL was selected because the supplier-to-inventory relationship is structured and easy to model with foreign keys.

## Database Schema

### Suppliers Table
- `id` (INTEGER PRIMARY KEY AUTOINCREMENT)
- `name` (TEXT NOT NULL)
- `city` (TEXT NOT NULL)

### Inventory Table
- `id` (INTEGER PRIMARY KEY AUTOINCREMENT)
- `supplier_id` (INTEGER NOT NULL, FOREIGN KEY REFERENCES suppliers(id))
- `product_name` (TEXT NOT NULL)
- `quantity` (INTEGER NOT NULL)
- `price` (REAL NOT NULL)

## Setup Instructions

1. Navigate to the project directory:
   ```
   cd inventory-database-project
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```
   The server will run on `http://localhost:3001`.

## API Endpoints

### POST /supplier
Create a new supplier.

**Request Body:**
```json
{
  "name": "ABC Traders",
  "city": "New York"
}
```

**Response:**
```json
{
  "id": 1,
  "name": "ABC Traders",
  "city": "New York"
}
```

### POST /inventory
Create a new inventory item.

**Request Body:**
```json
{
  "supplier_id": 1,
  "product_name": "Office Chair",
  "quantity": 50,
  "price": 120.00
}
```

**Response:**
```json
{
  "id": 1,
  "supplier_id": 1,
  "product_name": "Office Chair",
  "quantity": 50,
  "price": 120.00
}
```

### GET /inventory
Fetch all inventory items with supplier details.

**Response:**
```json
[
  {
    "supplier_id": 1,
    "supplier_name": "ABC Traders",
    "city": "New York",
    "inventory_id": 1,
    "product_name": "Office Chair",
    "quantity": 50,
    "price": 120.00
  }
]
```

### GET /inventory/grouped
Get inventory grouped by supplier, sorted by total inventory value (quantity × price).

**Response:**
```json
[
  {
    "id": 1,
    "name": "ABC Traders",
    "total_inventory_value": 6000.00
  }
]
```

## Testing

Use Postman or curl to test the APIs. Example test cases:

1. Create a supplier
2. Try creating inventory with invalid supplier_id (should fail)
3. Create valid inventory
4. Try creating inventory with negative quantity (should fail)
5. Try creating inventory with price <= 0 (should fail)
6. Fetch all inventory
7. Fetch grouped inventory

## Optimization Suggestion

For better performance with larger datasets, add an index on the `supplier_id` column in the inventory table. This would speed up joins and queries filtering by supplier:

```sql
CREATE INDEX idx_inventory_supplier_id ON inventory(supplier_id);
```

This index would be particularly beneficial for the grouped query and any supplier-specific inventory lookups.
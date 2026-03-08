# Inventory Search - Backend API

A simple REST API built with **Node.js** and **Express** that serves inventory data with filtering support.

## 🚀 Live URL

```
https://inventory-backend-gtp4.onrender.com
```

## 📁 Project Structure

```
backend/
├── data/
│   └── inventory.js   # Inventory data
├── server.js          # Express server & API routes
├── package.json
└── .gitignore
```

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **CORS:** cors package
- **Hosting:** Render

## ⚙️ Setup & Run Locally

```bash
# Install dependencies
npm install

# Start the server
node server.js
```

Server will run at `http://localhost:3001`

## 📡 API Endpoints

### `GET /`
Returns a health check message.

### `GET /search`
Search inventory with optional query parameters.

| Parameter | Type | Description |
|-----------|------|-------------|
| `q` | string | Search by product name (partial, case-insensitive) |
| `category` | string | Filter by category (electronics, furniture, stationary) |
| `minPrice` | number | Minimum price filter (in ₹) |
| `maxPrice` | number | Maximum price filter (in ₹) |

**Example:**
```
GET /search?q=laptop&category=electronics&minPrice=1000&maxPrice=60000
```

**Response:**
```json
{
  "results": [
    { "id": 1, "product_name": "Laptop", "category": "electronics", "price": 50000 }
  ]
}
```

## 🚢 Deployment (Render)

- **Build Command:** `npm install`
- **Start Command:** `node server.js`
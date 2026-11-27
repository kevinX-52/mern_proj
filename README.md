# MERN Stack Internship — Task 1: Basic React App + API

A starter MERN project implementing a **Products** CRUD API (Express + Mongoose + MongoDB) and a React frontend using a reusable `ProductCard` component with props and `fetch()`.

## Project Structure

- `backend/` — Express server, Mongoose `Product` model, CRUD routes (`/api/products`), and sample `seed.js`
- `frontend/` — Create React App-style frontend with `ProductCard` component and `fetch()` integration

## Prerequisites

1. **Node.js** (v18+ recommended, includes `npm`)
2. **MongoDB** (either a local MongoDB Community Server or a free MongoDB Atlas connection string)

## Setup & Run

### 1. Backend

```powershell
cd backend
copy .env.example .env
# Edit .env if using MongoDB Atlas instead of local mongodb://127.0.0.1:27017/mern_task1
npm install
npm run seed   # Optional: inserts 3 sample products
npm run dev    # Starts Express on http://localhost:5000
```

### 2. Frontend

In a second terminal:

```powershell
cd frontend
npm install
npm start      # Starts React on http://localhost:3000
```

## API Endpoints

- `GET /api/products` — List all products
- `GET /api/products/:id` — Get one product
- `POST /api/products` — Create a product (`name`, `price`, optional `category`, `description`)
- `PUT /api/products/:id` — Update a product
- `DELETE /api/products/:id` — Delete a product

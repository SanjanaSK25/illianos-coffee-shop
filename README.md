# Illianos Coffee Shop ☕

Full-stack coffee shop application — React frontend + Python FastAPI backend.

## Quick Start

### 1. Backend (Python / FastAPI)

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

API runs at: http://localhost:8000  
API docs:    http://localhost:8000/docs

### 2. Frontend (React / Vite)

```bash
cd frontend
npm install
npm run dev
```

App runs at: http://localhost:5173

---

## Features

- **Menu** — Coffee, Chai, Matcha, Specials, Pastries (25 items)
- **Cart** — Slide-out cart drawer with quantity controls
- **Orders** — Place orders with customer details, track status
- **Search** — Filter by category or search by name
- **Status tracking** — Pending → Preparing → Ready → Completed

## Tech Stack

| Layer    | Technology              |
|----------|-------------------------|
| Frontend | React 18, React Router 6, Vite 5 |
| Backend  | FastAPI, SQLAlchemy 2, Pydantic v2 |
| Database | SQLite (auto-created on first run) |

## API Endpoints

| Method | Endpoint                        | Description          |
|--------|---------------------------------|----------------------|
| GET    | /menu                           | All menu items       |
| GET    | /menu/category/{category}       | Items by category    |
| GET    | /categories                     | List of categories   |
| POST   | /orders                         | Place a new order    |
| GET    | /orders                         | All orders           |
| GET    | /orders/{id}                    | Single order         |
| PUT    | /orders/{id}/status             | Update order status  |

# NEXORA — E-Commerce Product Listing Website

A full-stack shopping catalogue built with React, Vite, Django REST Framework, and SQLite. The React interface consumes the Django API and keeps cart state in browser localStorage.

## Features

- Responsive home, catalogue, product detail, and cart pages.
- Category navigation, text search, price range, and price/newest/featured sorting.
- Product details with stock, rating, quantity controls, and cart actions.
- Cart quantity changes, removal, subtotal, and persistence across reloads.
- Django models, filtered REST endpoints, and a command that seeds five categories and 25 products.
- Friendly API loading and error states; bundled fallback catalogue keeps browsing available while the API is offline.

## Stack

React, Vite, JavaScript, HTML5, CSS3, React Router, Fetch API, Python, Django, Django REST Framework, SQLite, Django ORM.

## Prerequisites

- Python 3.10+
- Node.js 18+

## Setup

### Backend

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_products
python manage.py runserver
```

API root: `http://127.0.0.1:8000/api/`

### Frontend

In another terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite proxies `/api` to Django at `http://127.0.0.1:8000`. Set `VITE_API_URL` to use another API origin.

## API endpoints

- `GET /api/categories/`
- `GET /api/products/` (supports `category`, `search`, `min_price`, `max_price`, `ordering=price| -price|newest|featured`)
- `GET /api/products/<id>/`

## Screenshots

Capture the running pages and place images in `docs/screenshots/`. Suggested views: homepage, catalogue with filters, product details, and cart. Screenshot placeholders and captions are in [the project report](docs/project-report.md).

## Documentation

- [Project report](docs/project-report.md)
- [Database schema](docs/database-schema.md)

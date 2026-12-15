# NEXORA — E-Commerce Product Listing Website

NEXORA is a full-stack shopping catalogue built with React, Vite, Django REST Framework, and SQLite. The React frontend loads products and categories from Django and stores the user's shopping bag in `localStorage`.

## What It Does

- Home page with a hero banner, five category cards, featured products, and a brand story section.
- Catalogue page (`/shop`) with category filtering, keyword search, min/max price bounds, and sorting by featured, newest, or price.
- Product detail page (`/product/:id`) with stock count, quantity controls clamped to available stock, and related items from the same category.
- Shopping bag (`/cart`) with quantity updates, item removal, free shipping over ₹2,499, and `localStorage` persistence.
- Django backend with `Category` and `Product` models, filtered REST endpoints, and a `seed_products` command that populates 5 categories and 25 products.
- Bundled fallback data in `frontend/src/data.js` so the UI still works if the Django API is offline.

## Stack

React, Vite, React Router, Lucide React, JavaScript, HTML5, CSS3, Python, Django, Django REST Framework, django-cors-headers, and SQLite.

## Requirements

- Python 3.10+
- Node.js 18+

## Running Locally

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

The API runs at `http://127.0.0.1:8000/api/`.

### Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Vite serves the app at `http://localhost:5173/` and proxies `/api` requests to `http://127.0.0.1:8000`.

## API Endpoints

- `GET /api/categories/`
- `GET /api/products/` (accepts `category`, `search`, `min_price`, `max_price`, and `ordering=price|-price|newest|featured`)
- `GET /api/products/<id>/`

## Documentation & Screenshots

- [Project report](docs/project-report.md)
- [Database schema](docs/database-schema.md)
- UI screenshots are saved in `docs/screenshots/`.

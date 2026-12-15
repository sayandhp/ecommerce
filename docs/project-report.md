# NEXORA — E-Commerce Product Listing Website

**Author:** Sayandh  
**Date:** 15 December 2026  

## 1. Executive Summary

NEXORA is a full-stack e-commerce product catalogue and shopping bag web application built with React, Vite, Django REST Framework, and SQLite. It serves a catalogue of 25 products across five categories: Electronics, Fashion, Accessories, Home & Living, and Sports.

Users can browse featured collections on the home page, search and filter products by category and price range, sort results, inspect product details with live stock limits, and manage a shopping bag stored in the browser. On the backend, Django models the catalogue in SQLite and exposes filtered JSON endpoints over REST. To keep the interface testable even when the local Python server is offline, the React client bundles a matching preview dataset in `frontend/src/data.js` and switches to live API responses automatically whenever the backend is reachable.

## 2. Technical Stack

| Layer | Technologies & Packages | Version / Configuration | Purpose |
| :--- | :--- | :--- | :--- |
| Frontend Markup & Styling | HTML5, CSS3 | Custom properties, Grid, Flexbox, media queries | Page layout, typography (`Manrope`, `DM Sans`, Georgia), animations, and responsive breakpoints (`<=1000px`, `701px-900px`, `<=700px`) |
| Frontend UI & Routing | React, React DOM, React Router DOM, Lucide React | React & Router (`latest`), `lucide-react` (`^0.468.0`) | Component views, client-side routing (`/`, `/shop`, `/product/:id`, `/cart`), state hooks, and icons |
| Build & Dev Tooling | Vite, `@vitejs/plugin-react`, Node.js | ES modules, Node `v26.15.0`, Vite `v8.4.3` | Local dev server on port `5173`, production bundling, and `/api` proxy to port `8000` |
| Client Storage & HTTP | Fetch API, `localStorage` | Storage key: `nexora-cart` | Fetching catalogue endpoints and saving bag items across page reloads |
| Backend & API | Python, Django, Django REST Framework, `django-cors-headers` | `Django>=5.0,<6.0`, `djangorestframework>=3.15,<4.0`, `django-cors-headers>=4.4,<5.0` | ORM models, migrations, JSON serializers, generic views, query filtering, and CORS rules |
| Database | SQLite via Django ORM | `backend/db.sqlite3` (`BigAutoField` PKs) | Relational storage for `Category` and `Product` records |
| Version Control | Git | `.gitignore` | Excludes `__pycache__/`, `*.sqlite3`, `.venv/`, `node_modules/`, `frontend/dist/`, and `.env` |

## 3. Project Architecture

### 3.1 Repository Structure

The repository separates the Django API (`backend/`), the React client (`frontend/`), and project documentation (`docs/`).

| Path | Contents & Responsibility |
| :--- | :--- |
| `backend/manage.py` | Django CLI entry point for migrations, seeding, and running the dev server |
| `backend/requirements.txt` | Python package requirements (`Django`, `djangorestframework`, `django-cors-headers`) |
| `backend/config/settings.py` | Installed apps, SQLite configuration, `Asia/Kolkata` timezone, CORS origins, and DRF JSON renderer |
| `backend/config/urls.py` | Root URL routing for `/admin/` and `/api/` |
| `backend/config/wsgi.py` | WSGI application entry point |
| `backend/store/models.py` | `Category` and `Product` database models |
| `backend/store/serializers.py` | `CategorySerializer` and `ProductSerializer` with read-only category name and slug fields |
| `backend/store/views.py` | `CategoryList`, `ProductList`, and `ProductDetail` DRF generic views |
| `backend/store/urls.py` | Store endpoints: `categories/`, `products/`, and `products/<int:pk>/` |
| `backend/store/apps.py` | Django app configuration (`StoreConfig`) |
| `backend/store/migrations/0001_initial.py` | Initial database migration creating `Category` and `Product` tables |
| `backend/store/management/commands/seed_products.py` | Management command (`seed_products`) that seeds 5 categories and 25 products |
| `frontend/index.html` | HTML shell loading `DM Sans` and `Manrope` fonts |
| `frontend/package.json` | Frontend dependencies and scripts (`dev`, `build`, `preview`) |
| `frontend/vite.config.js` | Vite configuration proxying `/api` requests to `http://127.0.0.1:8000` |
| `frontend/src/main.jsx` | Mounts the React tree inside `BrowserRouter` and loads `style.css` |
| `frontend/src/App.jsx` | Store state hook (`useSt`), navigation layout (`Hdr`, `Ftr`), and route views (`HomePg`, `ShopPg`, `DetPg`, `CrtPg`) |
| `frontend/src/data.js` | Bundled fallback categories and 25 sample products for offline UI use |
| `frontend/src/style.css` | Global theme variables, grid layouts, animations, and mobile/tablet breakpoints |
| `docs/project-report.md` | Consolidated technical and feature report |
| `docs/database-schema.md` | Standalone Mermaid ER diagram and migration note |
| `docs/screenshots/` | Captured UI screenshots referenced by this report |
| `Project One/code/` | Clean copy of backend and frontend source files without build or dependency artifacts |
| `README.md`, `.gitignore` | Setup instructions and repository ignore rules |

### 3.2 System Architecture and Data Flow

```mermaid
flowchart LR
    Browser["React SPA (Browser)"]
    LS[("localStorage: nexora-cart")]
    Fallback["data.js (Preview Data)"]
    Vite["Vite Dev Server (:5173)"]
    Django["Django + DRF (:8000)"]
    ORM["Django ORM"]
    DB[("SQLite: db.sqlite3")]

    Browser <-->|"Read and save bag"| LS
    Fallback -.->|"Initial / offline catalogue"| Browser
    Browser -->|"GET /api/categories and /api/products"| Vite
    Vite -->|"Proxy /api"| Django
    Django --> ORM
    ORM <--> DB
```

- **Initial Hydration:** In `frontend/src/App.jsx`, the `useSt()` hook initializes state with `fallbackProducts` and `fallbackCategories` from `frontend/src/data.js`. It then sends parallel `fetch()` requests to `/api/products/` and `/api/categories/`. When Django responds with `200 OK`, live records replace the fallback data and hide the offline preview notice.
- **Client Routing:** `BrowserRouter` in `frontend/src/main.jsx` maps `/` to `HomePg`, `/shop` to `ShopPg`, `/product/:id` to `DetPg`, and `/cart` to `CrtPg`. Any unknown path falls back to `HomePg`.
- **Bag Persistence:** The `crt` array loads from `localStorage.getItem('nexora-cart')` on startup and writes back on every `add` or `upd` call.
- **REST Endpoints (`backend/store/views.py`):**
  - `GET /api/categories/` returns all categories sorted alphabetically by `name`.
  - `GET /api/products/` joins category records via `select_related("category")` and filters by `category` (slug or case-insensitive name), `search` (`name`, `description`, or `category__name`), `min_price`, `max_price`, and `ordering` (`featured`, `newest`, `price`, or `-price`).
  - `GET /api/products/<int:pk>/` returns a single product along with `category_name` and `category_slug`.

## 4. Database Schema

The database schema is defined in `backend/store/models.py` and tracked in `backend/store/migrations/0001_initial.py`. SQLite stores two tables linked by a one-to-many relationship: each `Category` can hold many `Product` records, and every `Product` references one `Category`.

```mermaid
erDiagram
    CATEGORY ||--o{ PRODUCT : contains
    CATEGORY {
        bigint id PK
        string name UK
        string slug UK
        text description
        string image
    }
    PRODUCT {
        bigint id PK
        string name
        string slug UK
        text description
        decimal price
        bigint category_id FK
        string image
        decimal rating
        integer stock
        boolean featured
        datetime created_at
    }
```

- **Category (`store_category`):** Uses an auto-incrementing `BigAutoField` primary key, unique `name` (`max_length=80`) and `slug` fields, optional `description`, and an `image` URL.
- **Product (`store_product`):** Stores `name` (`max_length=160`), unique `slug`, `description`, `price` (`DecimalField(max_digits=10, decimal_places=2)`), `image`, `rating` (`DecimalField(max_digits=2, decimal_places=1, default=4.5)`), `stock` (`PositiveIntegerField`), `featured` (`BooleanField`), and `created_at` (`DateTimeField(auto_now_add=True)`).
- **Referential Integrity:** `Product.category` specifies `on_delete=models.PROTECT`, so Django blocks deleting a category while products still point to it.
- **Database Seeding:** Running `python manage.py seed_products` executes an idempotent `update_or_create` loop that creates 5 categories and 25 products (5 products per category, 2 marked `featured` per category, priced between ₹1,799 and ₹5,299).

## 5. Feature Breakdown and Screenshots

### 5.1 Home Page and Navigation

The header (`Hdr`) displays a free-shipping announcement bar (over ₹2,499), the `NEXORA®` brand mark, links to `Shop`, `Collections`, and `Our story`, a search shortcut, and a live bag counter. Below it, the hero section opens with full-bleed imagery and a primary button linking to `/shop`.

![Home page hero and navigation bar](screenshots/home.png)  
*Figure 1 (`docs/screenshots/home.png`): Home page hero banner, announcement strip, and navigation header.*

### 5.2 Category Collections

The `Shop by mood.` section renders a 5-tile asymmetric grid covering Electronics (`01 / 05`), Fashion (`02 / 05`), Accessories (`03 / 05`), Home & Living (`04 / 05`), and Sports (`05 / 05`). Clicking any tile opens `/shop?category=<slug>`.

![Category collections grid](screenshots/colloction.png)  
*Figure 2 (`docs/screenshots/colloction.png`): Five-category collection grid linking directly to filtered shop views.*

### 5.3 Brand Story and Footer

Further down the home page, the `#story` manifesto block pairs a studio photograph with brand copy, followed by a quote banner and a three-column footer containing navigation links and a newsletter signup form.

![Brand story section and footer](screenshots/ourstory.png)  
*Figure 3 (`docs/screenshots/ourstory.png`): Manifesto section, quote strip, and footer layout.*

### 5.4 Full Product Catalogue

The `/shop` page (`ShopPg`) lists all 25 products in a 3-column grid with INR (`₹`) prices, star ratings, wishlist heart toggles, `Bestseller` / `Considered choice` tags, and hover `Add to bag` buttons. The left sidebar shows category item counts, price inputs, and a `Clear all` reset link.

![Full product catalogue](screenshots/shop.png)  
*Figure 4 (`docs/screenshots/shop.png`): Full `/shop` catalogue showing 25 items, sidebar counts, and sorting controls.*

### 5.5 Category Filtering

Selecting a category updates the query parameter (for example `?category=accessories`), updates the heading and result count (`05 pieces to love`), and displays a removable filter chip above the grid.

![Category-filtered product view](screenshots/categorywise.png)  
*Figure 5 (`docs/screenshots/categorywise.png`): Catalogue filtered to Accessories with active filter chip and updated item count.*

### 5.6 Keyword Search

The search input filters products as the user types by matching against product names and category names. Searching `"shir"` narrows the list to `01 pieces to love` (*Everyday Linen Shirt*) and shows a removable `"shir"` chip alongside the bottom preview-catalogue notice when the Django API is offline.

![Keyword search results](screenshots/search.png)  
*Figure 6 (`docs/screenshots/search.png`): Live search for `"shir"` narrowing the catalogue to one matching item.*

### 5.7 Price Range Filtering and Sorting

Entering `₹2500` to `₹4000` in the sidebar price fields narrows the listing to `05 pieces to love` (products priced at ₹3,890) with a removable `"Price range"` chip. The toolbar dropdown supports sorting by `Featured`, `Newest`, `Price: low to high`, and `Price: high to low`.

![Price range filter view](screenshots/pricerangesort.png)  
*Figure 7 (`docs/screenshots/pricerangesort.png`): Price range filtering (`₹2,500` to `₹4,000`) and sort selector.*

### 5.8 Product Detail Page

Visiting `/product/:id` (`DetPg`) renders a high-resolution product photo, category label, star rating, tax-inclusive INR price, description, and current stock (`12 available`). The quantity stepper clamps selections between `1` and `product.stock`, updates the `Add to bag` button total in real time (for example `02` units = `₹4,998`), and displays up to three related products from the same category below.

![Product detail page](screenshots/overview.png)  
*Figure 8 (`docs/screenshots/overview.png`): Product detail page for Everyday Linen Shirt with quantity `02` (`₹4,998`) and header badge `Bag 2`.*

### 5.9 Shopping Bag and Order Summary

The `/cart` view (`CrtPg`) reads persisted items from `localStorage`, lets users increment, decrement, or remove items, and recalculates the order summary automatically. Orders at or above ₹2,499 qualify for free shipping (`On us`), while smaller orders include a flat `₹99` shipping charge.

![Shopping bag and order summary](screenshots/onbag.png)  
*Figure 9 (`docs/screenshots/onbag.png`): Shopping bag displaying line items, quantity controls, free shipping, and order total (`₹4,998`).*

## 6. Challenges Faced

1. **Missing Python Runtime During Local Verification:**  
   On the development Windows machine, `python` resolved only to the Microsoft Store alias and `py` was absent, so the Django server and database migrations could not be run locally. To keep the storefront functional and testable without the backend running, `useSt()` loads `fallbackCategories` and `fallbackProducts` from `frontend/src/data.js` and runs equivalent filtering and sorting in `ShopPg`, while displaying an unobtrusive notice at the bottom of the catalogue when the API is unreachable.
2. **Cross-Origin Requests Between Vite and Django:**  
   Running Vite on `http://localhost:5173` and Django on `http://127.0.0.1:8000` causes cross-origin requests in the browser. This was handled in two places: `frontend/vite.config.js` proxies `/api` traffic directly to `127.0.0.1:8000` during development, and `backend/config/settings.py` configures `django-cors-headers` for `http://localhost:5173` and `http://127.0.0.1:5173`.
3. **Cart Persistence and Stock Limits Without Authentication:**  
   Because the app has no user login flow, cart state had to survive browser refreshes without exceeding available stock. Serializing the bag to `localStorage` under `nexora-cart`, clamping the detail-page stepper to `product.stock`, and automatically removing items when quantity drops below `1` resolved both requirements.
4. **Responsive Grid and Sidebar Layouts:**  
   The asymmetric 5-category grid, filter sidebar, and two-column detail and cart views needed distinct adjustments on smaller viewports. Media queries in `frontend/src/style.css` (`max-width: 1000px`, `701px-900px`, and `max-width: 700px`) collapse the navigation into a mobile drawer, convert the sidebar into a toggleable `Refine` panel, and adjust grid column counts down to `320px` viewports.

## 7. Conclusion and Local Setup

NEXORA brings together a React and Vite storefront with a Django REST Framework and SQLite backend. The project covers relational data modeling with protected foreign keys, query-driven REST filtering, idempotent product seeding, `localStorage` cart persistence, and an offline fallback dataset.

To run the application locally:

- **Frontend:** Run `npm install` followed by `npm run dev` inside `frontend/`, then open `http://localhost:5173/`. (Verified with `vite build` and live HTTP `200` responses.)
- **Backend (requires Python 3.10+):** Inside `backend/`, create and activate a virtual environment, run `pip install -r requirements.txt`, execute `python manage.py migrate` and `python manage.py seed_products`, and start the server with `python manage.py runserver` (`http://127.0.0.1:8000/api/`).

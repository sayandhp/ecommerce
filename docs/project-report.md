# NEXORA — E-Commerce Product Listing Website

## 1. Cover Page

| Field | Details |
| :--- | :--- |
| Project Title | NEXORA — E-Commerce Product Listing Website |
| Student Name | Sayandh P |
| Course | Full-Stack Web Development |
| Instructor's Name | Sanjana |
| Submission Date | 15 December 2026 |

## 2. Introduction

NEXORA is an e-commerce product listing and shopping bag web app built with React, Vite, Django REST Framework, and SQLite. It lists 25 products split across five categories: Electronics, Fashion, Accessories, Home & Living, and Sports.

I set up the project as a split frontend and backend so the UI and API stay decoupled. On the frontend, visitors can browse collections on the home page, search and filter the catalogue, open individual product pages, and save items in a browser shopping bag. On the backend, Django stores categories and products in SQLite and exposes JSON endpoints with query-string filtering. I also added a matching fallback dataset in `frontend/src/data.js` so the pages still render and filter properly even when the Django server is turned off.

## 3. Project Structure

The project is split into `backend/` for the Django API, `frontend/` for the React app, and `docs/` for documentation and screenshots.

### 3.1 File Organization

| Path | What It Does |
| :--- | :--- |
| `backend/manage.py` | Runs Django management commands (`migrate`, `seed_products`, `runserver`) |
| `backend/requirements.txt` | Lists Python dependencies (`Django`, `djangorestframework`, `django-cors-headers`) |
| `backend/config/settings.py` | Configures installed apps, SQLite path, `Asia/Kolkata` timezone, CORS origins, and DRF JSON output |
| `backend/config/urls.py` | Maps `/admin/` and `/api/` routes |
| `backend/config/wsgi.py` | WSGI entry point for Django |
| `backend/store/models.py` | Defines the `Category` and `Product` ORM tables |
| `backend/store/serializers.py` | Serializes `Category` and `Product` records along with read-only `category_name` and `category_slug` |
| `backend/store/views.py` | Implements `CategoryList`, `ProductList`, and `ProductDetail` API views |
| `backend/store/urls.py` | Wires `categories/`, `products/`, and `products/<int:pk>/` under `/api/` |
| `backend/store/apps.py` | Registers the `store` app with `BigAutoField` |
| `backend/store/migrations/0001_initial.py` | Creates the initial `Category` and `Product` tables |
| `backend/store/management/commands/seed_products.py` | Seeds 5 categories and 25 products into SQLite |
| `frontend/index.html` | Loads the `DM Sans` and `Manrope` fonts and mounts `#root` |
| `frontend/package.json` | Defines frontend packages and Vite scripts (`dev`, `build`, `preview`) |
| `frontend/vite.config.js` | Proxies `/api` calls from Vite to `http://127.0.0.1:8000` |
| `frontend/src/main.jsx` | Wraps `App` in `BrowserRouter` and imports `style.css` |
| `frontend/src/App.jsx` | Holds the `useSt` store hook, header/footer layout, and page components (`HomePg`, `ShopPg`, `DetPg`, `CrtPg`) |
| `frontend/src/data.js` | Exports `fallbackCategories` and `fallbackProducts` (25 items) for offline browsing |
| `frontend/src/style.css` | Holds color variables, grid/flex layouts, animations, and responsive breakpoints |
| `docs/project-report.md` | Project submission report |
| `docs/database-schema.md` | Standalone Mermaid ER diagram |
| `docs/screenshots/` | Captured UI screenshots |
| `README.md`, `.gitignore` | Local setup notes and Git ignore rules |

### 3.2 Architecture and Data Flow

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

When the app loads, `useSt()` in `frontend/src/App.jsx` populates state immediately from `fallbackProducts` and `fallbackCategories`, then fetches `/api/products/` and `/api/categories/` in parallel. If Django answers with `200 OK`, the live records replace the fallback array and the offline banner disappears.

Page navigation runs in the browser via `BrowserRouter`, mapping `/` to `HomePg`, `/shop` to `ShopPg`, `/product/:id` to `DetPg`, and `/cart` to `CrtPg`. Cart items are saved under `nexora-cart` in `localStorage` on every change.

## 4. Technical Stack

| Layer | Technologies & Packages | Version / Setup | Role |
| :--- | :--- | :--- | :--- |
| Frontend Markup & Styling | HTML5, CSS3 | CSS variables, Grid, Flexbox, media queries | Page layout, `Manrope` / `DM Sans` / Georgia typography, and breakpoints (`<=1000px`, `701px-900px`, `<=700px`) |
| Frontend UI & Routing | React, React DOM, React Router DOM, Lucide React | React & Router (`latest`), `lucide-react` (`^0.468.0`) | UI components, client-side routes, state hooks, and icons |
| Build & Dev Tooling | Vite, `@vitejs/plugin-react`, Node.js | ES modules, Node `v26.15.0`, Vite `v8.4.3` | Local dev server on port `5173`, production builds, and `/api` proxy to port `8000` |
| Client Storage & HTTP | Fetch API, `localStorage` | Key: `nexora-cart` | API requests and persistent bag state |
| Backend & API | Python, Django, Django REST Framework, `django-cors-headers` | Python `3.12.10`, `Django>=5.0,<6.0`, `djangorestframework>=3.15,<4.0`, `django-cors-headers>=4.4,<5.0` | Data models, migrations, serializers, filtered REST views, and CORS headers |
| Database | SQLite via Django ORM | `backend/db.sqlite3` (`BigAutoField` PKs) | Stores `Category` and `Product` tables |
| Version Control | Git | `.gitignore` | Ignores `__pycache__/`, `*.sqlite3`, `.venv/`, `node_modules/`, `frontend/dist/`, and `.env` |

## 5. Features and Functionalities

### 5.1 Header and Footer Layout
The header (`Hdr`) sits below a free-shipping banner (`over ₹2,499`) and includes the `NEXORA®` brand link, navigation (`Shop`, `Collections`, `Our story`), a mobile menu toggle, a search link, and a live bag item count. At the bottom of every page, `Ftr` renders quick links, contact links, and a newsletter input.

### 5.2 Home Page (`/`)
The home view (`HomePg`) opens with a full-bleed hero image and a `Discover the collection` link to `/shop`. Below that, `Shop by mood.` arranges the five categories in a staggered grid that links straight to `/shop?category=<slug>`. It also renders four featured items under `Customer favourites.`, a brand story block (`#story`), and a quote strip.

### 5.3 Catalogue, Search, Filters, and Sorting (`/shop`)
`ShopPg` displays all 25 products in a 3-column desktop grid (2 columns on smaller screens) with `Bestseller` or `Considered choice` tags, INR (`₹`) prices, star ratings, wishlist heart toggles, and hover `Add to bag` buttons.

- **Category Sidebar:** Lists `Everything` (`25`) and the five categories (`5` items each). On screens under `700px`, it collapses behind a `Refine` button.
- **Keyword Search:** Filters products on the fly by matching product names and category names.
- **Price Bounds & Sort Menu:** Accepts `Min` and `Max` INR inputs and sorts by `Featured`, `Newest`, `Price: low to high`, or `Price: high to low`.
- **Active Filter Chips:** Shows removable chips for any active category, search text, or price filter, alongside a `Clear all` reset button.

### 5.4 Product Detail Page (`/product/:id`)
`DetPg` loads a larger product photo (`w=1400`), category label, rating, tax-inclusive price, description, and stock count. The quantity stepper stays between `1` and `product.stock`, updates the price shown inside the `Add to bag` button (`price * qty`), and flashes a short confirmation when clicked. Below the main details, it lists up to three related products from the same category.

### 5.5 Shopping Bag (`/cart`)
`CrtPg` reads the saved bag from `localStorage`, lets users change quantities or remove lines, and calculates the order summary automatically. Subtotals at or above ₹2,499 get free shipping (`On us`), while smaller orders add `₹99`. Clicking checkout pops up a demo confirmation alert since payment processing is not part of this build.

### 5.6 Django REST Endpoints and Seeding
- `GET /api/categories/` returns all categories sorted by `name`.
- `GET /api/products/` uses `select_related("category")` and filters by `category`, `search`, `min_price`, `max_price`, and `ordering` (`featured`, `newest`, `price`, `-price`).
- `GET /api/products/<int:pk>/` returns one product with `category_name` and `category_slug`.
- `python manage.py seed_products` runs `update_or_create` to populate 5 categories and 25 products without creating duplicates if run again.

## 6. Screenshots and Visuals

### 6.1 Home Page and Navigation

![Home page hero and navigation bar](screenshots/home.png)  
*Figure 1 (`docs/screenshots/home.png`): Home page hero banner, shipping strip, and navigation header.*

### 6.2 Category Collections

![Category collections grid](screenshots/colloction.png)  
*Figure 2 (`docs/screenshots/colloction.png`): Five-category collection grid linking to filtered shop pages.*

### 6.3 Brand Story and Footer

![Brand story section and footer](screenshots/ourstory.png)  
*Figure 3 (`docs/screenshots/ourstory.png`): Brand story block, quote strip, and footer.*

### 6.4 Full Product Catalogue

![Full product catalogue](screenshots/shop.png)  
*Figure 4 (`docs/screenshots/shop.png`): `/shop` listing showing all 25 items, sidebar counts, and sort controls.*

### 6.5 Category Filtering

![Category-filtered product view](screenshots/categorywise.png)  
*Figure 5 (`docs/screenshots/categorywise.png`): Accessories category filter (`05 pieces to love`) with active chip.*

### 6.6 Keyword Search

![Keyword search results](screenshots/search.png)  
*Figure 6 (`docs/screenshots/search.png`): Live search for `"shir"` narrowing the list to Everyday Linen Shirt.*

### 6.7 Price Range Filtering and Sorting

![Price range filter view](screenshots/pricerangesort.png)  
*Figure 7 (`docs/screenshots/pricerangesort.png`): Price filter (`₹2,500` to `₹4,000`) showing five matching items.*

### 6.8 Product Detail View

![Product detail page](screenshots/overview.png)  
*Figure 8 (`docs/screenshots/overview.png`): Product detail page for Everyday Linen Shirt with quantity `02` (`₹4,998`) and `Bag 2` in the header.*

### 6.9 Shopping Bag and Order Summary

![Shopping bag and order summary](screenshots/onbag.png)  
*Figure 9 (`docs/screenshots/onbag.png`): Shopping bag with updated quantity, free shipping (`On us`), and `₹4,998` total.*

## 7. Database Structure

The database tables live in `backend/store/models.py` and `backend/store/migrations/0001_initial.py`. SQLite stores two tables in a one-to-many (`1:N`) relationship: one `Category` can contain many `Product` rows, and each `Product` links back to one `Category`.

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

- **Category (`store_category`):** Uses a `BigAutoField` primary key, unique `name` (`max_length=80`) and `slug` fields, optional `description`, and an `image` URL.
- **Product (`store_product`):** Stores `name` (`max_length=160`), unique `slug`, `description`, `price` (`DecimalField(max_digits=10, decimal_places=2)`), `image`, `rating` (`DecimalField(max_digits=2, decimal_places=1, default=4.5)`), `stock` (`PositiveIntegerField`), `featured` (`BooleanField`), and `created_at` (`DateTimeField(auto_now_add=True)`).
- **Referential Integrity:** `Product.category` uses `on_delete=models.PROTECT` (`related_name="products"`), so Django blocks deleting a category while products still point to it.
- **Seeding:** `seed_products` creates 5 categories and 25 products (5 per category, 2 featured per category, priced from ₹1,799 to ₹5,299).

## 8. Challenges Faced

1. **Keeping the UI Usable Before Python Setup:**  
   Initially, running `python` on this Windows machine opened the Microsoft Store alias, so the Django server could not start locally. Adding `fallbackCategories` and `fallbackProducts` in `frontend/src/data.js` and duplicating the filter/sort logic in `ShopPg` let me build and test the whole storefront before setting up `backend/.venv` with Python `3.12.10`.
2. **CORS Between Vite and Django:**  
   Serving React on port `5173` and Django on port `8000` triggers browser cross-origin blocks. I handled this in both configs: `frontend/vite.config.js` forwards `/api` requests to `127.0.0.1:8000`, and `backend/config/settings.py` allows `http://localhost:5173` and `http://127.0.0.1:5173` via `django-cors-headers`.
3. **Cart Persistence and Stock Limits Without Login:**  
   Because there is no user login flow, the bag needed to survive page reloads while staying within stock limits. Saving serialized cart items under `nexora-cart` in `localStorage`, clamping the detail-page stepper to `product.stock`, and dropping items whenever quantity goes below `1` fixed both edge cases.
4. **Mobile and Tablet Grids:**  
   The 5-tile category layout, sidebar filters, and two-column detail and cart views did not fit narrow viewports out of the box. Adding media queries in `frontend/src/style.css` (`1000px`, `701px-900px`, and `700px`) moved the navigation links into a dropdown drawer, tucked the sidebar under a `Refine` button, and adjusted grid columns down to `320px`.

## 9. Conclusion

NEXORA connects a React and Vite storefront to a Django REST Framework and SQLite backend. Building it tied together relational modeling with protected foreign keys, query-parameter filtering on REST endpoints, idempotent database seeding, `localStorage` cart math, and responsive CSS layouts.

Working through the offline fallback and local proxy setup also showed how useful it is to decouple UI state from API availability early on. Next steps for the app would be adding user accounts, order persistence in Django, and a real checkout flow.

## 10. Repository Submission

- **Repository:** `https://github.com/sayandhp/ecommerce` (branch: `main`)

### Local Run Commands

- **Backend:** Activate `backend\.venv` (`backend\.venv\Scripts\activate` on Windows), run `python manage.py migrate` and `python manage.py seed_products`, then start Django with `python manage.py runserver` (`http://127.0.0.1:8000/api/`).
- **Frontend:** Run `npm install` and `npm run dev` inside `frontend/`, then open `http://localhost:5173/`.

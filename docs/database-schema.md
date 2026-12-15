# NEXORA database schema

SQLite stores the catalogue through Django ORM. `Category` has a one-to-many relationship with `Product`: each product references exactly one category, and a category may contain many products. Category deletion is protected while products refer to it.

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

The initial schema is versioned in `backend/store/migrations/0001_initial.py`. Run `python manage.py migrate` after installing backend requirements.

# NEXORA Database Schema

SQLite stores the product catalogue through Django ORM. `Category` and `Product` have a one-to-many relationship: each product points to one category, and a category can hold many products. Deleting a category that still has products is blocked by `on_delete=models.PROTECT`.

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

The initial migration lives in `backend/store/migrations/0001_initial.py`. Run `python manage.py migrate` after installing backend packages.

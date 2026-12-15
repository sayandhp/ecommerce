from django.db import models

# db tables
class Category(models.Model):
  name = models.CharField(max_length=80, unique=True)
  slug = models.SlugField(unique=True)
  description = models.TextField(blank=True)
  image = models.URLField(blank=True)

  def __str__(self):
      return self.name

class Product(models.Model):
    name = models.CharField(max_length=160)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    price = models.DecimalField(max_digits=10, decimal_places=2)
    category = models.ForeignKey(Category, related_name="products", on_delete=models.PROTECT)
    image = models.URLField()
    rating = models.DecimalField(max_digits=2, decimal_places=1, default=4.5)
    stock = models.PositiveIntegerField(default=0)
    featured = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
      return self.name

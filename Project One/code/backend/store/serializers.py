from rest_framework import serializers
from .models import Category, Product

class CategorySerializer(serializers.ModelSerializer):
  class Meta:
    model = Category
    fields = ["id", "name", "slug", "description", "image"]

class ProductSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)
    category_slug = serializers.SlugField(source="category.slug", read_only=True)

    class Meta:
      model = Product
      fields = ["id", "name", "slug", "description", "price", "category", "category_name", "category_slug", "image", "rating", "stock", "featured", "created_at"]

from django.db.models import Q
from rest_framework import generics
from .models import Category, Product
from .serializers import CategorySerializer, ProductSerializer

class CategoryList(generics.ListAPIView):
  queryset = Category.objects.all().order_by("name")
  serializer_class = CategorySerializer

class ProductList(generics.ListAPIView):
    serializer_class = ProductSerializer

    def get_queryset(self):
      qs = Product.objects.select_related("category").all()
      prm = self.request.query_params
      cat = prm.get("category")
      if cat:
          qs = qs.filter(Q(category__slug=cat) | Q(category__name__iexact=cat))
      q = prm.get("search")
      if q:
        qs = qs.filter(Q(name__icontains=q) | Q(description__icontains=q) | Q(category__name__icontains=q))
      # skip non-numeric price params instead of raising 400
      for k, op in (("min_price", "gte"), ("max_price", "lte")):
          v = prm.get(k)
          if v:
            try:
              qs = qs.filter(**{f"price__{op}": float(v)})
            except ValueError:
              pass
      ordKey = prm.get("ordering", "featured")
      ordMap = {"price": "price", "-price": "-price", "newest": "-created_at", "featured": "-featured"}
      return qs.order_by(ordMap.get(ordKey, "-featured"), "name")

class ProductDetail(generics.RetrieveAPIView):
  queryset = Product.objects.select_related("category")
  serializer_class = ProductSerializer

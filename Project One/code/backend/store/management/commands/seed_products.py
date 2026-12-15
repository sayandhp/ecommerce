from django.core.management.base import BaseCommand
from django.utils.text import slugify
from store.models import Category, Product

# sample catalog
RAW = {
  "Electronics": ["Arc Wireless Headphones", "Pulse Mini Speaker", "Nova Smartwatch", "Orbit Mechanical Keyboard", "Halo Desk Lamp"],
  "Fashion": ["Everyday Linen Shirt", "Studio Crossbody", "Weekend Tote", "Cloud Knit Sweater", "Contour Sunglasses"],
  "Accessories": ["Leather Card Holder", "Analog Field Watch", "Everyday Chain", "Travel Organizer", "Classic Belt"],
  "Home & Living": ["Form Ceramic Set", "Luna Table Light", "Softline Throw", "Stoneware Vase", "Oak Serving Board"],
  "Sports": ["Trail Runner Bottle", "Core Yoga Mat", "Active Duffle", "Grip Training Set", "Tempo Running Cap"],
}

PICS = [
    "photo-1505740420928-5e560c06d30e", "photo-1608043152269-423dbba4e7e1", "photo-1523275335684-37898b6baf30",
    "photo-1587829741301-dc798b83add3", "photo-1507473885765-e6ed057f782c", "photo-1521572163474-6864f9cf17ab",
    "photo-1553062407-98eeb64c6a62", "photo-1542291026-7eec264c27ff", "photo-1571781926291-c477ebfd024b",
    "photo-1548036328-c9fa89d128fa", "photo-1523275335684-37898b6baf30", "photo-1524805444758-089113d48a6d",
    "photo-1611652022419-a9419f74343d", "photo-1553062407-98eeb64c6a62", "photo-1622560480654-d96214fdc887",
    "photo-1578749556568-bc2c40e68b61", "photo-1507473885765-e6ed057f782c", "photo-1600369671236-e74521d4b6ad",
    "photo-1578500494198-246f612d3b3d", "photo-1603199506016-b9a594b593c0", "photo-1602143407151-7111542de6e8",
    "photo-1506629905607-d9d3d7d24c98", "photo-1553062407-98eeb64c6a62", "photo-1584735935682-2f2b69dff9d2",
    "photo-1521572163474-6864f9cf17ab",
]

class Command(BaseCommand):
  help = "Seed categories and products."

  def handle(self, *args, **opts):
      cats = {}
      for nm in RAW:
        cats[nm], _ = Category.objects.update_or_create(slug=slugify(nm), defaults={
            "name": nm,
            "description": f"A considered collection of {nm.lower()} for everyday living.",
            "image": f"https://images.unsplash.com/{PICS[list(RAW).index(nm)*5]}?auto=format&fit=crop&w=800&q=85"
        })
      idx = 0
      for catNm, nms in RAW.items():
          for j, nm in enumerate(nms):
            slg = slugify(nm)
            Product.objects.update_or_create(slug=slg, defaults={
              "name": nm,
              "description": f"Meet the {nm}, thoughtfully designed with premium materials and considered details. Made for daily use, built to last.",
              "price": [2499, 3890, 5299, 1799, 2190][j],
              "category": cats[catNm],
              "image": f"https://images.unsplash.com/{PICS[idx]}?auto=format&fit=crop&w=900&q=85",
              "rating": [4.8, 4.6, 4.9, 4.5, 4.7][j],
              "stock": 8 + j * 3,
              "featured": j < 2
            })
            idx += 1
      self.stdout.write(self.style.SUCCESS("Seeded 5 categories and 25 products."))

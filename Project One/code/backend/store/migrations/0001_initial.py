from django.db import migrations, models
import django.db.models.deletion

class Migration(migrations.Migration):
    initial = True
    dependencies = []
    operations = [
        migrations.CreateModel(name="Category", fields=[("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")), ("name", models.CharField(max_length=80, unique=True)), ("slug", models.SlugField(unique=True)), ("description", models.TextField(blank=True)), ("image", models.URLField(blank=True))]),
        migrations.CreateModel(name="Product", fields=[("id", models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name="ID")), ("name", models.CharField(max_length=160)), ("slug", models.SlugField(unique=True)), ("description", models.TextField()), ("price", models.DecimalField(decimal_places=2, max_digits=10)), ("image", models.URLField()), ("rating", models.DecimalField(decimal_places=1, default=4.5, max_digits=2)), ("stock", models.PositiveIntegerField(default=0)), ("featured", models.BooleanField(default=False)), ("created_at", models.DateTimeField(auto_now_add=True)), ("category", models.ForeignKey(on_delete=django.db.models.deletion.PROTECT, related_name="products", to="store.category"))]),
    ]

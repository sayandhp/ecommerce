// Fallback data so the storefront still works when the Django server isn't running
const raw = [
  ['Arc Wireless Headphones','Electronics',2499,'photo-1505740420928-5e560c06d30e'],['Pulse Mini Speaker','Electronics',3890,'photo-1608043152269-423dbba4e7e1'],['Nova Smartwatch','Electronics',5299,'photo-1523275335684-37898b6baf30'],['Orbit Mechanical Keyboard','Electronics',1799,'photo-1587829741301-dc798b83add3'],['Halo Desk Lamp','Electronics',2190,'photo-1507473885765-e6ed057f782c'],
  ['Everyday Linen Shirt','Fashion',2499,'photo-1521572163474-6864f9cf17ab'],['Studio Crossbody','Fashion',3890,'photo-1553062407-98eeb64c6a62'],['Weekend Tote','Fashion',5299,'photo-1542291026-7eec264c27ff'],['Cloud Knit Sweater','Fashion',1799,'photo-1571781926291-c477ebfd024b'],['Contour Sunglasses','Fashion',2190,'photo-1548036328-c9fa89d128fa'],
  ['Leather Card Holder','Accessories',2499,'photo-1523275335684-37898b6baf30'],['Analog Field Watch','Accessories',3890,'photo-1524805444758-089113d48a6d'],['Everyday Chain','Accessories',5299,'photo-1611652022419-a9419f74343d'],['Travel Organizer','Accessories',1799,'photo-1553062407-98eeb64c6a62'],['Classic Belt','Accessories',2190,'photo-1622560480654-d96214fdc887'],
  ['Form Ceramic Set','Home & Living',2499,'photo-1578749556568-bc2c40e68b61'],['Luna Table Light','Home & Living',3890,'photo-1507473885765-e6ed057f782c'],['Softline Throw','Home & Living',5299,'photo-1600369671236-e74521d4b6ad'],['Stoneware Vase','Home & Living',1799,'photo-1578500494198-246f612d3b3d'],['Oak Serving Board','Home & Living',2190,'photo-1603199506016-b9a594b593c0'],
  ['Trail Runner Bottle','Sports',2499,'photo-1602143407151-7111542de6e8'],['Core Yoga Mat','Sports',3890,'photo-1506629905607-d9d3d7d24c98'],['Active Duffle','Sports',5299,'photo-1553062407-98eeb64c6a62'],['Grip Training Set','Sports',1799,'photo-1584735935682-2f2b69dff9d2'],['Tempo Running Cap','Sports',2190,'photo-1521572163474-6864f9cf17ab']
]

export const fallbackProducts = raw.map(([nm, cat, pr, pic], idx) => ({
  id: idx + 1,
  name: nm,
    slug: nm.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    category_name: cat,
  category_slug: cat.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
  category: idx < 5 ? 1 : idx < 10 ? 2 : idx < 15 ? 3 : idx < 20 ? 4 : 5,
    price: pr,
  rating: [4.8, 4.6, 4.9, 4.5, 4.7][idx % 5],
  stock: 12,
    featured: idx % 5 < 2,
  description: `Meet the ${nm}, thoughtfully designed with premium materials and considered details. Made for daily use, built to last.`,
  image: `https://images.unsplash.com/${pic}?auto=format&fit=crop&w=900&q=85`,
    created_at: new Date(Date.now() - idx * 86400000).toISOString()
}))

export const fallbackCategories = ['Electronics', 'Fashion', 'Accessories', 'Home & Living', 'Sports'].map((nm, idx) => ({
    id: idx + 1,
  name: nm,
  slug: nm.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    image: `https://images.unsplash.com/${raw[idx * 5][3]}?auto=format&fit=crop&w=900&q=85`,
  description: `A considered collection of ${nm.toLowerCase()}.`
}))

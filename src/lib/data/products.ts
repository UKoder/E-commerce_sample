export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  variants?: string[];
  badge?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
}

export const categories: Category[] = [
  {
    id: "electronics",
    name: "Electronics",
    description: "Latest gadgets and tech accessories",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&auto=format&fit=crop&q=60",
    productCount: 42,
  },
  {
    id: "fashion",
    name: "Fashion",
    description: "Trendy clothing and accessories",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&auto=format&fit=crop&q=60",
    productCount: 128,
  },
  {
    id: "home",
    name: "Home & Living",
    description: "Decor and essentials for your home",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&auto=format&fit=crop&q=60",
    productCount: 85,
  },
  {
    id: "sports",
    name: "Sports & Outdoors",
    description: "Gear for your active lifestyle",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800&auto=format&fit=crop&q=60",
    productCount: 56,
  },
  {
    id: "beauty",
    name: "Beauty & Health",
    description: "Skincare, makeup, and wellness",
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&auto=format&fit=crop&q=60",
    productCount: 73,
  },
  {
    id: "books",
    name: "Books & Media",
    description: "Books, music, and entertainment",
    image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&auto=format&fit=crop&q=60",
    productCount: 94,
  },
];

export const products: Product[] = [
  // Electronics
  {
    id: "1",
    name: "Premium Wireless Headphones",
    description: "High-quality wireless headphones with active noise cancellation, 30-hour battery life, and premium sound quality.",
    price: 249.99,
    originalPrice: 299.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=60",
    category: "electronics",
    rating: 4.8,
    reviews: 234,
    inStock: true,
    variants: ["Black", "Silver", "Blue"],
    badge: "Bestseller",
  },
  {
    id: "2",
    name: "Smart Watch Pro",
    description: "Advanced fitness tracking, heart rate monitoring, GPS, and 7-day battery life in a sleek design.",
    price: 399.99,
    originalPrice: 449.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=60",
    category: "electronics",
    rating: 4.7,
    reviews: 189,
    inStock: true,
    variants: ["Midnight", "Starlight", "Green"],
    badge: "New",
  },
  {
    id: "3",
    name: "4K Webcam",
    description: "Professional 4K webcam with auto-focus, noise reduction microphone, and wide-angle lens.",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&auto=format&fit=crop&q=60",
    category: "electronics",
    rating: 4.5,
    reviews: 156,
    inStock: true,
  },
  {
    id: "4",
    name: "Portable Bluetooth Speaker",
    description: "360-degree sound, waterproof design, 20-hour battery, perfect for outdoor adventures.",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop&q=60",
    category: "electronics",
    rating: 4.6,
    reviews: 312,
    inStock: true,
    variants: ["Black", "Red", "Teal"],
  },
  // Fashion
  {
    id: "5",
    name: "Classic Leather Jacket",
    description: "Genuine leather jacket with timeless design, premium zippers, and comfortable fit.",
    price: 299.99,
    originalPrice: 399.99,
    image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&auto=format&fit=crop&q=60",
    category: "fashion",
    rating: 4.9,
    reviews: 78,
    inStock: true,
    variants: ["Brown", "Black"],
    badge: "Premium",
  },
  {
    id: "6",
    name: "Minimalist Sneakers",
    description: "Clean, modern sneakers with breathable mesh upper and cushioned sole for all-day comfort.",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=60",
    category: "fashion",
    rating: 4.7,
    reviews: 445,
    inStock: true,
    variants: ["White", "Black", "Gray"],
    badge: "Popular",
  },
  {
    id: "7",
    name: "Designer Sunglasses",
    description: "UV400 protection polarized lenses in a stylish aviator frame with premium metal construction.",
    price: 159.99,
    originalPrice: 199.99,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&auto=format&fit=crop&q=60",
    category: "fashion",
    rating: 4.6,
    reviews: 123,
    inStock: true,
    variants: ["Gold/Brown", "Silver/Gray", "Black/Black"],
  },
  {
    id: "8",
    name: "Cotton Crew Neck T-Shirt",
    description: "Premium 100% organic cotton t-shirt with reinforced stitching and perfect fit.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&auto=format&fit=crop&q=60",
    category: "fashion",
    rating: 4.4,
    reviews: 567,
    inStock: true,
    variants: ["White", "Black", "Navy", "Gray", "Olive"],
  },
  // Home
  {
    id: "9",
    name: "Smart LED Desk Lamp",
    description: "Dimmable LED lamp with wireless charging base, app control, and multiple color temperatures.",
    price: 69.99,
    originalPrice: 89.99,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800&auto=format&fit=crop&q=60",
    category: "home",
    rating: 4.8,
    reviews: 234,
    inStock: true,
    variants: ["White", "Black"],
  },
  {
    id: "10",
    name: "Ceramic Coffee Mug Set",
    description: "Set of 4 handcrafted ceramic mugs with modern minimalist design, dishwasher safe.",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&auto=format&fit=crop&q=60",
    category: "home",
    rating: 4.7,
    reviews: 189,
    inStock: true,
    variants: ["White", "Sage", "Terracotta"],
  },
  {
    id: "11",
    name: "Velvet Throw Pillows",
    description: "Set of 2 premium velvet throw pillows with invisible zippers and plush filling.",
    price: 39.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=800&auto=format&fit=crop&q=60",
    category: "home",
    rating: 4.5,
    reviews: 156,
    inStock: true,
    variants: ["Navy", "Blush", "Emerald", "Mustard"],
    badge: "Sale",
  },
  {
    id: "12",
    name: "Scented Candle Collection",
    description: "Set of 3 luxury soy candles with essential oils, 40-hour burn time each.",
    price: 54.99,
    image: "https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=800&auto=format&fit=crop&q=60",
    category: "home",
    rating: 4.8,
    reviews: 312,
    inStock: true,
    badge: "Gift",
  },
  // Sports
  {
    id: "13",
    name: "Yoga Mat Premium",
    description: "Extra thick 8mm yoga mat with non-slip surface, carrying strap, and eco-friendly materials.",
    price: 49.99,
    originalPrice: 69.99,
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop&q=60",
    category: "sports",
    rating: 4.9,
    reviews: 423,
    inStock: true,
    variants: ["Purple", "Teal", "Pink", "Gray"],
    badge: "Top Rated",
  },
  {
    id: "14",
    name: "Resistance Bands Set",
    description: "5-piece resistance band set with door anchor, handles, and ankle straps for full-body workouts.",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&auto=format&fit=crop&q=60",
    category: "sports",
    rating: 4.6,
    reviews: 267,
    inStock: true,
  },
  {
    id: "15",
    name: "Stainless Steel Water Bottle",
    description: "32oz vacuum insulated bottle keeps drinks cold for 24 hours or hot for 12 hours.",
    price: 29.99,
    originalPrice: 39.99,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=60",
    category: "sports",
    rating: 4.7,
    reviews: 589,
    inStock: true,
    variants: ["Silver", "Black", "Blue", "Rose Gold"],
  },
  {
    id: "16",
    name: "Foam Roller",
    description: "High-density foam roller for muscle recovery, myofascial release, and physical therapy.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=800&auto=format&fit=crop&q=60",
    category: "sports",
    rating: 4.5,
    reviews: 178,
    inStock: true,
    variants: ["Black", "Blue", "Pink"],
  },
  // Beauty
  {
    id: "17",
    name: "Skincare Essentials Kit",
    description: "Complete 5-step skincare routine with cleanser, toner, serum, moisturizer, and SPF.",
    price: 89.99,
    originalPrice: 119.99,
    image: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=800&auto=format&fit=crop&q=60",
    category: "beauty",
    rating: 4.8,
    reviews: 234,
    inStock: true,
    badge: "Best Value",
  },
  {
    id: "18",
    name: "Professional Hair Dryer",
    description: "Ionic hair dryer with 3 heat settings, cool shot button, and concentrator nozzle.",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1522338140262-f46f5913618a?w=800&auto=format&fit=crop&q=60",
    category: "beauty",
    rating: 4.6,
    reviews: 156,
    inStock: true,
    variants: ["Black", "White", "Pink"],
  },
  {
    id: "19",
    name: "Natural Makeup Palette",
    description: "12-color eyeshadow palette with natural earth tones, blendable and long-lasting formula.",
    price: 44.99,
    originalPrice: 59.99,
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&auto=format&fit=crop&q=60",
    category: "beauty",
    rating: 4.7,
    reviews: 345,
    inStock: true,
    badge: "Cruelty Free",
  },
  {
    id: "20",
    name: "Essential Oil Diffuser",
    description: "Ultrasonic diffuser with 7-color LED lights, 300ml capacity, and auto-shutoff feature.",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800&auto=format&fit=crop&q=60",
    category: "beauty",
    rating: 4.5,
    reviews: 267,
    inStock: true,
    variants: ["White", "Wood Grain", "Black"],
  },
  // Books
  {
    id: "21",
    name: "Minimalist Living Guide",
    description: "A comprehensive guide to decluttering your life and finding joy in simplicity.",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&auto=format&fit=crop&q=60",
    category: "books",
    rating: 4.8,
    reviews: 123,
    inStock: true,
    badge: "Bestseller",
  },
  {
    id: "22",
    name: "Vinyl Record Player",
    description: "Retro-style turntable with built-in speakers, Bluetooth connectivity, and RCA output.",
    price: 129.99,
    originalPrice: 159.99,
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=800&auto=format&fit=crop&q=60",
    category: "books",
    rating: 4.6,
    reviews: 89,
    inStock: true,
    variants: ["Wood", "Black"],
  },
  {
    id: "23",
    name: "Classic Literature Collection",
    description: "Box set of 10 timeless classics with beautifully designed hardcover editions.",
    price: 79.99,
    originalPrice: 99.99,
    image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&auto=format&fit=crop&q=60",
    category: "books",
    rating: 4.9,
    reviews: 67,
    inStock: true,
    badge: "Limited",
  },
  {
    id: "24",
    name: "Art Supplies Premium Set",
    description: "72-piece art set with acrylic paints, brushes, canvas, and sketching pencils.",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=60",
    category: "books",
    rating: 4.7,
    reviews: 234,
    inStock: true,
  },
];

export const getFeaturedProducts = () => {
  return products.filter((p) => p.badge === "Bestseller" || p.badge === "New").slice(0, 8);
};

export const getProductsByCategory = (categoryId: string) => {
  return products.filter((p) => p.category === categoryId);
};

export const getProductById = (id: string) => {
  return products.find((p) => p.id === id);
};

export const searchProducts = (query: string) => {
  const lowercaseQuery = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(lowercaseQuery) ||
      p.description.toLowerCase().includes(lowercaseQuery) ||
      p.category.toLowerCase().includes(lowercaseQuery)
  );
};

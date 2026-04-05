export const PRODUCTS = [
  { id: 1, name: "Essential Tee", color: "Chalk White", price: 1499, tag: "Bestseller", category: "Tops", gender: "Unisex", sizes: ["XS","S","M","L","XL"], img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700&q=85" },
  { id: 2, name: "Relaxed Trouser", color: "Stone Grey", price: 2199, tag: "New", category: "Bottoms", gender: "Men", sizes: ["S","M","L","XL","XXL"], img: "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?w=700&q=85" },
  { id: 3, name: "Minimal Overshirt", color: "Slate", price: 2799, tag: null, category: "Tops", gender: "Men", sizes: ["S","M","L","XL"], img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=700&q=85" },
  { id: 4, name: "Linen Shorts", color: "Sand", price: 1299, tag: "Limited", category: "Bottoms", gender: "Men", sizes: ["S","M","L","XL"], img: "https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=700&q=85" },
  { id: 5, name: "Classic Hoodie", color: "Warm Oat", price: 2999, tag: "New", category: "Tops", gender: "Unisex", sizes: ["XS","S","M","L","XL","XXL"], img: "https://images.unsplash.com/photo-1556821840-3a63f15732ce?w=700&q=85" },
  { id: 6, name: "Cargo Pant", color: "Olive Drab", price: 2499, tag: null, category: "Bottoms", gender: "Men", sizes: ["S","M","L","XL"], img: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=700&q=85" },
  { id: 7, name: "Draped Jacket", color: "Charcoal", price: 3999, tag: "Limited", category: "Outerwear", gender: "Unisex", sizes: ["S","M","L","XL"], img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700&q=85" },
  { id: 8, name: "Muscle Tank", color: "Ecru", price: 999, tag: null, category: "Tops", gender: "Men", sizes: ["S","M","L","XL"], img: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=700&q=85" },
  { id: 9, name: "Wide-Leg Jean", color: "Raw Indigo", price: 2799, tag: "Bestseller", category: "Bottoms", gender: "Women", sizes: ["XS","S","M","L","XL"], img: "https://images.unsplash.com/photo-1555689502-c4b22d76c56f?w=700&q=85" },
  { id: 10, name: "Knit Sweater", color: "Dusty Rose", price: 2599, tag: "New", category: "Tops", gender: "Women", sizes: ["XS","S","M","L"], img: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=700&q=85" },
  { id: 11, name: "Coach Jacket", color: "Fog White", price: 3499, tag: null, category: "Outerwear", gender: "Unisex", sizes: ["S","M","L","XL"], img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700&q=85" },
  { id: 12, name: "Pleated Skirt", color: "Cream", price: 1799, tag: "Limited", category: "Bottoms", gender: "Women", sizes: ["XS","S","M","L"], img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=700&q=85" },
  { id: 13, name: "Linen Shirt", color: "Off White", price: 1999, tag: "Bestseller", category: "Tops", gender: "Men", sizes: ["S","M","L","XL","XXL"], img: "https://images.unsplash.com/photo-1603252109303-2751441dd157?w=700&q=85" },
  { id: 14, name: "Zip Hoodie", color: "Ash Grey", price: 2999, tag: null, category: "Tops", gender: "Unisex", sizes: ["XS","S","M","L","XL","XXL"], img: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?w=700&q=85" },
  { id: 15, name: "Trench Coat", color: "Camel", price: 5499, tag: "New", category: "Outerwear", gender: "Women", sizes: ["XS","S","M","L"], img: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=700&q=85" },
  { id: 16, name: "Polo Shirt", color: "Navy", price: 1799, tag: null, category: "Tops", gender: "Men", sizes: ["S","M","L","XL","XXL"], img: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=700&q=85" },
  { id: 17, name: "Wrap Dress", color: "Terracotta", price: 2899, tag: "New", category: "Dresses", gender: "Women", sizes: ["XS","S","M","L"], img: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?w=700&q=85" },
  { id: 18, name: "Midi Dress", color: "Ivory", price: 3199, tag: "Bestseller", category: "Dresses", gender: "Women", sizes: ["XS","S","M","L","XL"], img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=700&q=85" },
  { id: 19, name: "Bomber Jacket", color: "Forest Green", price: 4299, tag: "Limited", category: "Outerwear", gender: "Men", sizes: ["S","M","L","XL"], img: "https://images.unsplash.com/photo-1544923246-77307dd654cb?w=700&q=85" },
  { id: 20, name: "Ribbed Tank", color: "Black", price: 899, tag: null, category: "Tops", gender: "Women", sizes: ["XS","S","M","L"], img: "https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?w=700&q=85" },
];

export const CATEGORIES = ["All", "Tops", "Bottoms", "Outerwear", "Dresses"];
export const GENDERS = ["All", "Men", "Women", "Unisex"];
export const SORT_OPTIONS = [
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
];

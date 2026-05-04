export type Category = "All" | "Electronics" | "Clothing" | "Home" | "Sports" | "Beauty";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: Exclude<Category, "All">;
  badge?: "Sale" | "New" | "Hot" | "Limited";
  description: string;
}

export const CATEGORIES: Category[] = ["All", "Electronics", "Clothing", "Home", "Sports", "Beauty"];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Wireless Noise-Cancelling Headphones",
    price: 79.99,
    originalPrice: 129.99,
    rating: 4.8,
    reviewCount: 2341,
    image: "https://m.media-amazon.com/images/I/51f7KKP25PL._AC_UF894,1000_QL80_.jpg",
    category: "Electronics",
    badge: "Sale",
    description: "Premium sound with 30-hour battery life and active noise cancellation.",
  },
  {
    id: 2,
    name: "Minimalist Leather Watch",
    price: 149.00,
    rating: 4.7,
    reviewCount: 876,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWbGdITCpn4S05ssZrcFdez4zb7sVKuGK3rw&s",
    category: "Clothing",
    badge: "New",
    description: "Slim profile with genuine leather strap and sapphire crystal glass.",
  },
  {
    id: 3,
    name: "Smart Home Speaker",
    price: 59.99,
    originalPrice: 89.99,
    rating: 4.5,
    reviewCount: 1203,
    image: "https://i.pcmag.com/imagery/roundups/017S1tRIBIkr8Mfan0lnX4J-59..v1657221180.jpg",
    category: "Electronics",
    badge: "Sale",
    description: "360° sound with built-in voice assistant and multi-room audio.",
  },
  {
    id: 4,
    name: "Organic Cotton Hoodie",
    price: 64.99,
    rating: 4.6,
    reviewCount: 543,
    image: "https://live.royalapparel.net/prodimg/hires/21052ORGEVG_081423145018.png",
    category: "Clothing",
    badge: "Hot",
    description: "Ultra-soft 100% organic cotton with a relaxed, oversized fit.",
  },
  {
    id: 5,
    name: "Ceramic Pour-Over Coffee Set",
    price: 44.99,
    rating: 4.9,
    reviewCount: 389,
    image: "https://m.media-amazon.com/images/I/7159+ELcEOL._AC_UF894,1000_QL80_.jpg",
    category: "Home",
    badge: "New",
    description: "Handcrafted ceramic dripper with matching carafe and filters.",
  },
  {
    id: 6,
    name: "Yoga Mat Pro",
    price: 38.00,
    originalPrice: 55.00,
    rating: 4.7,
    reviewCount: 1102,
    image: "https://www.manduka.com/cdn/shop/files/111011050-Mats-PRO71-BLACK-SAGE-01.jpg?v=1768944270&width=871",
    category: "Sports",
    badge: "Sale",
    description: "Non-slip surface with alignment lines and carrying strap included.",
  },
  {
    id: 7,
    name: "Vitamin C Glow Serum",
    price: 34.99,
    rating: 4.8,
    reviewCount: 2876,
    image: "https://geekandgorgeous.us/cdn/shop/files/C-Glow-web.jpg?crop=center&height=2048&v=1705591084&width=2048",
    category: "Beauty",
    badge: "Hot",
    description: "Brightening formula with 15% Vitamin C and hyaluronic acid.",
  },
  {
    id: 8,
    name: "Mechanical Keyboard TKL",
    price: 119.00,
    rating: 4.6,
    reviewCount: 654,
    image: "https://i.rtings.com/assets/pages/ATQ9oxjh/best-tkl-keyboards-20250404-medium.jpg?format=auto",
    category: "Electronics",
    description: "Tenkeyless layout with tactile switches and per-key RGB lighting.",
  },
  {
    id: 9,
    name: "Linen Throw Blanket",
    price: 49.99,
    rating: 4.5,
    reviewCount: 298,
    image: "https://m.media-amazon.com/images/I/71EUmwZhM6L._AC_UF894,1000_QL80_.jpg",
    category: "Home",
    description: "Lightweight stonewashed linen perfect for year-round comfort.",
  },
  {
    id: 10,
    name: "Running Shoes Ultra",
    price: 94.99,
    originalPrice: 130.00,
    rating: 4.7,
    reviewCount: 1567,
    image: "https://cdn.runrepeat.com/storage/gallery/buying_guide_primary/267/267-best-ultra-running-shoes-15820184-main.jpg",
    category: "Sports",
    badge: "Sale",
    description: "Responsive foam midsole with breathable mesh upper for long runs.",
  },
  {
    id: 11,
    name: "Matte Lip Collection",
    price: 22.00,
    rating: 4.4,
    reviewCount: 743,
    image: "https://m.media-amazon.com/images/I/61YVyDv6rbL._AC_UF1000,1000_QL80_.jpg",
    category: "Beauty",
    badge: "Limited",
    description: "12-shade curated set of long-lasting matte liquid lipsticks.",
  },
  {
    id: 12,
    name: "Bamboo Desk Organizer",
    price: 29.99,
    rating: 4.6,
    reviewCount: 412,
    image: "https://m.media-amazon.com/images/I/81qEthrSl2L._AC_UF894,1000_QL80_.jpg",
    category: "Home",
    description: "Eco-friendly bamboo with 6 compartments to keep your desk tidy.",
  },
];

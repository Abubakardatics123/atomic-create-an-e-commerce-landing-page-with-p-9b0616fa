"use client";

import { useState } from "react";
import { ShoppingCart, Star, Check } from "lucide-react";
import { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

interface ProductCardProps {
  product: Product;
}

function getBadgeClass(badge: string): string {
  if (badge === "Sale") return "bg-red-500 text-white";
  if (badge === "New") return "bg-green-500 text-white";
  if (badge === "Hot") return "bg-orange-500 text-white";
  if (badge === "Limited") return "bg-purple-500 text-white";
  return "bg-gray-500 text-white";
}

function StarRating({ rating, count }: { rating: number; count: number }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5">
        <Star className={rating >= 1 ? "w-3.5 h-3.5 text-orange-400 fill-orange-400" : "w-3.5 h-3.5 text-gray-200 fill-gray-200"} />
        <Star className={rating >= 2 ? "w-3.5 h-3.5 text-orange-400 fill-orange-400" : "w-3.5 h-3.5 text-gray-200 fill-gray-200"} />
        <Star className={rating >= 3 ? "w-3.5 h-3.5 text-orange-400 fill-orange-400" : "w-3.5 h-3.5 text-gray-200 fill-gray-200"} />
        <Star className={rating >= 4 ? "w-3.5 h-3.5 text-orange-400 fill-orange-400" : "w-3.5 h-3.5 text-gray-200 fill-gray-200"} />
        <Star className={rating >= 4.5 ? "w-3.5 h-3.5 text-orange-400 fill-orange-400" : "w-3.5 h-3.5 text-gray-200 fill-gray-200"} />
      </div>
      <span className="text-xs text-gray-500">({count.toLocaleString()})</span>
    </div>
  );
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd() {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  return (
    <div className="group relative bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col">
      <div className="relative overflow-hidden bg-gray-50 aspect-square">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.badge && (
          <span className={"absolute top-3 left-3 text-xs font-bold px-2.5 py-1 rounded-full " + getBadgeClass(product.badge)}>
            {product.badge === "Sale" && discount ? "-" + discount + "%" : product.badge}
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-orange-500 font-semibold uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <h3 className="text-sm font-semibold text-gray-900 leading-snug mb-2 line-clamp-2 flex-1">
          {product.name}
        </h3>

        <StarRating rating={product.rating} count={product.reviewCount} />

        <div className="flex items-baseline gap-2 mt-3 mb-4">
          <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>

        {added ? (
          <button className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold bg-green-500 text-white transition-all duration-200">
            <Check className="w-4 h-4" />
            Added!
          </button>
        ) : (
          <button
            onClick={handleAdd}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-semibold bg-gray-900 hover:bg-orange-500 text-white transition-all duration-200"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        )}
      </div>
    </div>
  );
}

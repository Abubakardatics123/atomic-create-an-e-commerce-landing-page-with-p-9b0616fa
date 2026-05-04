"use client";

import { Category, CATEGORIES } from "@/lib/products";

interface CategoryFilterProps {
  active: Category;
  onChange: (cat: Category) => void;
}

export default function CategoryFilter({ active, onChange }: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {CATEGORIES.map((cat) => {
        const isActive = active === cat;
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className={
              isActive
                ? "flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium bg-orange-500 text-white shadow-md transition-all duration-200"
                : "flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-all duration-200"
            }
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}

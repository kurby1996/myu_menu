"use client";

import { CATEGORIES, CATEGORY_COLORS, Category } from "@/lib/types";

interface CategoryFilterProps {
  selected: string;
  onSelect: (category: string) => void;
}

export default function CategoryFilter({
  selected,
  onSelect,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect("")}
        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
          selected === ""
            ? "bg-primary text-white border-primary shadow-md"
            : "bg-white text-foreground border-border hover:border-primary/50"
        }`}
      >
        全部
      </button>
      {CATEGORIES.map((cat) => {
        const color = CATEGORY_COLORS[cat as Category];
        return (
          <button
            key={cat}
            onClick={() => onSelect(cat === selected ? "" : cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all border ${
              selected === cat
                ? "bg-primary text-white border-primary shadow-md"
                : `${color} border-transparent hover:shadow-sm`
            }`}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}

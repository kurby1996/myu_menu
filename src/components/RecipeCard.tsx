"use client";

import { Recipe, CATEGORY_COLORS, Category } from "@/lib/types";

const FOOD_EMOJIS: Record<string, string> = {
  家常菜: "🏠",
  川菜: "🌶️",
  粤菜: "🦐",
  汤品: "🍲",
  主食: "🍚",
  凉菜: "🥗",
  甜品: "🍰",
  其他: "🍽️",
};

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  const catColor =
    CATEGORY_COLORS[recipe.category as Category] ?? CATEGORY_COLORS["其他"];
  const emoji = FOOD_EMOJIS[recipe.category] ?? "🍽️";

  return (
    <a href={`#/recipe/${recipe.id}`} className="block group">
      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden transition-all duration-300 group-hover:shadow-lg group-hover:-translate-y-1 h-full">
        <div className="relative h-48 bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center overflow-hidden">
          {recipe.imageUrl ? (
            <img
              src={recipe.imageUrl}
              alt={recipe.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-7xl opacity-80 group-hover:scale-110 transition-transform duration-300">
              {emoji}
            </span>
          )}
          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2.5 py-1 text-xs font-medium text-foreground shadow-sm">
            {"★".repeat(recipe.difficulty)}
            {"☆".repeat(5 - recipe.difficulty)}
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span
              className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${catColor}`}
            >
              {recipe.category}
            </span>
          </div>
          <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
            {recipe.name}
          </h3>
          <p className="text-sm text-muted mt-1 line-clamp-2">
            {recipe.description}
          </p>
          <div className="mt-3 flex items-center gap-1 text-xs text-muted">
            <span>🧄</span>
            <span>{recipe.ingredients.length} 种食材</span>
            <span className="mx-1">·</span>
            <span>📝</span>
            <span>{recipe.steps.length} 步</span>
          </div>
        </div>
      </div>
    </a>
  );
}

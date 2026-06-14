"use client";

import { Recipe, CATEGORY_COLORS, Category } from "@/lib/types";
import { deleteRecipe } from "@/lib/storage";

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

export default function RecipeDetail({ recipe }: { recipe: Recipe }) {
  const emoji = FOOD_EMOJIS[recipe.category] ?? "🍽️";
  const catColor =
    CATEGORY_COLORS[recipe.category as Category] ?? CATEGORY_COLORS["其他"];

  const handleDelete = () => {
    if (confirm(`确定要删除「${recipe.name}」吗？`)) {
      deleteRecipe(recipe.id);
      window.location.hash = "#/";
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <a
        href="#/"
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-primary transition-colors mb-6"
      >
        ← 返回首页
      </a>

      {/* Hero Image */}
      <div className="relative h-64 sm:h-80 bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl flex items-center justify-center overflow-hidden mb-8 border border-border">
        {recipe.imageUrl ? (
          <img
            src={recipe.imageUrl}
            alt={recipe.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-9xl opacity-80">{emoji}</span>
        )}
      </div>

      {/* Title Section */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-3">
          <span
            className={`text-sm font-medium px-3 py-1 rounded-full ${catColor}`}
          >
            {recipe.category}
          </span>
          <span className="text-sm text-muted">
            {"★".repeat(recipe.difficulty)}
            {"☆".repeat(5 - recipe.difficulty)}
          </span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
          {recipe.name}
        </h1>
        <p className="text-muted text-lg leading-relaxed">
          {recipe.description}
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mb-10">
        <a
          href={`#/edit/${recipe.id}`}
          className="px-5 py-2.5 bg-accent text-white rounded-full text-sm font-medium hover:bg-accent/90 transition-colors shadow-sm"
        >
          ✏️ 编辑菜谱
        </a>
        <button
          onClick={handleDelete}
          className="px-5 py-2.5 bg-red-50 text-red-600 rounded-full text-sm font-medium hover:bg-red-100 transition-colors border border-red-200"
        >
          🗑️ 删除菜谱
        </button>
      </div>

      {/* Ingredients */}
      <div className="bg-white rounded-2xl border border-border p-6 mb-8 shadow-sm">
        <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
          🧄 用料清单
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
          {recipe.ingredients.map((ing, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2.5 border-b border-border/50 last:border-0"
            >
              <span className="text-foreground">{ing.name}</span>
              <span className="text-muted font-medium">{ing.amount}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
        <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
          📝 做法步骤
        </h2>
        <div className="space-y-5">
          {recipe.steps.map((step, i) => (
            <div key={i} className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">
                {i + 1}
              </div>
              <p className="text-foreground leading-relaxed pt-1">{step}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

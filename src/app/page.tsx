"use client";

import { useState, useEffect, useMemo } from "react";
import { Recipe } from "@/lib/types";
import { getAllRecipes, initRecipes } from "@/lib/storage";
import { PRESET_RECIPES } from "@/lib/preset-data";
import RecipeCard from "@/components/RecipeCard";
import RecipeDetail from "@/components/RecipeDetail";
import RecipeForm from "@/components/RecipeForm";
import SearchBar from "@/components/SearchBar";
import CategoryFilter from "@/components/CategoryFilter";

function useHashRoute() {
  const [hash, setHash] = useState("#/");

  useEffect(() => {
    const update = () => setHash(window.location.hash || "#/");
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return hash;
}

function HomeView({ recipes }: { recipes: Recipe[] }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  const filtered = useMemo(() => {
    return recipes.filter((r) => {
      const matchSearch =
        !search ||
        r.name.toLowerCase().includes(search.toLowerCase()) ||
        r.description.toLowerCase().includes(search.toLowerCase());
      const matchCategory = !category || r.category === category;
      return matchSearch && matchCategory;
    });
  }, [recipes, search, category]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-foreground mb-3">
          🍳 味道笔记
        </h1>
        <p className="text-muted text-lg">记录每一道美味，分享每一份用心</p>
      </div>

      <div className="max-w-xl mx-auto mb-6">
        <SearchBar value={search} onChange={setSearch} />
      </div>
      <div className="flex justify-center mb-10">
        <CategoryFilter selected={category} onSelect={setCategory} />
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <span className="text-6xl mb-4 block">🍽️</span>
          <p className="text-muted text-lg">
            {search || category
              ? "没有找到匹配的菜谱"
              : "还没有菜谱，快去添加吧！"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}

      <div className="text-center mt-10 text-sm text-muted">
        共 {filtered.length} 道菜谱
      </div>
    </div>
  );
}

export default function App() {
  const hash = useHashRoute();
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    initRecipes(PRESET_RECIPES);
    setRecipes(getAllRecipes());
    setMounted(true);
  }, []);

  // Re-read recipes when hash changes (to reflect add/edit/delete)
  useEffect(() => {
    if (mounted) {
      setRecipes(getAllRecipes());
    }
  }, [hash, mounted]);

  if (!mounted) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-border rounded w-48 mx-auto" />
          <div className="h-12 bg-border rounded-full max-w-xl mx-auto" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-80 bg-border rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Route: #/add
  if (hash === "#/add") {
    return <RecipeForm />;
  }

  // Route: #/edit/{id}
  if (hash.startsWith("#/edit/")) {
    const editId = hash.replace("#/edit/", "");
    return <RecipeForm editId={editId} />;
  }

  // Route: #/recipe/{id}
  if (hash.startsWith("#/recipe/")) {
    const recipeId = hash.replace("#/recipe/", "");
    const recipe = recipes.find((r) => r.id === recipeId);
    if (recipe) {
      return <RecipeDetail recipe={recipe} />;
    }
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <span className="text-6xl mb-4 block">😿</span>
        <p className="text-muted text-lg mb-4">菜谱不存在</p>
        <a
          href="#/"
          className="inline-block px-6 py-2 bg-primary text-white rounded-full hover:bg-primary-dark transition-colors"
        >
          返回首页
        </a>
      </div>
    );
  }

  // Route: #/ or default
  return <HomeView recipes={recipes} />;
}

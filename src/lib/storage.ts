import { Recipe } from "./types";

const STORAGE_KEY = "recipes";
const VERSION_KEY = "recipes_preset_version";
const PRESET_VERSION = 3;

export function initRecipes(presetData: Recipe[]): void {
  if (typeof window === "undefined") return;
  const savedVersion = localStorage.getItem(VERSION_KEY);
  const hasData = localStorage.getItem(STORAGE_KEY) !== null;

  if (!hasData || savedVersion !== String(PRESET_VERSION)) {
    saveAllRecipes(presetData);
    localStorage.setItem(VERSION_KEY, String(PRESET_VERSION));
  }
}

export function getAllRecipes(): Recipe[] {
  if (typeof window === "undefined") return [];
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveAllRecipes(recipes: Recipe[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

export function addRecipe(recipe: Recipe): void {
  const recipes = getAllRecipes();
  recipes.unshift(recipe);
  saveAllRecipes(recipes);
}

export function updateRecipe(updated: Recipe): void {
  const recipes = getAllRecipes().map((r) =>
    r.id === updated.id ? updated : r
  );
  saveAllRecipes(recipes);
}

export function deleteRecipe(id: string): void {
  const recipes = getAllRecipes().filter((r) => r.id !== id);
  saveAllRecipes(recipes);
}

export function getRecipeById(id: string): Recipe | undefined {
  return getAllRecipes().find((r) => r.id === id);
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

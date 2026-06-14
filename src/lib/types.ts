export interface Ingredient {
  name: string;
  amount: string;
}

export interface Recipe {
  id: string;
  name: string;
  category: string;
  difficulty: number; // 1-5
  description: string;
  imageUrl: string;
  ingredients: Ingredient[];
  steps: string[];
  createdAt: number;
}

export type Category =
  | "家常菜"
  | "川菜"
  | "粤菜"
  | "汤品"
  | "主食"
  | "凉菜"
  | "甜品"
  | "其他";

export const CATEGORIES: Category[] = [
  "家常菜",
  "川菜",
  "粤菜",
  "汤品",
  "主食",
  "凉菜",
  "甜品",
  "其他",
];

export const CATEGORY_COLORS: Record<Category, string> = {
  家常菜: "bg-orange-100 text-orange-700",
  川菜: "bg-red-100 text-red-700",
  粤菜: "bg-yellow-100 text-yellow-700",
  汤品: "bg-blue-100 text-blue-700",
  主食: "bg-amber-100 text-amber-700",
  凉菜: "bg-teal-100 text-teal-700",
  甜品: "bg-pink-100 text-pink-700",
  其他: "bg-gray-100 text-gray-700",
};

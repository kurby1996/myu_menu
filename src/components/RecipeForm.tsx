"use client";

import { useState, useEffect } from "react";
import { Recipe, CATEGORIES, Ingredient } from "@/lib/types";
import {
  addRecipe,
  updateRecipe,
  getRecipeById,
  generateId,
} from "@/lib/storage";

interface RecipeFormProps {
  editId?: string;
}

export default function RecipeForm({ editId }: RecipeFormProps) {
  const isEdit = !!editId;
  const [name, setName] = useState("");
  const [category, setCategory] = useState("家常菜");
  const [difficulty, setDifficulty] = useState(3);
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [ingredients, setIngredients] = useState<Ingredient[]>([
    { name: "", amount: "" },
  ]);
  const [steps, setSteps] = useState<string[]>([""]);
  const [error, setError] = useState("");
  const [createdAt, setCreatedAt] = useState(Date.now());

  useEffect(() => {
    if (editId) {
      const found = getRecipeById(editId);
      if (found) {
        setName(found.name);
        setCategory(found.category);
        setDifficulty(found.difficulty);
        setDescription(found.description);
        setImageUrl(found.imageUrl);
        setIngredients(
          found.ingredients.length > 0
            ? found.ingredients
            : [{ name: "", amount: "" }]
        );
        setSteps(found.steps.length > 0 ? found.steps : [""]);
        setCreatedAt(found.createdAt);
      }
    }
  }, [editId]);

  const addIngredient = () =>
    setIngredients([...ingredients, { name: "", amount: "" }]);
  const removeIngredient = (i: number) =>
    setIngredients(ingredients.filter((_, idx) => idx !== i));
  const updateIngredient = (
    i: number,
    field: "name" | "amount",
    value: string
  ) => {
    const copy = [...ingredients];
    copy[i] = { ...copy[i], [field]: value };
    setIngredients(copy);
  };

  const addStep = () => setSteps([...steps, ""]);
  const removeStep = (i: number) =>
    setSteps(steps.filter((_, idx) => idx !== i));
  const updateStep = (i: number, value: string) => {
    const copy = [...steps];
    copy[i] = value;
    setSteps(copy);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) return setError("请输入菜名");
    if (!description.trim()) return setError("请输入简介");
    const validIngredients = ingredients.filter(
      (i) => i.name.trim() && i.amount.trim()
    );
    if (validIngredients.length === 0) return setError("请至少添加一种食材");
    const validSteps = steps.filter((s) => s.trim());
    if (validSteps.length === 0) return setError("请至少添加一个步骤");

    const recipe: Recipe = {
      id: editId || generateId(),
      name: name.trim(),
      category,
      difficulty,
      description: description.trim(),
      imageUrl: imageUrl.trim(),
      ingredients: validIngredients,
      steps: validSteps,
      createdAt,
    };

    if (isEdit) {
      updateRecipe(recipe);
      window.location.hash = `#/recipe/${recipe.id}`;
    } else {
      addRecipe(recipe);
      window.location.hash = "#/";
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <a
        href={isEdit ? `#/recipe/${editId}` : "#/"}
        className="inline-flex items-center gap-1 text-sm text-muted hover:text-primary transition-colors mb-6"
      >
        ← {isEdit ? "返回菜谱" : "返回首页"}
      </a>

      <h1 className="text-3xl font-bold text-foreground mb-8">
        {isEdit ? "✏️ 编辑菜谱" : "📝 添加新菜谱"}
      </h1>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-5">
          <h2 className="text-lg font-bold text-foreground">基本信息</h2>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              菜名 *
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="例如：红烧肉"
              className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                分类
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                难度
              </label>
              <div className="flex items-center gap-1 py-2">
                {[1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setDifficulty(s)}
                    className={`text-2xl transition-transform hover:scale-125 cursor-pointer ${
                      s <= difficulty ? "" : "opacity-30"
                    }`}
                  >
                    ★
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              简介 *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="简单介绍一下这道菜..."
              rows={3}
              className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              图片URL（可选）
            </label>
            <input
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://example.com/food.jpg"
              className="w-full px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
            />
          </div>
        </div>

        {/* Ingredients */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
          <h2 className="text-lg font-bold text-foreground mb-4">
            🧄 用料清单
          </h2>
          <div className="space-y-3">
            {ingredients.map((ing, i) => (
              <div key={i} className="flex gap-3 items-center">
                <input
                  value={ing.name}
                  onChange={(e) => updateIngredient(i, "name", e.target.value)}
                  placeholder="食材名称"
                  className="flex-1 px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
                <input
                  value={ing.amount}
                  onChange={(e) =>
                    updateIngredient(i, "amount", e.target.value)
                  }
                  placeholder="用量"
                  className="w-32 px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                />
                {ingredients.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeIngredient(i)}
                    className="text-red-400 hover:text-red-600 text-lg transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addIngredient}
            className="mt-4 text-sm text-primary hover:text-primary-dark font-medium transition-colors cursor-pointer"
          >
            + 添加食材
          </button>
        </div>

        {/* Steps */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
          <h2 className="text-lg font-bold text-foreground mb-4">
            📝 做法步骤
          </h2>
          <div className="space-y-3">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-3 items-start">
                <span className="flex-shrink-0 w-7 h-7 bg-primary text-white rounded-full flex items-center justify-center text-xs font-bold mt-2">
                  {i + 1}
                </span>
                <textarea
                  value={step}
                  onChange={(e) => updateStep(i, e.target.value)}
                  placeholder={`第 ${i + 1} 步...`}
                  rows={2}
                  className="flex-1 px-4 py-2.5 rounded-xl border border-border focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
                />
                {steps.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeStep(i)}
                    className="text-red-400 hover:text-red-600 text-lg transition-colors mt-2 cursor-pointer"
                  >
                    ✕
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addStep}
            className="mt-4 text-sm text-primary hover:text-primary-dark font-medium transition-colors cursor-pointer"
          >
            + 添加步骤
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl border border-red-200 text-sm">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="w-full py-3.5 bg-primary text-white rounded-full text-lg font-bold hover:bg-primary-dark transition-colors shadow-lg hover:shadow-xl cursor-pointer"
        >
          {isEdit ? "保存修改" : "保存菜谱"}
        </button>
      </form>
    </div>
  );
}

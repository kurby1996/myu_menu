"use client";

import { useState, useEffect } from "react";

export default function Header() {
  const [hash, setHash] = useState("/");

  useEffect(() => {
    const update = () => setHash(window.location.hash || "#/");
    update();
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  const isActive = (path: string) => {
    if (path === "/" && (hash === "#/" || hash === "")) return true;
    if (path !== "/" && hash.startsWith("#" + path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <a href="#/" className="flex items-center gap-2 group">
          <span className="text-3xl">🍳</span>
          <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
            味道笔记
          </span>
        </a>

        <nav className="flex items-center gap-2">
          <a
            href="#/"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              isActive("/")
                ? "bg-primary text-white shadow-md"
                : "text-foreground hover:bg-tag-bg"
            }`}
          >
            首页
          </a>
          <a
            href="#/add"
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              isActive("/add")
                ? "bg-primary text-white shadow-md"
                : "text-foreground hover:bg-tag-bg"
            }`}
          >
            + 添加菜谱
          </a>
        </nav>
      </div>
    </header>
  );
}

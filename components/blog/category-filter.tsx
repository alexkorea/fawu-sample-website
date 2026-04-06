"use client"

import { useState } from "react"

const categories = [
  { id: "all", name: "전체" },
  { id: "real-estate", name: "부동산 등기" },
  { id: "corporate", name: "법인 업무" },
  { id: "inheritance", name: "상속/증여" },
  { id: "civil", name: "민사 서류" },
  { id: "general", name: "일반 법률" },
]

export function CategoryFilter() {
  const [activeCategory, setActiveCategory] = useState("all")

  return (
    <div className="mb-12">
      <div className="flex items-center gap-2 mb-6">
        <span className="text-sm font-semibold text-foreground">카테고리</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === category.id
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>
    </div>
  )
}

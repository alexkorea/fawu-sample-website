import { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { BlogHero } from "@/components/blog/blog-hero"
import { FeaturedArticle } from "@/components/blog/featured-article"
import { ArticleGrid } from "@/components/blog/article-grid"
import { CategoryFilter } from "@/components/blog/category-filter"

export const metadata: Metadata = {
  title: "법률정보 | 정현 법무사 사무소",
  description: "부동산 등기, 법인 업무, 상속/증여 등 다양한 법률 정보를 제공합니다. 전문 법무사가 알기 쉽게 설명해 드립니다.",
}

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <BlogHero />
        <div className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <FeaturedArticle />
            <CategoryFilter />
            <ArticleGrid />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

import { ArrowRight, Clock, User } from "lucide-react"
import { Button } from "@/components/ui/button"

export function FeaturedArticle() {
  return (
    <div className="mb-16">
      <div className="flex items-center gap-2 mb-8">
        <span className="text-sm font-semibold text-accent uppercase tracking-wider">Featured Article</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <article className="group grid lg:grid-cols-2 gap-8 bg-card rounded-xl border border-border overflow-hidden hover:shadow-lg transition-shadow">
        {/* Image */}
        <div className="aspect-[16/10] lg:aspect-auto bg-muted relative overflow-hidden">
          <div className="absolute inset-0 bg-primary/10 flex items-center justify-center">
            <div className="text-center p-8">
              <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold mb-4">
                부동산 등기
              </span>
              <p className="font-serif text-2xl text-foreground">부동산 매매</p>
              <p className="text-muted-foreground">등기 절차 안내</p>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 lg:p-12 flex flex-col justify-center">
          <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" />
              정현 법무사
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              2024년 3월 15일
            </span>
          </div>

          <h2 className="font-serif text-2xl lg:text-3xl font-bold text-foreground group-hover:text-primary transition-colors">
            부동산 매매 시 알아야 할 등기 절차 총정리
          </h2>

          <p className="mt-4 text-muted-foreground leading-relaxed">
            부동산 매매 계약 후 소유권 이전 등기까지의 전체 과정을 단계별로 상세히 안내합니다.
            필요 서류, 비용, 주의사항까지 한 번에 확인하세요. 처음 부동산을 구매하시는 분들도
            쉽게 이해할 수 있도록 정리했습니다.
          </p>

          <div className="mt-6">
            <Button variant="outline" className="group/btn">
              자세히 보기
              <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </article>
    </div>
  )
}

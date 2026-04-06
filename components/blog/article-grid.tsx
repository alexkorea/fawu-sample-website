import { Clock, ArrowRight } from "lucide-react"

const articles = [
  {
    id: 1,
    category: "법인 업무",
    title: "법인 설립 절차와 필요 서류 안내",
    excerpt: "주식회사 설립을 위한 단계별 절차와 준비해야 할 서류를 상세히 안내합니다.",
    date: "2024년 3월 10일",
    readTime: "8분",
  },
  {
    id: 2,
    category: "상속/증여",
    title: "상속 등기 시 꼭 알아야 할 5가지",
    excerpt: "상속인 간 분쟁 없이 원활하게 상속 등기를 진행하기 위한 핵심 포인트를 정리했습니다.",
    date: "2024년 3월 5일",
    readTime: "6분",
  },
  {
    id: 3,
    category: "부동산 등기",
    title: "근저당권 설정과 말소 등기 가이드",
    excerpt: "대출 실행 시 근저당권 설정과 상환 후 말소 등기 절차를 알아봅니다.",
    date: "2024년 2월 28일",
    readTime: "7분",
  },
  {
    id: 4,
    category: "민사 서류",
    title: "내용증명 작성 방법과 효력",
    excerpt: "법적 효력 있는 내용증명 작성 방법과 발송 절차를 안내합니다.",
    date: "2024년 2월 20일",
    readTime: "5분",
  },
  {
    id: 5,
    category: "일반 법률",
    title: "전세사기 예방을 위한 체크리스트",
    excerpt: "전세 계약 전 반드시 확인해야 할 사항들을 체크리스트로 정리했습니다.",
    date: "2024년 2월 15일",
    readTime: "9분",
  },
  {
    id: 6,
    category: "법인 업무",
    title: "법인 대표이사 변경 등기 절차",
    excerpt: "대표이사 변경 시 필요한 이사회 결의, 등기 신청 절차를 안내합니다.",
    date: "2024년 2월 10일",
    readTime: "6분",
  },
  {
    id: 7,
    category: "상속/증여",
    title: "증여세 절감을 위한 합법적 방법",
    excerpt: "증여 시 세금 부담을 줄일 수 있는 합법적인 방법들을 알아봅니다.",
    date: "2024년 2월 5일",
    readTime: "10분",
  },
  {
    id: 8,
    category: "부동산 등기",
    title: "아파트 분양권 전매 등기 안내",
    excerpt: "분양권 전매 계약 체결 후 등기까지의 절차와 주의사항을 설명합니다.",
    date: "2024년 1월 30일",
    readTime: "7분",
  },
  {
    id: 9,
    category: "민사 서류",
    title: "임대차 계약서 작성 시 주의사항",
    excerpt: "임대인과 임차인 모두를 위한 안전한 계약서 작성 포인트를 정리했습니다.",
    date: "2024년 1월 25일",
    readTime: "8분",
  },
]

const categoryColors: Record<string, string> = {
  "부동산 등기": "bg-blue-100 text-blue-800",
  "법인 업무": "bg-emerald-100 text-emerald-800",
  "상속/증여": "bg-amber-100 text-amber-800",
  "민사 서류": "bg-rose-100 text-rose-800",
  "일반 법률": "bg-violet-100 text-violet-800",
}

export function ArticleGrid() {
  return (
    <div>
      <div className="flex items-center gap-2 mb-8">
        <span className="text-sm font-semibold text-accent uppercase tracking-wider">Latest Articles</span>
        <div className="h-px flex-1 bg-border" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {articles.map((article) => (
          <article
            key={article.id}
            className="group bg-card rounded-lg border border-border overflow-hidden hover:shadow-md transition-all hover:border-accent/50"
          >
            {/* Image Placeholder */}
            <div className="aspect-[16/10] bg-muted relative overflow-hidden">
              <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${categoryColors[article.category] || "bg-gray-100 text-gray-800"}`}>
                  {article.category}
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                <span>{article.date}</span>
                <span className="w-1 h-1 rounded-full bg-border" />
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {article.readTime} 읽기
                </span>
              </div>

              <h3 className="font-semibold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-3">
                {article.title}
              </h3>

              <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2 mb-4">
                {article.excerpt}
              </p>

              <button className="inline-flex items-center text-sm font-medium text-primary hover:text-primary/80 transition-colors group/btn">
                자세히 보기
                <ArrowRight className="ml-1 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Load More */}
      <div className="mt-12 text-center">
        <button className="inline-flex items-center px-6 py-3 rounded-lg border border-border text-foreground hover:bg-muted transition-colors">
          더 많은 글 보기
          <ArrowRight className="ml-2 h-4 w-4" />
        </button>
      </div>
    </div>
  )
}

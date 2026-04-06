const timelineEvents = [
  {
    year: "1994",
    title: "사무소 개업",
    description: "서울 서초구에서 정현 법무사 사무소 개업. 부동산 등기 업무 시작.",
  },
  {
    year: "2000",
    title: "법인 업무 확대",
    description: "법인 설립 및 변경 등기 업무 전문화. 기업 고객 서비스 강화.",
  },
  {
    year: "2005",
    title: "5,000건 처리 달성",
    description: "누적 업무 처리 5,000건 돌파. 고객 만족도 98% 달성.",
  },
  {
    year: "2010",
    title: "강남 사무소 이전",
    description: "확장된 규모로 강남구 테헤란로 이전. 접근성 향상.",
  },
  {
    year: "2015",
    title: "10,000건 처리 달성",
    description: "누적 업무 처리 10,000건 돌파. 상속/증여 업무 전문화.",
  },
  {
    year: "2020",
    title: "디지털 서비스 도입",
    description: "온라인 상담 및 진행 상황 실시간 안내 시스템 구축.",
  },
  {
    year: "2024",
    title: "15,000건 처리 달성",
    description: "누적 업무 처리 15,000건 돌파. 고객 만족도 99.8% 달성.",
  },
]

export function TimelineSection() {
  return (
    <section className="py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">History</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            연혁 및 성과
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            20년 이상의 역사와 함께 성장해 온 정현 법무사 사무소
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-border hidden lg:block" />

          <div className="space-y-8 lg:space-y-0">
            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className={`relative lg:flex lg:items-center lg:gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? "lg:pr-12 lg:text-right" : "lg:pl-12"}`}>
                  <div className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow">
                    <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold mb-3">
                      {event.year}
                    </span>
                    <h3 className="font-semibold text-lg text-foreground mb-2">{event.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{event.description}</p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background" />

                {/* Spacer */}
                <div className="hidden lg:block lg:w-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

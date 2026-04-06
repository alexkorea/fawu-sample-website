const expertiseAreas = [
  {
    category: "부동산 등기",
    percentage: 95,
    items: ["소유권 이전", "근저당권", "전세권", "지상권", "가등기"],
  },
  {
    category: "법인 업무",
    percentage: 90,
    items: ["법인 설립", "정관 변경", "임원 변경", "본점 이전", "증자/감자"],
  },
  {
    category: "상속/증여",
    percentage: 92,
    items: ["상속 등기", "유언장 작성", "증여 계약", "상속 포기", "한정승인"],
  },
  {
    category: "민사 서류",
    percentage: 88,
    items: ["계약서 작성", "내용증명", "합의서", "공정증서", "각서"],
  },
]

export function ExpertiseSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Area of Expertise</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            전문 업무 분야
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            각 분야별 전문성을 바탕으로 최적의 솔루션을 제공합니다
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {expertiseAreas.map((area, index) => (
            <div
              key={index}
              className="bg-card rounded-lg border border-border p-8 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-xl text-foreground">{area.category}</h3>
                <span className="text-2xl font-bold text-primary">{area.percentage}%</span>
              </div>

              {/* Progress Bar */}
              <div className="h-2 bg-muted rounded-full mb-6 overflow-hidden">
                <div
                  className="h-full bg-accent rounded-full transition-all duration-500"
                  style={{ width: `${area.percentage}%` }}
                />
              </div>

              {/* Items */}
              <div className="flex flex-wrap gap-2">
                {area.items.map((item, itemIndex) => (
                  <span
                    key={itemIndex}
                    className="inline-flex items-center px-3 py-1 rounded-md bg-muted text-sm text-muted-foreground"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { value: "15,000+", label: "총 처리 건수" },
            { value: "99.8%", label: "고객 만족도" },
            { value: "72%", label: "재의뢰율" },
            { value: "5,000+", label: "고객사" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-3xl lg:text-4xl font-bold text-primary">{stat.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

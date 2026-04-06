import { Shield, Clock, HandshakeIcon, Award, Lightbulb, HeartHandshake } from "lucide-react"

const reasons = [
  {
    icon: Shield,
    title: "검증된 전문성",
    description: "20년 이상의 경력과 15,000건 이상의 성공적인 업무 처리로 검증된 전문성을 자랑합니다.",
  },
  {
    icon: Clock,
    title: "신속한 처리",
    description: "체계적인 업무 시스템으로 일반 등기 업무는 3-5일 이내 신속하게 완료합니다.",
  },
  {
    icon: HandshakeIcon,
    title: "합리적인 비용",
    description: "투명한 비용 체계로 사전에 명확한 견적을 제시하며, 추가 비용이 발생하지 않습니다.",
  },
  {
    icon: Award,
    title: "높은 신뢰도",
    description: "99.8%의 고객 만족도와 높은 재의뢰율로 신뢰받는 법무사 사무소입니다.",
  },
  {
    icon: Lightbulb,
    title: "맞춤형 솔루션",
    description: "각 고객의 상황에 맞는 최적의 법률 솔루션을 제안하고 실행합니다.",
  },
  {
    icon: HeartHandshake,
    title: "친절한 상담",
    description: "어려운 법률 용어도 쉽게 설명드리며, 고객 눈높이에 맞춘 친절한 상담을 제공합니다.",
  },
]

export function WhyUsSection() {
  return (
    <section className="py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Why Choose Us</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-balance">
            정현 법무사를 선택하는 이유
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            고객의 만족과 신뢰를 최우선으로 생각합니다
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex gap-5"
            >
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center shrink-0">
                <reason.icon className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-semibold text-lg text-foreground mb-2">{reason.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mt-20 bg-card rounded-xl border border-border overflow-hidden">
          <div className="p-8 lg:p-12">
            <h3 className="font-serif text-2xl font-bold text-foreground text-center mb-8">
              왜 전문 법무사에게 의뢰해야 할까요?
            </h3>
            
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Without Professional */}
              <div className="bg-muted/50 rounded-lg p-6">
                <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-destructive/20 text-destructive flex items-center justify-center text-sm">✕</span>
                  직접 처리 시
                </h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-0.5">•</span>
                    복잡한 서류 준비로 인한 시간 소모
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-0.5">•</span>
                    법률 지식 부족으로 인한 실수 가능성
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-0.5">•</span>
                    보정 및 반려로 인한 지연과 추가 비용
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-destructive mt-0.5">•</span>
                    권리 보호에 미흡한 계약 체결 위험
                  </li>
                </ul>
              </div>

              {/* With Professional */}
              <div className="bg-primary/5 rounded-lg p-6 border border-accent/20">
                <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-accent/20 text-accent flex items-center justify-center text-sm">✓</span>
                  전문가 의뢰 시
                </h4>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">•</span>
                    서류 준비부터 접수까지 원스톱 처리
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">•</span>
                    풍부한 경험으로 실수 없는 정확한 업무
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">•</span>
                    신속한 처리로 시간과 비용 절감
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-accent mt-0.5">•</span>
                    전문적인 검토로 권리 완벽 보호
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

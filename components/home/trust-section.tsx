import { Award, Users, FileCheck, Clock } from "lucide-react"

const stats = [
  {
    icon: Clock,
    value: "20",
    suffix: "년+",
    label: "업력",
    description: "1994년 개업 이래 꾸준한 신뢰",
  },
  {
    icon: FileCheck,
    value: "15,000",
    suffix: "+",
    label: "처리 건수",
    description: "성공적으로 완료된 업무",
  },
  {
    icon: Users,
    value: "5,000",
    suffix: "+",
    label: "고객사",
    description: "지속적인 거래 관계 유지",
  },
  {
    icon: Award,
    value: "99.8",
    suffix: "%",
    label: "고객 만족도",
    description: "높은 재의뢰율",
  },
]

const certifications = [
  "대한법무사협회 정회원",
  "서울지방법무사회 소속",
  "대한상사중재원 조정위원",
  "중소기업법률지원단 자문위원",
]

export function TrustSection() {
  return (
    <section className="py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-sm font-semibold text-accent uppercase tracking-wider">Trust & Achievement</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-balance">
              신뢰와 실적으로 증명하는 전문성
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              정현 법무사 사무소는 오랜 경험과 전문 지식을 바탕으로 
              고객의 법률 문제를 성공적으로 해결해 왔습니다.
              수많은 기업과 개인 고객이 신뢰하는 파트너입니다.
            </p>

            {/* Certifications */}
            <div className="mt-8">
              <h3 className="text-sm font-semibold text-foreground mb-4">자격 및 소속</h3>
              <div className="flex flex-wrap gap-2">
                {certifications.map((cert, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-card border border-border text-sm text-muted-foreground"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-card rounded-lg border border-border p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-foreground">{stat.value}</span>
                  <span className="text-xl font-semibold text-accent">{stat.suffix}</span>
                </div>
                <p className="font-medium text-foreground mt-2">{stat.label}</p>
                <p className="text-sm text-muted-foreground mt-1">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial Banner */}
        <div className="mt-20 bg-primary rounded-xl p-8 lg:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <blockquote className="font-serif text-xl lg:text-2xl text-primary-foreground leading-relaxed italic">
              &ldquo;복잡한 상속 문제를 깔끔하게 해결해 주셨습니다. 전문적인 조언과 신속한 처리에 매우 만족합니다.&rdquo;
            </blockquote>
            <div className="mt-6">
              <p className="text-primary-foreground font-medium">김OO 고객님</p>
              <p className="text-primary-foreground/70 text-sm">상속 등기 의뢰</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

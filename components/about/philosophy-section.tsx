import { Target, Heart, Shield } from "lucide-react"

const values = [
  {
    icon: Shield,
    title: "신뢰",
    subtitle: "Trust",
    description: "고객과의 약속을 지키며, 투명하고 정직한 업무 처리로 신뢰를 쌓아갑니다.",
  },
  {
    icon: Target,
    title: "전문성",
    subtitle: "Expertise",
    description: "끊임없는 연구와 학습으로 최고 수준의 법률 서비스를 제공합니다.",
  },
  {
    icon: Heart,
    title: "고객 중심",
    subtitle: "Client-Centered",
    description: "고객의 입장에서 생각하고, 최선의 결과를 위해 노력합니다.",
  },
]

export function PhilosophySection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Philosophy */}
          <div>
            <p className="text-sm font-semibold text-accent uppercase tracking-wider">Our Philosophy</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              사무소 철학
            </h2>
            <div className="mt-8 space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                정현 법무사 사무소는 <span className="text-foreground font-medium">&ldquo;정확함과 신뢰&rdquo;</span>를 
                핵심 가치로 삼고 있습니다. 법률 서비스는 단순한 업무 처리가 아닌, 
                고객의 소중한 권리와 재산을 보호하는 일입니다.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                우리는 모든 업무에 있어 최고의 전문성과 정확성을 추구하며, 
                고객과의 신뢰 관계를 무엇보다 소중히 여깁니다.
                작은 서류 하나도 소홀히 하지 않는 꼼꼼함으로 고객의 권리를 지켜드립니다.
              </p>
            </div>

            {/* Quote */}
            <blockquote className="mt-10 pl-6 border-l-4 border-accent">
              <p className="font-serif text-xl text-foreground italic">
                &ldquo;한 건의 업무가 한 분의 인생을 바꿀 수 있다는 책임감으로 일합니다.&rdquo;
              </p>
              <footer className="mt-4 text-sm text-muted-foreground">
                — 정현 법무사 사무소 대표
              </footer>
            </blockquote>
          </div>

          {/* Core Values */}
          <div>
            <p className="text-sm font-semibold text-accent uppercase tracking-wider">Core Values</p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
              핵심 가치
            </h2>
            <div className="mt-8 space-y-6">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-card rounded-lg border border-border p-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-5">
                    <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <value.icon className="h-7 w-7 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-2">
                        <h3 className="font-semibold text-lg text-foreground">{value.title}</h3>
                        <span className="text-xs text-muted-foreground uppercase tracking-wider">{value.subtitle}</span>
                      </div>
                      <p className="mt-2 text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

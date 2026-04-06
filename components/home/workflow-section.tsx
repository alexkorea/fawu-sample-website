import { Phone, FileSearch, PenTool, CheckCircle2, ArrowRight } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Phone,
    title: "상담 신청",
    description: "전화, 이메일, 또는 온라인으로 간편하게 상담을 신청하세요. 무료 초기 상담을 제공합니다.",
  },
  {
    number: "02",
    icon: FileSearch,
    title: "사안 검토",
    description: "제출하신 서류와 상황을 면밀히 검토하여 최적의 해결 방안을 제시해 드립니다.",
  },
  {
    number: "03",
    icon: PenTool,
    title: "업무 진행",
    description: "합의된 방향으로 신속하고 정확하게 업무를 진행합니다. 진행 상황을 수시로 안내드립니다.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "완료 및 안내",
    description: "업무 완료 후 결과물과 함께 향후 필요한 사항에 대해 상세히 안내해 드립니다.",
  },
]

export function WorkflowSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">How We Work</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-balance">
            업무 진행 절차
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            체계적인 프로세스로 정확하고 신속하게 업무를 처리합니다
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Connector Line (Desktop) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-[80%] h-px bg-border">
                    <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 h-4 w-4 text-border" />
                  </div>
                )}

                <div className="relative bg-card rounded-lg border border-border p-8 hover:shadow-md transition-shadow h-full">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-8">
                    <span className="inline-block bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold">
                      {step.number}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mt-4 mb-6">
                    <step.icon className="h-7 w-7 text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="font-semibold text-lg text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-16 bg-muted rounded-xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-3 gap-8 text-center lg:text-left">
            <div>
              <h3 className="font-semibold text-foreground mb-2">신속한 처리</h3>
              <p className="text-sm text-muted-foreground">
                일반적인 등기 업무는 접수 후 3-5일 이내 완료됩니다.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">실시간 안내</h3>
              <p className="text-sm text-muted-foreground">
                업무 진행 상황을 문자와 이메일로 실시간 안내드립니다.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">사후 관리</h3>
              <p className="text-sm text-muted-foreground">
                업무 완료 후에도 궁금하신 사항은 언제든 문의해 주세요.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

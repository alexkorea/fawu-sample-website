import { Building2, Home, Users, FileText, Scale, Briefcase } from "lucide-react"

const services = [
  {
    icon: Home,
    title: "부동산 등기",
    description: "매매, 증여, 상속, 담보권 설정 등 부동산 관련 모든 등기 업무를 신속하고 정확하게 처리합니다.",
    features: ["소유권 이전 등기", "근저당권 설정/말소", "전세권 등기", "가등기"],
  },
  {
    icon: Building2,
    title: "법인 업무",
    description: "법인 설립부터 변경, 해산까지 기업의 모든 등기 업무를 전문적으로 지원합니다.",
    features: ["법인 설립", "임원 변경", "본점 이전", "자본금 변경"],
  },
  {
    icon: Users,
    title: "상속/증여",
    description: "복잡한 상속 절차와 증여 관련 법률 문제를 체계적으로 해결해 드립니다.",
    features: ["상속 등기", "유언장 작성", "증여 계약", "상속재산 분할"],
  },
  {
    icon: FileText,
    title: "민사 서류 작성",
    description: "각종 계약서, 합의서, 내용증명 등 법률 문서를 정확하게 작성해 드립니다.",
    features: ["계약서 작성", "내용증명", "합의서", "공정증서"],
  },
  {
    icon: Scale,
    title: "경매/공매",
    description: "부동산 경매 및 공매 절차에서 권리 분석과 입찰 대행 서비스를 제공합니다.",
    features: ["권리 분석", "입찰 대행", "명도 소송", "배당 이의"],
  },
  {
    icon: Briefcase,
    title: "기타 업무",
    description: "그 외 다양한 법무사 업무를 전문적으로 처리합니다.",
    features: ["성년후견", "귀화 신청", "채권 추심", "법률 자문"],
  },
]

export function ServicesSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Our Services</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight text-balance">
            전문 업무 분야
          </h2>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            20년 이상의 경험과 전문성을 바탕으로 다양한 법률 서비스를 제공합니다
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative bg-card rounded-lg border border-border p-8 hover:shadow-lg transition-all hover:border-accent/50"
            >
              {/* Icon */}
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <service.icon className="h-7 w-7 text-primary" />
              </div>

              {/* Content */}
              <h3 className="font-semibold text-xl text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed mb-6">{service.description}</p>

              {/* Features */}
              <ul className="space-y-2">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Hover Accent Line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-accent rounded-b-lg opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { GraduationCap, Award, BookOpen } from "lucide-react"

const credentials = [
  { icon: GraduationCap, label: "서울대학교 법학과 졸업" },
  { icon: Award, label: "제32회 법무사 시험 합격" },
  { icon: BookOpen, label: "대한법무사협회 정회원" },
]

const specializations = [
  "부동산 등기",
  "법인 설립/변경",
  "상속/증여",
  "민사 서류",
  "경매/공매",
  "성년후견",
]

export function RepresentativeSection() {
  return (
    <section className="py-24 bg-muted">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Representative</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            대표 법무사 소개
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Placeholder */}
          <div className="relative">
            <div className="aspect-[4/5] bg-card rounded-lg overflow-hidden border border-border">
              <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-32 h-32 bg-primary/10 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <span className="font-serif text-5xl font-bold text-primary">정</span>
                  </div>
                  <p className="text-2xl font-serif font-bold text-foreground">정현</p>
                  <p className="text-muted-foreground mt-1">대표 법무사</p>
                </div>
              </div>
            </div>

            {/* Decorative Badge */}
            <div className="absolute -bottom-4 -right-4 bg-accent text-accent-foreground px-6 py-3 rounded-lg shadow-lg">
              <p className="text-sm font-semibold">법무사 경력 20년+</p>
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-foreground mb-4">
              정현 <span className="text-muted-foreground font-normal text-lg">대표 법무사</span>
            </h3>

            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              1994년 법무사 사무소를 개업한 이래, 부동산 등기, 법인 업무, 상속/증여 등 
              다양한 분야에서 풍부한 경험을 쌓아왔습니다. 고객 한 분 한 분의 
              사안을 자신의 일처럼 생각하며, 최선의 결과를 위해 노력합니다.
            </p>

            {/* Credentials */}
            <div className="space-y-3 mb-8">
              {credentials.map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                    <item.icon className="h-4 w-4 text-primary" />
                  </div>
                  <span className="text-foreground">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Specializations */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">전문 분야</h4>
              <div className="flex flex-wrap gap-2">
                {specializations.map((spec, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-card border border-border text-sm text-muted-foreground"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            {/* Personal Message */}
            <div className="mt-8 p-6 bg-card rounded-lg border border-border">
              <p className="text-muted-foreground leading-relaxed italic">
                &ldquo;법률 업무는 고객의 권리와 재산을 다루는 중요한 일입니다. 
                저는 항상 고객의 입장에서 생각하고, 가장 좋은 방법을 찾기 위해 
                끊임없이 고민합니다. 작은 서류 하나도 소홀히 하지 않겠습니다.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

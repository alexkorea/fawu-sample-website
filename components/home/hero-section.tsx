import { Button } from "@/components/ui/button"
import { ArrowRight, Shield, Scale, FileText } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-20 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-muted">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,transparent_49%,var(--border)_50%,transparent_51%,transparent_100%)] bg-[length:80px_100%] opacity-30" />
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8 py-24 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground mb-8">
              <Shield className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium">20년 전통의 신뢰받는 법무사 사무소</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight tracking-tight text-balance">
              정확하고 신속한
              <span className="block text-primary">법률 서비스</span>
            </h1>

            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              등기, 법인 설립, 부동산, 상속 등 복잡한 법률 문제를 
              전문 법무사가 정확하고 신속하게 해결해 드립니다.
              고객의 권리 보호를 최우선으로 생각합니다.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 h-14 text-base">
                무료 상담 신청
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:bg-muted px-8 h-14 text-base">
                업무분야 보기
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="mt-12 pt-8 border-t border-border">
              <div className="grid grid-cols-3 gap-8">
                <div>
                  <p className="text-3xl font-bold text-primary">20+</p>
                  <p className="text-sm text-muted-foreground mt-1">년 경력</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">15,000+</p>
                  <p className="text-sm text-muted-foreground mt-1">처리 건수</p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary">99.8%</p>
                  <p className="text-sm text-muted-foreground mt-1">고객 만족도</p>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative hidden lg:block">
            <div className="relative">
              {/* Main Card */}
              <div className="bg-card rounded-lg shadow-2xl p-8 border border-border">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Scale className="h-8 w-8 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">전문 법률 서비스</h3>
                    <p className="text-sm text-muted-foreground">Professional Legal Services</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    { icon: FileText, title: "부동산 등기", desc: "매매, 상속, 증여 등기" },
                    { icon: Shield, title: "법인 업무", desc: "설립, 변경, 해산 등기" },
                    { icon: Scale, title: "민사 서류", desc: "계약서, 내용증명 작성" },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                      <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center shrink-0">
                        <item.icon className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{item.title}</p>
                        <p className="text-xs text-muted-foreground">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating Badge */}
              <div className="absolute -top-4 -right-4 bg-accent text-accent-foreground px-4 py-2 rounded-full shadow-lg">
                <span className="text-sm font-semibold">대한법무사협회 정회원</span>
              </div>

              {/* Background Decoration */}
              <div className="absolute -z-10 -bottom-8 -left-8 w-full h-full bg-primary/5 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

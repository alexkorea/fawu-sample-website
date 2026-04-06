import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, ArrowRight } from "lucide-react"

export function CtaSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl bg-primary p-8 lg:p-16">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,var(--primary-foreground)_25%,var(--primary-foreground)_50%,transparent_50%,transparent_75%,var(--primary-foreground)_75%)] bg-[length:20px_20px]" />
          </div>

          <div className="relative grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-primary-foreground tracking-tight text-balance">
                지금 바로 무료 상담을 신청하세요
              </h2>
              <p className="mt-4 text-lg text-primary-foreground/80 leading-relaxed max-w-xl">
                복잡한 법률 문제, 혼자 고민하지 마세요.
                전문 법무사가 친절하게 상담해 드립니다.
                첫 상담은 무료입니다.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 h-14 text-base">
                  무료 상담 신청하기
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 px-8 h-14 text-base">
                  <Phone className="mr-2 h-5 w-5" />
                  02-1234-5678
                </Button>
              </div>
            </div>

            {/* Contact Info Card */}
            <div className="bg-card rounded-xl p-8 shadow-xl">
              <h3 className="font-semibold text-xl text-foreground mb-6">연락처 안내</h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">전화 상담</p>
                    <a href="tel:02-1234-5678" className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
                      02-1234-5678
                    </a>
                    <p className="text-xs text-muted-foreground mt-1">평일 09:00 - 18:00</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">이메일 문의</p>
                    <a href="mailto:contact@junghyun-law.co.kr" className="text-lg font-semibold text-foreground hover:text-primary transition-colors">
                      contact@junghyun-law.co.kr
                    </a>
                    <p className="text-xs text-muted-foreground mt-1">24시간 접수 가능</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">사무소 위치</p>
                    <p className="text-lg font-semibold text-foreground">
                      서울 강남구 테헤란로 123
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">법조빌딩 8층</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground text-center">
                  방문 상담은 사전 예약이 필요합니다
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

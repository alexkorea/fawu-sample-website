import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Clock, ArrowRight } from "lucide-react"

export function OfficeSection() {
  return (
    <section className="py-24 bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Office Overview</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
            사무소 안내
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map Placeholder */}
          <div className="aspect-[4/3] bg-muted rounded-lg overflow-hidden border border-border relative">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center p-8">
                <MapPin className="h-16 w-16 text-primary mx-auto mb-4" />
                <p className="text-foreground font-semibold">서울특별시 강남구</p>
                <p className="text-muted-foreground">테헤란로 123, 법조빌딩 8층</p>
              </div>
            </div>
          </div>

          {/* Office Info */}
          <div>
            <h3 className="font-serif text-2xl font-bold text-foreground mb-8">
              정현 법무사 사무소
            </h3>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">주소</p>
                  <p className="text-muted-foreground">
                    서울특별시 강남구 테헤란로 123, 법조빌딩 8층
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    (강남역 2번 출구에서 도보 5분)
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">전화</p>
                  <a href="tel:02-1234-5678" className="text-muted-foreground hover:text-primary transition-colors">
                    02-1234-5678
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">이메일</p>
                  <a href="mailto:contact@junghyun-law.co.kr" className="text-muted-foreground hover:text-primary transition-colors">
                    contact@junghyun-law.co.kr
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">업무 시간</p>
                  <p className="text-muted-foreground">
                    평일 09:00 - 18:00
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    (토/일/공휴일 휴무, 사전 예약 시 상담 가능)
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-10 pt-8 border-t border-border">
              <p className="text-muted-foreground mb-4">
                방문 상담을 원하시면 사전에 예약해 주세요.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
                  상담 예약하기
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="outline">
                  <Phone className="mr-2 h-4 w-4" />
                  02-1234-5678
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

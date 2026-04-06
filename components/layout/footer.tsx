import Link from "next/link"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

const navigation = {
  services: [
    { name: "부동산 등기", href: "/" },
    { name: "법인 설립/변경", href: "/" },
    { name: "상속/증여", href: "/" },
    { name: "민사서류 작성", href: "/" },
  ],
  company: [
    { name: "사무소 소개", href: "/about" },
    { name: "법률정보", href: "/blog" },
    { name: "오시는 길", href: "/about" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-4">
          {/* Logo and contact */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-12 h-12 bg-accent rounded-sm flex items-center justify-center">
                <span className="text-accent-foreground font-serif font-bold text-xl">정</span>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold tracking-tight">정현 법무사 사무소</p>
                <p className="text-xs text-primary-foreground/70 tracking-wider">JUNGHYUN JUDICIAL SCRIVENER</p>
              </div>
            </Link>
            <p className="mt-6 text-sm text-primary-foreground/80 leading-relaxed max-w-md">
              20년 이상의 경력과 전문성을 바탕으로 고객님의 소중한 권리를 보호합니다. 
              신뢰할 수 있는 법률 서비스로 함께하겠습니다.
            </p>
            <div className="mt-8 space-y-3">
              <a href="tel:02-1234-5678" className="flex items-center gap-3 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Phone className="h-4 w-4 text-accent" />
                02-1234-5678
              </a>
              <a href="mailto:contact@junghyun-law.co.kr" className="flex items-center gap-3 text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                <Mail className="h-4 w-4 text-accent" />
                contact@junghyun-law.co.kr
              </a>
              <p className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <MapPin className="h-4 w-4 text-accent" />
                서울특별시 강남구 테헤란로 123, 법조빌딩 8층
              </p>
              <p className="flex items-center gap-3 text-sm text-primary-foreground/80">
                <Clock className="h-4 w-4 text-accent" />
                평일 09:00 - 18:00 (토/일/공휴일 휴무)
              </p>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-accent">업무분야</h3>
            <ul className="mt-6 space-y-3">
              {navigation.services.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider uppercase text-accent">사무소</h3>
            <ul className="mt-6 space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-primary-foreground/60">
              &copy; {new Date().getFullYear()} 정현 법무사 사무소. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/" className="text-xs text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                개인정보처리방침
              </Link>
              <Link href="/" className="text-xs text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                이용약관
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

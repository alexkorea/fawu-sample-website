export function BlogHero() {
  return (
    <section className="relative pt-20 bg-primary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16 lg:py-24">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">Legal Information</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-bold text-primary-foreground tracking-tight text-balance">
            법률정보
          </h1>
          <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed">
            부동산 등기, 법인 업무, 상속/증여 등 실생활에 필요한 법률 정보를
            전문 법무사가 알기 쉽게 설명해 드립니다.
          </p>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-background" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0, 0 100%)" }} />
    </section>
  )
}

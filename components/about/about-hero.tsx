export function AboutHero() {
  return (
    <section className="relative pt-20 bg-primary">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider">About Us</p>
          <h1 className="mt-3 font-serif text-4xl sm:text-5xl font-bold text-primary-foreground tracking-tight text-balance">
            신뢰와 전문성으로 <br className="hidden sm:block" />함께하는 법률 파트너
          </h1>
          <p className="mt-6 text-lg text-primary-foreground/80 leading-relaxed">
            정현 법무사 사무소는 1994년 개업 이래 고객의 권리 보호를 최우선으로 생각하며,
            정확하고 신속한 법률 서비스를 제공해 왔습니다. 
            오랜 경험과 전문 지식을 바탕으로 믿을 수 있는 파트너가 되겠습니다.
          </p>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-background" style={{ clipPath: "polygon(0 100%, 100% 100%, 100% 0, 0 100%)" }} />
    </section>
  )
}

import { Reveal } from './motion/Reveal.jsx'

const stats = [
  { v: '12+', l: 'лет на рынке' },
  { v: '380+', l: 'проектов' },
  { v: '1–3', l: 'дня монтажа' },
  { v: '15 лет', l: 'гарантия' },
]

export function TrustStrip() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Доверие — не декорация</h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Мы работаем как сервис премиум-класса: фиксируем смету, показываем полотна до монтажа и держим
            коммуникацию на уровне «можно не переживать».
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="grid grid-cols-2 gap-4 sm:gap-5">
            {stats.map((s) => (
              <div
                key={s.l}
                className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-lg sm:p-6"
              >
                <div className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{s.v}</div>
                <div className="mt-2 text-sm font-medium text-muted">{s.l}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

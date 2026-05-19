import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from './motion/Reveal.jsx'

function pad(n) {
  return String(n).padStart(2, '0')
}

export function PromoUrgency({ onCta }) {
  const end = useMemo(() => {
    const d = new Date()
    d.setHours(23, 59, 59, 999)
    return d.getTime()
  }, [])

  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const left = Math.max(0, end - now)
  const h = Math.floor(left / 3600000)
  const m = Math.floor((left % 3600000) / 60000)
  const s = Math.floor((left % 60000) / 1000)

  const chips = ['Скидка на 2+ помещения']

  return (
    <section id="promo" className="scroll-mt-28 py-16 sm:scroll-mt-32 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-amber-200/60 bg-gradient-to-br from-amber-50 via-white to-orange-50 p-8 shadow-soft sm:p-10">
            <div className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-orange-200/35 blur-3xl" />
            <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-amber-200/35 blur-3xl" />

            <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/70 px-3 py-1 text-xs font-semibold text-ink/80 backdrop-blur">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-orange-400 opacity-60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-orange-500" />
                  </span>
                  Ограниченное предложение
                </div>
                <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  Специальные условия на монтаж
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  Скидки и подарки при заказе до конца дня. Оставьте заявку — зафиксируем условия.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {chips.map((c) => (
                    <span
                      key={c}
                      className="rounded-2xl border border-white/70 bg-white/70 px-3 py-2 text-xs font-semibold text-ink/80 shadow-sm backdrop-blur"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/70 bg-white/70 p-6 shadow-soft backdrop-blur-md sm:p-8">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted">таймер до конца дня</div>
                <div className="mt-4 grid grid-cols-3 gap-3">
                  {[
                    { v: h, lab: 'час', cap: 23 },
                    { v: m, lab: 'мин', cap: 59 },
                    { v: s, lab: 'сек', cap: 59 },
                  ].map((x) => (
                    <div key={x.lab} className="rounded-3xl bg-ink p-4 text-center text-white shadow-lg">
                      <div className="text-3xl font-black tabular-nums">{pad(Math.min(x.v, x.cap))}</div>
                      <div className="mt-1 text-[10px] font-semibold uppercase tracking-wide text-white/70">{x.lab}</div>
                    </div>
                  ))}
                </div>

                <motion.button
                  type="button"
                  onClick={() => onCta?.('promo')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-6 w-full rounded-2xl bg-accent py-3.5 text-sm font-semibold text-white shadow-glow"
                >
                  Забронировать условия
                </motion.button>
                <p className="mt-3 text-center text-xs text-muted">Нажимая кнопку, вы переходите к форме заявки</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { MEDIA } from '../data/media.js'
import { Reveal } from './motion/Reveal.jsx'

const categories = [
  { title: 'Квартиры', count: '220+', tone: 'from-sky-500/15 to-indigo-500/10' },
  { title: 'Новостройки', count: '95+', tone: 'from-emerald-500/15 to-teal-500/10' },
  { title: 'Коммерция', count: '35+', tone: 'from-amber-500/15 to-orange-500/10' },
  { title: 'Ремонт «под ключ»', count: '60+', tone: 'from-fuchsia-500/15 to-violet-500/10' },
]

export function PortfolioAndCategories() {
  const [active, setActive] = useState(null)
  const items = MEDIA.portfolio

  useEffect(() => {
    if (active === null) return
    const onKey = (e) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <>
      <section id="portfolio" className="scroll-mt-28 bg-white/40 py-16 sm:scroll-mt-32 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Выполненные работы</h2>
            <p className="mt-3 max-w-xl text-muted">Реальные объекты: квартиры, новостройки и коммерческие помещения.</p>
          </Reveal>

          <Reveal className="mt-10" delay={0.06}>
            <div className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:auto-rows-[200px] sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-[180px]">
              {items.map((p, i) => (
                <motion.button
                  type="button"
                  key={p.src}
                  onClick={() => setActive(i)}
                  aria-label="Открыть фото"
                  className={`group relative overflow-hidden rounded-3xl border border-white/70 bg-slate-100 shadow-soft ${p.className}`}
                  whileHover={{ y: -4, scale: 1.01 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                >
                  <img src={p.src} alt="" className="h-full w-full object-cover" loading="lazy" decoding="async" />
                  <div className="pointer-events-none absolute inset-0 bg-ink/0 transition duration-300 group-hover:bg-ink/25" />
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-center p-4 opacity-0 transition duration-300 group-hover:opacity-100">
                    <span className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-ink shadow-lg">
                      Смотреть
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Reveal>
            <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Категории работ</h3>
            <p className="mt-3 max-w-2xl text-muted">Подберём решение под тип объекта и бюджет.</p>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, idx) => (
              <Reveal key={c.title} delay={idx * 0.05}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 22 }}
                  className={`relative overflow-hidden rounded-3xl border border-slate-200/80 bg-gradient-to-br ${c.tone} p-6 shadow-soft`}
                >
                  <div className="text-sm font-semibold text-muted">категория</div>
                  <div className="mt-2 text-xl font-extrabold text-ink">{c.title}</div>
                  <div className="mt-6 text-3xl font-black tracking-tight text-ink/90">{c.count}</div>
                  <div className="mt-1 text-xs font-medium text-muted">проектов</div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/70 p-4 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-[2rem] border border-white/20 bg-night2 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={items[active].src} alt="" className="max-h-[90vh] w-full object-contain" />
              <button
                type="button"
                className="absolute right-4 top-4 rounded-2xl bg-white/90 px-4 py-2 text-sm font-semibold text-ink shadow"
                onClick={() => setActive(null)}
              >
                Закрыть
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

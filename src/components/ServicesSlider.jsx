import { useRef } from 'react'
import { motion } from 'framer-motion'
import { MEDIA } from '../data/media.js'
import { Reveal } from './motion/Reveal.jsx'

function displayTitle(title) {
  return title.replace('подстветкой', 'подсветкой')
}

export function ServicesSlider() {
  const scroller = useRef(null)
  const services = MEDIA.services

  const scrollBy = (dir) => {
    const el = scroller.current
    if (!el) return
    const delta = Math.min(el.clientWidth * 0.85, 520) * dir
    el.scrollBy({ left: delta, behavior: 'smooth' })
  }

  return (
    <section id="services" className="scroll-mt-28 py-16 sm:scroll-mt-32 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">Виды потолков и услуг</h2>
            <p className="mt-3 max-w-xl text-muted">Реальные примеры с объектов — по названиям из каталога работ.</p>
          </div>
          <div className="flex items-center gap-3 self-end sm:self-auto">
            <motion.button
              type="button"
              aria-label="Назад"
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollBy(-1)}
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-ink shadow-sm transition hover:border-accent/40"
            >
              ←
            </motion.button>
            <motion.button
              type="button"
              aria-label="Вперёд"
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollBy(1)}
              className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-200 bg-white text-ink shadow-sm transition hover:border-accent/40"
            >
              →
            </motion.button>
          </div>
        </Reveal>

        <Reveal className="mt-10" delay={0.05}>
          <div
            ref={scroller}
            className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
            style={{ scrollPaddingInline: '1rem' }}
          >
            {services.map((s, i) => (
              <motion.article
                key={s.src}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: i * 0.04, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -8 }}
                className="snap-start"
                style={{ minWidth: 'min(78vw, 280px)' }}
              >
                <div className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white shadow-soft">
                  <div className="relative aspect-[3/4] bg-slate-100">
                    <img
                      src={encodeURI(s.src)}
                      alt={displayTitle(s.title)}
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-extrabold text-ink">{displayTitle(s.title)}</h3>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

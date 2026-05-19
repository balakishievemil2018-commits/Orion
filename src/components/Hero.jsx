import { motion } from 'framer-motion'
import { MEDIA } from '../data/media.js'

const bullets = [
  { t: 'Гарантия до 15 лет', d: 'официально в договоре' },
  { t: 'Замер 0 ₽', d: 'инженер с образцами' },
  { t: 'Срок от 1 дня', d: 'аккуратный монтаж' },
]

export function Hero({ onCta }) {
  return (
    <section id="top" className="relative scroll-mt-28 pt-28 sm:scroll-mt-32 sm:pt-32">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#DDEAF8] via-[#E8F1FF] to-[#D4E6FF] p-6 shadow-soft sm:rounded-[2.5rem] sm:p-10 lg:p-12">
          <motion.div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-grid-fade bg-[length:48px_48px] opacity-40"
          />
          <div className="pointer-events-none absolute -right-20 top-0 h-72 w-72 rounded-full bg-white/40 blur-3xl" />

          <div className="relative grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <motion.p
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/55 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-ink/70 backdrop-blur-md sm:text-[11px]"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.2)]" />
                Бесплатный замер и расчёт
              </motion.p>

              <motion.h1
                className="text-balance text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]"
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              >
                Натяжные потолки премиум-класса под ваш интерьер
              </motion.h1>

              <motion.p
                className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                Чистая геометрия, ровный свет и аккуратный монтаж. Фиксируем смету в договоре и сдаём объект в
                согласованные сроки.
              </motion.p>

              <motion.div
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              >
                <motion.button
                  type="button"
                  onClick={() => onCta?.('hero — замер')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3.5 text-sm font-semibold text-ink shadow-soft"
                >
                  Вызвать замерщика
                </motion.button>
                <motion.button
                  type="button"
                  onClick={() => onCta?.('hero — расчёт')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center justify-center rounded-2xl bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-glow"
                >
                  Получить расчёт
                </motion.button>
              </motion.div>

              <ul className="mt-10 grid gap-3 sm:grid-cols-3">
                {bullets.map((b) => (
                  <li
                    key={b.t}
                    className="rounded-2xl border border-white/70 bg-white/55 p-4 backdrop-blur-md"
                  >
                    <div className="text-sm font-semibold text-ink">{b.t}</div>
                    <div className="mt-1 text-xs text-muted">{b.d}</div>
                  </li>
                ))}
              </ul>
            </div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/70 bg-white/40 shadow-soft sm:aspect-[5/6] lg:aspect-auto lg:min-h-[420px]">
                <img
                  src={MEDIA.hero}
                  alt="Натяжной потолок Orion"
                  className="h-full w-full object-cover"
                  width={960}
                  height={1200}
                  fetchPriority="high"
                  decoding="async"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
                <motion.div
                  className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/60 bg-white/70 p-4 shadow-soft backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto sm:max-w-xs"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.4 }}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide text-muted">Недавний объект</div>
                  <div className="mt-1 text-sm font-bold text-ink">Парящий потолок + треки</div>
                  <div className="mt-1 text-xs text-muted">Монтаж за 2 дня</div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

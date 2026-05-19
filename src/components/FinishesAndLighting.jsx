import { motion } from 'framer-motion'
import { Reveal } from './motion/Reveal.jsx'

const finishes = ['Глянцевые', 'Матовые', 'Тканевые', 'Парящие', 'С подсветкой', 'Теневые']

const lighting = ['Трековое освещение', 'Точечные светильники', 'LED-подсветка', 'Умный свет', 'Подсветка ниш']

const icons = {
  Глянцевые: '✦',
  Матовые: '◻',
  Тканевые: '◇',
  Парящие: '⌒',
  'С подсветкой': '☀',
  Теневые: '▣',
}

export function FinishesAndLighting() {
  return (
    <section className="bg-white/50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-2">
          <Reveal>
            <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Фактуры и решения</h3>
            <p className="mt-3 text-muted">
              Подберём полотно под свет и стиль интерьера: от спокойного матового «как штукатурка» до глянца с
              «глубиной».
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {finishes.map((f, i) => (
                <motion.div
                  key={f}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: i * 0.04, duration: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                  className="flex items-center gap-3 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent-soft text-lg">
                    {icons[f] ?? '•'}
                  </div>
                  <div className="text-sm font-semibold text-ink">{f}</div>
                </motion.div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="rounded-[2rem] border border-slate-200/80 bg-gradient-to-br from-[#EAF2FF] to-white p-8 shadow-soft">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">освещение</div>
              <h4 className="mt-2 text-xl font-extrabold text-ink">Свет как часть потолка</h4>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                Если вы подключаете освещение: спроектируем сценарии, рассчитаем мощность и аккуратно совместим с
                натяжной системой.
              </p>
              <ul className="mt-8 space-y-3">
                {lighting.map((l, i) => (
                  <motion.li
                    key={l}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.08 + i * 0.05 }}
                    className="flex items-center justify-between rounded-2xl border border-white/70 bg-white/70 px-4 py-3 backdrop-blur"
                  >
                    <span className="text-sm font-semibold text-ink">{l}</span>
                    <span className="text-xs font-bold text-accent-deep">+</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { Reveal } from './motion/Reveal.jsx'

const methods = [
  { title: 'Наличные', icon: '₽', text: 'Оплата на объекте по этапам, как указано в договоре' },
  { title: 'Перевод', icon: '↗', text: 'Перевод на карту или по реквизитам после согласования сметы' },
]

export function Payment() {
  return (
    <section id="payment" className="scroll-mt-28 py-16 sm:scroll-mt-32 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Оплата</h3>
          <p className="mt-3 text-muted">Удобные способы расчёта — без скрытых комиссий.</p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {methods.map((m, i) => (
            <Reveal key={m.title} delay={i * 0.04}>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full rounded-3xl border border-slate-200/80 bg-white p-6 shadow-soft"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-night text-lg text-white">
                  {m.icon}
                </div>
                <div className="mt-4 text-base font-extrabold text-ink">{m.title}</div>
                <p className="mt-2 text-sm leading-relaxed text-muted">{m.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import { Reveal } from './motion/Reveal.jsx'
import { MEDIA } from '../data/media.js'

const steps = [
  { title: 'Заявка', text: 'Принимаем запрос, уточняем задачу и адрес.' },
  { title: 'Замер', text: 'Бесплатный выезд, образцы, фиксация коммуникаций.' },
  { title: 'Разметка', text: 'Точная геометрия, согласование световых зон.' },
  { title: 'Подготовка полотна', text: 'Производство/подгонка под размеры объекта.' },
  { title: 'Монтаж', text: 'Пылезащита, установка полотна, контроль швов.' },
  { title: 'Установка освещения', text: 'Треки, точки, LED-линии — по проекту.' },
  { title: 'Сдача проекта', text: 'Приёмка, гарантийный пакет, рекомендации по уходу.' },
]

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-28 bg-white/45 py-16 sm:scroll-mt-32 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Как мы работаем</h3>
          <p className="mt-3 text-muted">От заявки до сдачи объекта — семь понятных шагов.</p>
        </Reveal>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] border border-slate-200/80 bg-white shadow-soft">
              <div className="aspect-[4/5] sm:aspect-[16/11] lg:aspect-[4/5]">
                <img src={MEDIA.process} alt="Монтаж" className="h-full w-full object-cover" loading="lazy" decoding="async" />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-transparent" />

              <motion.div
                className="absolute left-6 top-6 sm:left-8 sm:top-8"
                initial={{ scale: 0.85, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex h-28 w-28 flex-col items-center justify-center rounded-full border border-white/60 bg-white/55 text-center shadow-soft backdrop-blur-md sm:h-32 sm:w-32">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-muted">бонус</div>
                  <div className="mt-1 px-3 text-sm font-extrabold leading-tight text-ink">Бесплатная консультация</div>
                </div>
              </motion.div>
            </div>
          </Reveal>

          <div className="rounded-[2rem] border border-slate-200/80 bg-white p-6 shadow-soft sm:p-8">
            <ol className="space-y-0">
              {steps.map((s, i) => (
                <motion.li
                  key={s.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: i * 0.05, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="flex gap-4 border-b border-slate-100 py-5 last:border-b-0 first:pt-0"
                >
                  <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-black text-white">
                    {i + 1}
                  </div>
                  <div>
                    <div className="text-base font-extrabold text-ink">{s.title}</div>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{s.text}</p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

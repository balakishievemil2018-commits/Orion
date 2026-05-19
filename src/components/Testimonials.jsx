import { motion } from 'framer-motion'
import { Reveal } from './motion/Reveal.jsx'

const reviews = [
  {
    q: 'Сделали парящий потолок и треки за два дня. Всё по договору, без задержек и лишней пыли.',
    name: 'Анна М.',
    role: 'квартира, 78 м²',
  },
  {
    q: 'Понравился расчёт и сроки. Замерщик приехал вечером, как договорились, сразу показали образцы.',
    name: 'Игорь С.',
    role: 'новостройка',
  },
  {
    q: 'Световые линии и матовое полотно — выглядит очень аккуратно. На объекте было чисто.',
    name: 'Екатерина Л.',
    role: 'дизайн-проект',
  },
]

export function Testimonials() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Отзывы клиентов</h3>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.06}>
              <motion.figure
                whileHover={{ y: -6 }}
                className="relative h-full overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white p-8 shadow-soft"
              >
                <div className="text-6xl font-black leading-none text-accent/25">“</div>
                <blockquote className="mt-2 text-sm leading-relaxed text-ink/90">{r.q}</blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-gradient-to-br from-accent/30 to-sky-200/50 ring-2 ring-white shadow" />
                  <div>
                    <div className="text-sm font-extrabold text-ink">{r.name}</div>
                    <div className="text-xs font-medium text-muted">{r.role}</div>
                  </div>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

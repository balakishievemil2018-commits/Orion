import { useEffect, useRef } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Reveal } from './motion/Reveal.jsx'

function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { stiffness: 90, damping: 18, mass: 0.6 })
  const rounded = useTransform(spring, (v) => Math.round(v))

  useEffect(() => {
    if (inView) mv.set(value)
  }, [inView, mv, value])

  return (
    <span ref={ref}>
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  )
}

const cards = [
  { title: 'Бесплатный замер', text: 'Инженер приедет в удобное окно, привезёт образцы и сделает фотофиксацию.' },
  { title: 'Работа по договору', text: 'Фиксируем объём, сроки и гарантию. Прозрачная смета без «сюрпризов».' },
  { title: 'Команда монтажа', text: 'Аккуратная пылезащита, культура на объекте, финальная уборка зоны работ.' },
]

export function Advantages() {
  return (
    <section className="bg-white/45 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Преимущества компании</h3>
          <p className="mt-3 text-muted">Прозрачные условия и понятные сроки на каждом этапе.</p>
        </Reveal>

        <div className="mt-10 grid gap-4 lg:grid-cols-4">
          <Reveal>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-soft lg:col-span-1">
              <div className="text-4xl font-black tracking-tight text-ink">
                <Counter value={12} suffix="+" />
              </div>
              <div className="mt-2 text-sm font-semibold text-muted">лет на рынке</div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-soft lg:col-span-1">
              <div className="text-4xl font-black tracking-tight text-ink">
                <Counter value={380} suffix="+" />
              </div>
              <div className="mt-2 text-sm font-semibold text-muted">выполненных проектов</div>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-soft lg:col-span-1">
              <div className="text-4xl font-black tracking-tight text-ink">1–3</div>
              <div className="mt-2 text-sm font-semibold text-muted">дня типовой монтаж</div>
            </div>
          </Reveal>
          <Reveal delay={0.14}>
            <div className="rounded-3xl border border-slate-200/80 bg-gradient-to-br from-accent-soft to-white p-7 shadow-soft lg:col-span-1">
              <div className="text-4xl font-black tracking-tight text-ink">
                <Counter value={15} />
              </div>
              <div className="mt-2 text-sm font-semibold text-muted">лет гарантии</div>
            </div>
          </Reveal>
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={0.05 * i}>
              <motion.div
                whileHover={{ y: -6 }}
                className="h-full rounded-3xl border border-slate-200/80 bg-white p-7 shadow-soft"
              >
                <div className="text-lg font-extrabold text-ink">{c.title}</div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{c.text}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

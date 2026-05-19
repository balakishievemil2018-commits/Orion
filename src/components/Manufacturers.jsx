import { motion } from 'framer-motion'
import { Reveal } from './motion/Reveal.jsx'

const brands = [
  { name: 'Pongs', country: 'Германия', note: 'Европейские полотна премиум-класса' },
  { name: 'BAUF', country: 'Германия', note: 'Инженерные профильные системы' },
  { name: 'MSD', country: 'Германия', note: 'Плёнки с контролем качества' },
  { name: 'Teqtum', country: 'Китай', note: 'Оптимальное соотношение цены и качества' },
  { name: 'LumFer', country: 'Китай', note: 'Световые профили и комплектующие' },
]

const countryStyle = {
  Германия: 'bg-sky-50 text-sky-800 ring-sky-200',
  Китай: 'bg-amber-50 text-amber-900 ring-amber-200',
}

export function Manufacturers() {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal className="max-w-2xl">
          <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Производители</h3>
          <p className="mt-3 text-muted">
            Работаем с европейскими брендами (Германия) и проверенными фабриками из Китая — подбираем полотно под
            бюджет и задачу объекта.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {brands.map((b, i) => (
            <Reveal key={b.name} delay={i * 0.04}>
              <motion.div
                whileHover={{ y: -6 }}
                className="flex h-full flex-col rounded-3xl border border-slate-200/80 bg-white p-6 text-center shadow-soft"
              >
                <span
                  className={`mx-auto inline-flex rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ring-1 ${countryStyle[b.country]}`}
                >
                  {b.country}
                </span>
                <div className="mt-4 text-lg font-black tracking-wide text-ink">{b.name}</div>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-muted">{b.note}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

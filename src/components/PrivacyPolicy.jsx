import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { SITE } from '../config/site.js'

export function PrivacyPolicy() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onHash = () => {
      if (window.location.hash === '#privacy') setOpen(true)
    }
    onHash()
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <div id="privacy" className="mt-10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-surface px-5 py-4 text-left transition hover:border-accent/30 hover:bg-white"
        aria-expanded={open}
      >
        <span className="text-sm font-extrabold text-ink">Политика конфиденциальности</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-lg text-muted shadow-sm transition ${open ? 'rotate-180' : ''}`}
          aria-hidden
        >
          ↓
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="mt-3 rounded-3xl border border-slate-200/80 bg-surface p-6 sm:p-8">
              <div className="space-y-4 text-xs leading-relaxed text-muted sm:text-sm">
                <p>
                  Настоящая Политика определяет порядок обработки и защиты персональных данных пользователей сайта{' '}
                  <strong className="text-ink">{SITE.brand}</strong> при оформлении заявки на расчёт, замер или
                  консультацию по услугам монтажа натяжных потолков.
                </p>

                <section>
                  <h3 className="font-bold text-ink">1. Оператор данных</h3>
                  <p className="mt-1">
                    Оператор: {SITE.brand}. Контакты:{' '}
                    <a className="font-semibold text-accent-deep hover:underline" href={SITE.phoneTel}>
                      {SITE.phoneDisplay}
                    </a>
                    ,{' '}
                    <a className="font-semibold text-accent-deep hover:underline" href={SITE.whatsapp}>
                      WhatsApp
                    </a>
                    .
                  </p>
                </section>

                <section>
                  <h3 className="font-bold text-ink">2. Какие данные обрабатываются</h3>
                  <ul className="mt-1 list-inside list-disc space-y-1">
                    <li>имя;</li>
                    <li>номер телефона;</li>
                    <li>комментарий к заявке;</li>
                    <li>технические данные (IP, cookies) при использовании аналитики.</li>
                  </ul>
                </section>

                <section>
                  <h3 className="font-bold text-ink">3. Цели обработки</h3>
                  <ul className="mt-1 list-inside list-disc space-y-1">
                    <li>обратная связь и обработка заявок;</li>
                    <li>расчёт стоимости и согласование замера;</li>
                    <li>исполнение договора;</li>
                    <li>улучшение работы сайта.</li>
                  </ul>
                </section>

                <section>
                  <h3 className="font-bold text-ink">4. Правовые основания</h3>
                  <p className="mt-1">
                    Обработка на основании согласия (152-ФЗ) и для заключения и исполнения договора.
                  </p>
                </section>

                <section>
                  <h3 className="font-bold text-ink">5. Передача и хранение</h3>
                  <p className="mt-1">
                    Заявки сохраняются в защищённой Google Таблице с доступом только у оператора. Передача третьим
                    лицам — только при наличии законных оснований или для исполнения договора.
                  </p>
                </section>

                <section>
                  <h3 className="font-bold text-ink">6. Права пользователя</h3>
                  <p className="mt-1">
                    Вы можете запросить уточнение, блокирование или удаление данных, отозвать согласие — по телефону
                    или в мессенджерах, указанных на сайте.
                  </p>
                </section>

                <section>
                  <h3 className="font-bold text-ink">7. Cookies</h3>
                  <p className="mt-1">Сайт может использовать cookies. Их можно отключить в настройках браузера.</p>
                </section>

                <p className="text-ink/70">Дата публикации: 17 мая 2026 г.</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

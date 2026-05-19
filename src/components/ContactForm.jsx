import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { Reveal } from './motion/Reveal.jsx'
import { SITE, SHEETS_WEBAPP_URL } from '../config/site.js'
import { formatPhoneInput, isValidRuPhone, phoneDigits } from '../utils/phone.js'
import { getSheetsEditorUrl, submitLead } from '../utils/submitLead.js'

const initial = { name: '', phone: '+7', comment: '' }

export function ContactForm({ source = 'форма', onSubmitted }) {
  const [form, setForm] = useState(initial)
  const [touched, setTouched] = useState(false)
  const [status, setStatus] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const errors = useMemo(() => {
    const e = {}
    if (form.name.trim().length < 2) e.name = 'Укажите имя'
    if (!isValidRuPhone(form.phone)) e.phone = 'Нужен номер РФ в формате +7'
    return e
  }, [form.name, form.phone])

  const ok = Object.keys(errors).length === 0

  async function submit(e) {
    e.preventDefault()
    setTouched(true)
    setErrorMsg('')
    if (!ok) return
    setStatus('loading')
    try {
      await submitLead({
        name: form.name,
        phone: phoneDigits(form.phone),
        comment: form.comment,
        source,
      })
      setStatus('done')
      onSubmitted?.({ ...form, phoneDigits: phoneDigits(form.phone) })
      setForm(initial)
      setTouched(false)
      window.setTimeout(() => setStatus('idle'), 2800)
    } catch (err) {
      setStatus('error')
      setErrorMsg(err.message || 'Ошибка отправки. Позвоните нам.')
    }
  }

  const contacts = [
    { label: SITE.phoneDisplay, href: SITE.phoneTel },
    { label: 'WhatsApp', href: SITE.whatsapp },
    { label: 'MAX', href: SITE.maxUrl },
  ]

  return (
    <section id="contact" className="scroll-mt-28 py-16 sm:scroll-mt-32 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <motion.div className="overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-night via-night2 to-night shadow-2xl">
            <div className="grid gap-10 p-8 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:items-center">
              <div>
                <h3 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  Получите бесплатный расчёт
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
                  Оставьте заявку — перезвоним в течение 15 минут в рабочее время, уточним объём и согласуем бесплатный
                  замер.
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {contacts.map(({ label, href }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel={href.startsWith('http') ? 'noreferrer' : undefined}
                      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-white/90 backdrop-blur transition hover:bg-white/10"
                    >
                      {label}
                    </a>
                  ))}
                </div>
              </div>

              <motion.form
                onSubmit={submit}
                className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8"
                initial={false}
                animate={status === 'done' ? { scale: [1, 1.01, 1] } : {}}
                transition={{ duration: 0.45 }}
              >
                <div className="grid gap-4">
                  <label className="grid gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/60">Имя</span>
                    <input
                      value={form.name}
                      onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                      className="rounded-2xl border border-white/10 bg-night px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-accent/60 focus:ring-2 focus:ring-accent/25"
                      placeholder="Как к вам обращаться"
                      autoComplete="name"
                    />
                    {touched && errors.name && <span className="text-xs font-semibold text-rose-300">{errors.name}</span>}
                  </label>

                  <label className="grid gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/60">Телефон</span>
                    <input
                      value={form.phone}
                      onChange={(e) => setForm((f) => ({ ...f, phone: formatPhoneInput(e.target.value) }))}
                      inputMode="tel"
                      className="rounded-2xl border border-white/10 bg-night px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-accent/60 focus:ring-2 focus:ring-accent/25"
                      placeholder="+7 (___) ___-__-__"
                      autoComplete="tel"
                    />
                    {touched && errors.phone && (
                      <span className="text-xs font-semibold text-rose-300">{errors.phone}</span>
                    )}
                  </label>

                  <label className="grid gap-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-white/60">Комментарий</span>
                    <textarea
                      value={form.comment}
                      onChange={(e) => setForm((f) => ({ ...f, comment: e.target.value }))}
                      rows={4}
                      className="resize-none rounded-2xl border border-white/10 bg-night px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-accent/60 focus:ring-2 focus:ring-accent/25"
                      placeholder="Адрес, площадь, пожелания по свету…"
                    />
                  </label>

                  {status === 'error' && (
                    <div className="rounded-2xl border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-xs leading-relaxed text-rose-200">
                      <p className="font-semibold">{errorMsg}</p>
                      {!SHEETS_WEBAPP_URL && (
                        <a
                          href={getSheetsEditorUrl()}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-2 inline-block font-semibold text-white underline"
                        >
                          Открыть таблицу и настроить Apps Script →
                        </a>
                      )}
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={status === 'loading'}
                    whileHover={{ scale: status === 'loading' ? 1 : 1.02 }}
                    whileTap={{ scale: status === 'loading' ? 1 : 0.98 }}
                    className="mt-2 inline-flex items-center justify-center rounded-2xl bg-white px-6 py-3.5 text-sm font-extrabold text-night shadow-lg transition disabled:opacity-60"
                  >
                    {status === 'loading' ? 'Отправляем…' : status === 'done' ? 'Заявка принята' : 'Отправить заявку'}
                  </motion.button>
                  <p className="text-xs leading-relaxed text-white/45">
                    Нажимая кнопку, вы соглашаетесь с{' '}
                    <a
                      href="#privacy"
                      className="underline hover:text-white/70"
                      onClick={() => {
                        window.location.hash = 'privacy'
                      }}
                    >
                      политикой конфиденциальности
                    </a>
                    .
                  </p>
                </div>
              </motion.form>
            </div>
          </motion.div>
        </Reveal>
      </div>
    </section>
  )
}

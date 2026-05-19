import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SITE } from '../config/site.js'
import { Logo } from './Logo.jsx'

const links = [
  { href: '#portfolio', label: 'Работы' },
  { href: '#services', label: 'Виды потолков' },
  { href: '#promo', label: 'Акции' },
  { href: '#process', label: 'Этапы' },
  { href: '#contact', label: 'Контакты' },
]

export function Header({ onCta }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <motion.div
        className="mx-auto mt-3 max-w-6xl rounded-3xl border border-white/60 px-4 sm:px-6"
        initial={false}
        animate={{
          backgroundColor: scrolled ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.45)',
          boxShadow: scrolled ? '0 18px 60px -24px rgba(15,23,42,0.18)' : '0 10px 40px -30px rgba(15,23,42,0.12)',
        }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        style={{ backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)' }}
      >
        <div className="flex items-center justify-between gap-4 px-4 py-3 sm:px-5">
          <a href="#top" className="flex items-center gap-3">
            <Logo size="md" />
            <div className="hidden leading-tight sm:block">
              <div className="text-sm font-semibold tracking-tight text-ink">{SITE.brand}</div>
              <div className="text-xs text-muted">{SITE.tagline}</div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-ink/80 md:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="relative transition-colors hover:text-accent-deep"
              >
                <span className="after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-accent after:transition-all after:duration-300 hover:after:w-full">
                  {l.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href={SITE.phoneTel}
              className="text-sm font-semibold text-ink/90 transition hover:text-accent-deep"
            >
              {SITE.phoneDisplay}
            </a>
            <motion.button
              type="button"
              onClick={() => onCta?.('header')}
              whileHover={{ scale: 1.03, boxShadow: '0 12px 40px -12px rgba(37,99,235,0.55)' }}
              whileTap={{ scale: 0.98 }}
              className="rounded-2xl bg-accent px-4 py-2 text-sm font-semibold text-white shadow-glow transition"
            >
              Расчёт бесплатно
            </motion.button>
          </div>

          <motion.button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/70 bg-white/60 text-ink shadow-sm backdrop-blur md:hidden"
            onClick={() => setOpen((v) => !v)}
            whileTap={{ scale: 0.95 }}
            aria-label="Меню"
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-full rounded-full bg-ink transition ${
                  open ? 'translate-y-1.5 rotate-45' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full rounded-full bg-ink transition ${
                  open ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-full rounded-full bg-ink transition ${
                  open ? '-translate-y-1.5 -rotate-45' : ''
                }`}
              />
            </span>
          </motion.button>
        </div>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          >
            <motion.div
              className="absolute right-4 top-24 w-[min(92vw,360px)] rounded-3xl border border-white/60 bg-white/95 p-5 shadow-soft"
              initial={{ opacity: 0, y: -12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col gap-2">
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    className="rounded-2xl px-3 py-3 text-base font-semibold text-ink hover:bg-accent-soft"
                    onClick={() => setOpen(false)}
                  >
                    {l.label}
                  </a>
                ))}
                <a
                  href={SITE.phoneTel}
                  className="rounded-2xl px-3 py-3 text-base font-semibold text-accent-deep"
                >
                  {SITE.phoneDisplay}
                </a>
                <motion.button
                  type="button"
                  className="mt-2 rounded-2xl bg-accent py-3 text-base font-semibold text-white shadow-glow"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setOpen(false)
                    onCta?.('header-mobile')
                  }}
                >
                  Получить расчёт
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

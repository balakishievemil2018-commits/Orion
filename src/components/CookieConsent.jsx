import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const STORAGE_KEY = 'orion-cookie-consent'

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) !== 'accepted') {
      setVisible(true)
    }
  }, [])

  function accept() {
    localStorage.setItem(STORAGE_KEY, 'accepted')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-x-0 bottom-0 z-[90] p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-4"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-[1.75rem] border border-slate-200/80 bg-white/95 p-5 shadow-soft backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <p className="text-sm leading-relaxed text-muted">
              Мы используем cookies для корректной работы сайта и аналитики. Продолжая пользоваться сайтом, вы
              соглашаетесь с{' '}
              <a href="#privacy" className="font-semibold text-accent-deep underline-offset-2 hover:underline">
                политикой конфиденциальности
              </a>
              .
            </p>
            <motion.button
              type="button"
              onClick={accept}
              whileTap={{ scale: 0.98 }}
              className="shrink-0 rounded-2xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-glow"
            >
              Принять
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

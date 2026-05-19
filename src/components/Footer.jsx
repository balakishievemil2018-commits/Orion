import { SITE } from '../config/site.js'
import { Logo } from './Logo.jsx'
import { PrivacyPolicy } from './PrivacyPolicy.jsx'

const links = [
  ['Работы', '#portfolio'],
  ['Услуги', '#services'],
  ['Акции', '#promo'],
  ['Этапы', '#process'],
  ['Оплата', '#payment'],
]

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <Logo size="lg" />
              <div>
                <div className="text-base font-extrabold text-ink">{SITE.brand}</div>
                <div className="text-sm text-muted">{SITE.tagline}</div>
              </div>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-muted">
              {SITE.region}. Монтаж натяжных потолков под ключ: замер бесплатно, договор и гарантия до 15 лет.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">Контакты</div>
              <ul className="mt-4 space-y-3 text-sm font-semibold text-ink/85">
                <li>
                  <a className="hover:text-accent-deep" href={SITE.phoneTel}>
                    {SITE.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a className="hover:text-accent-deep" href={SITE.whatsapp} target="_blank" rel="noreferrer">
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a className="hover:text-accent-deep" href={SITE.maxUrl} target="_blank" rel="noreferrer">
                    MAX
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-semibold uppercase tracking-wider text-muted">Навигация</div>
              <ul className="mt-4 space-y-2 text-sm font-semibold text-ink/75">
                {links.map(([t, h]) => (
                  <li key={t}>
                    <a className="hover:text-accent-deep" href={h}>
                      {t}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    className="hover:text-accent-deep"
                    href="#privacy"
                    onClick={() => {
                      window.location.hash = 'privacy'
                    }}
                  >
                    Политика конфиденциальности
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <PrivacyPolicy />

        <div className="mt-8 border-t border-slate-200/80 pt-8 text-xs text-muted">
          © {new Date().getFullYear()} {SITE.brand}. Все права защищены.
        </div>
      </div>
    </footer>
  )
}

/** Контакты и ссылки сайта Orion */
import { LEADS_SCRIPT_URL } from './leads-url.js'

export const SITE = {
  brand: 'Orion',
  tagline: 'натяжные потолки',
  phone: '+79094071217',
  phoneDisplay: '+7 (909) 407-12-17',
  phoneTel: 'tel:+79094071217',
  whatsapp: 'https://wa.me/79094071217',
  maxUrl: import.meta.env.VITE_MAX_URL || 'https://max.ru',
  region: 'Москва и область',
  sheetsId: '1QwZ802uhzK5TCTRAr6Tt6X-qECswAJ7nK7_Zdp47708',
  sheetsUrl:
    'https://docs.google.com/spreadsheets/d/1QwZ802uhzK5TCTRAr6Tt6X-qECswAJ7nK7_Zdp47708/edit',
  /** Укажите домен после публикации: VITE_SITE_URL=https://example.com */
  siteUrl: import.meta.env.VITE_SITE_URL || '',
}

/** URL веб-приложения Apps Script (…/exec) */
export const SHEETS_WEBAPP_URL =
  import.meta.env.VITE_SHEETS_WEBAPP_URL?.trim() || LEADS_SCRIPT_URL.trim()

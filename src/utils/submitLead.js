import { SHEETS_WEBAPP_URL, SITE } from '../config/site.js'

const SETUP_HINT =
  'Подключите таблицу: откройте её → Расширения → Apps Script → вставьте код из папки google-apps-script → Развернуть как веб-приложение → вставьте URL в src/config/leads-url.js'

/**
 * Отправка заявки в Google Таблицу (колонки: id | name | phone | comment)
 */
export async function submitLead({ name, phone, comment = '', source = 'форма' }) {
  const url = SHEETS_WEBAPP_URL
  if (!url) {
    throw new Error(SETUP_HINT)
  }

  const payload = {
    name: name.trim(),
    phone: phone.trim(),
    comment: comment.trim() ? `[${source}] ${comment.trim()}` : `[${source}]`,
  }

  const body = JSON.stringify(payload)

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body,
    })

    const text = await res.text()
    let data = {}
    try {
      data = JSON.parse(text)
    } catch {
      /* ответ после редиректа Google иногда не JSON */
    }

    if (data.ok === false) {
      throw new Error(data.error || 'Не удалось сохранить заявку')
    }

    if (res.ok || data.ok === true) {
      return data
    }
  } catch {
    /* POST с preflight иногда блокируется — пробуем без CORS */
  }

  await fetch(url, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body,
  })

  return { ok: true }
}

export function getSheetsSetupHint() {
  return SETUP_HINT
}

export function getSheetsEditorUrl() {
  return SITE.sheetsUrl
}

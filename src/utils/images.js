/** Сжатые URL для Unsplash — быстрее загрузка лендинга */
export function img(url, width = 720) {
  let out = url
  if (/w=\d+/.test(out)) out = out.replace(/w=\d+/, `w=${width}`)
  else out += `${out.includes('?') ? '&' : '?'}w=${width}`
  if (/q=\d+/.test(out)) out = out.replace(/q=\d+/, 'q=65')
  else out += '&q=65'
  return out
}

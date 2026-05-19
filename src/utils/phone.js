export function formatPhoneInput(raw) {
  const digits = raw.replace(/\D/g, '')
  let d = digits
  if (d.startsWith('8')) d = '7' + d.slice(1)
  if (!d.startsWith('7') && d.length > 0) d = '7' + d.replace(/^7+/, '')
  d = d.slice(0, 11)

  const rest = d.slice(1)
  let out = '+7'
  if (rest.length === 0) return out
  out += ' ('
  out += rest.slice(0, 3)
  if (rest.length >= 3) out += ') '
  out += rest.slice(3, 6)
  if (rest.length > 6) out += '-'
  out += rest.slice(6, 8)
  if (rest.length > 8) out += '-'
  out += rest.slice(8, 10)
  return out
}

export function phoneDigits(value) {
  return value.replace(/\D/g, '')
}

export function isValidRuPhone(value) {
  const d = phoneDigits(value)
  return d.length === 11 && d.startsWith('7')
}

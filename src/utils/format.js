export function peso(value) {
  const amount = Number(value)
  const digits = Number.isInteger(amount) ? 0 : 2
  return '₱' + amount.toLocaleString('en-PH', { minimumFractionDigits: digits, maximumFractionDigits: 2 })
}


export function titleCase(word) {
  return word ? word.charAt(0) + word.slice(1).toLowerCase() : ''
}


export function shortName(name) {
  const parts = (name || '').split(' ').filter(Boolean)
  return parts.length > 1 ? parts[0] + ' ' + parts[parts.length - 1][0] + '.' : name
}


export function firstName(name) {
  return (name || '').split(' ')[0]
}


export function shortDate(value) {
  return new Date(value).toLocaleDateString('en-PH', { month: 'short', day: 'numeric', year: 'numeric' })
}


export function monthDay(value) {
  return new Date(value).toLocaleDateString('en-PH', { month: 'short', day: 'numeric' })
}


export function clockTime(value) {
  return new Date(value).toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit' })
}


export function dateTime(value) {
  return monthDay(value) + ', ' + clockTime(value)
}


export function statusLabel(status) {
  return titleCase((status || '').replaceAll('_', ' ').toUpperCase())
}
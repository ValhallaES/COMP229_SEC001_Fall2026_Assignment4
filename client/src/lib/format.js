export const formatDate = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (isNaN(date)) return ''
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

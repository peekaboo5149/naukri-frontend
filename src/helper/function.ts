const getFormattedDateTime = (): string => {
  const now = new Date()

  const datePart = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: '2-digit',
    year: 'numeric',
  })

  const timePart = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })

  return `${datePart} at ${timePart}`
}

export { getFormattedDateTime }

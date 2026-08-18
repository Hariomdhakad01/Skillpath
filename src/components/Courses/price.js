export const getFallbackCountry = () => {
  const locale = navigator.language || ''
  return locale.toUpperCase().includes('US') ? 'US' : 'IN'
}

export const getPriceValue = (course, countryCode) => {
  if (countryCode === 'US') {
    return (course.priceUsdCents ?? 0) / 100
  }

  return (course.pricePaise ?? 0) / 100
}

export const formatPrice = (course, countryCode) => {
  const amount = getPriceValue(course, countryCode)

  if (countryCode === 'US') {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount)
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: amount % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount)
}

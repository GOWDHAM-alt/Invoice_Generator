/**
 * Format a number as currency
 * @param {number} amount
 * @param {string} currency - default INR
 * @param {string} locale - default en-IN
 * @returns {string} formatted string e.g. ₹1,000.00
 */
const formatCurrency = (amount, currency = 'INR', locale = 'en-IN') => {
  if (isNaN(amount)) return '₹0.00'

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount)
}

export default formatCurrency
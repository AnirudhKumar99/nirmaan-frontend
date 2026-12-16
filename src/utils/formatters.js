const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

export function formatCurrency(amount) {
  return inrFormatter.format(Number(amount) || 0);
}

export function formatDate(dateString) {
  if (!dateString) return '—';
  return new Date(dateString).toLocaleDateString('en-IN', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function parseOwnerContact(contactStr = '') {
  const [phone = '', email = ''] = contactStr.split('|').map((s) => s.trim());
  return {
    phone,
    email: email === 'N/A' ? '' : email,
  };
}

export function formatOwnerContact(phone, email) {
  return `${phone.trim()} | ${email?.trim() || 'N/A'}`;
}

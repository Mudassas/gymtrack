// Same date logic as the frontend, used when creating and renewing members.

export function today() {
  return new Date().toLocaleDateString("en-CA"); // "YYYY-MM-DD"
}

export function addMonths(dateString, months) {
  const date = new Date(dateString);
  date.setUTCMonth(date.getUTCMonth() + months);
  return date.toISOString().slice(0, 10);
}

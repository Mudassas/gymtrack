// All subscription date logic lives here.

// Today's date as "YYYY-MM-DD" in local time ("en-CA" uses that format)
export function today() {
  return new Date().toLocaleDateString("en-CA");
}

// "2026-12-01" + 3 months -> "2027-03-01"
export function addMonths(dateString, months) {
  const date = new Date(dateString);
  date.setUTCMonth(date.getUTCMonth() + months);
  return date.toISOString().slice(0, 10);
}

// Days until expiry (negative number = already expired)
export function daysLeft(expiryDate) {
  const ms = new Date(expiryDate) - new Date(today());
  return Math.round(ms / (1000 * 60 * 60 * 24));
}

// "Active", "Expiring soon" (7 days or less) or "Expired"
export function getStatus(expiryDate) {
  const days = daysLeft(expiryDate);
  if (days < 0) return "Expired";
  if (days <= 7) return "Expiring soon";
  return "Active";
}

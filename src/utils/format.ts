export function formatLakhs(lakhs: number): string {
  if (lakhs >= 100) {
    return `₹${(lakhs / 100).toFixed(2)} Cr`;
  }
  return `₹${lakhs.toFixed(2)} Lakh`;
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function formatKm(km: number): string {
  return `${new Intl.NumberFormat('en-IN').format(km)} km`;
}

export function calculateMonthlyEMI(
  principal: number,
  annualRatePct: number,
  tenureMonths: number
): number {
  if (principal <= 0 || tenureMonths <= 0) return 0;
  const r = annualRatePct / 12 / 100;
  if (r === 0) return principal / tenureMonths;
  const factor = Math.pow(1 + r, tenureMonths);
  return (principal * r * factor) / (factor - 1);
}

export function isShowroomOpenNowIST(): { open: boolean; label: string } {
  const now = new Date();
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const ist = new Date(istString);
  const mins = ist.getHours() * 60 + ist.getMinutes();
  const openMins = 10 * 60 + 30; // 10:30 AM
  const closeMins = 20 * 60; // 8:00 PM
  if (mins >= openMins && mins < closeMins) {
    return { open: true, label: 'Open now · Closes 8:00 PM IST' };
  }
  if (mins < openMins) {
    return { open: false, label: 'Opens today at 10:30 AM IST' };
  }
  return { open: false, label: 'Closed · Opens tomorrow 10:30 AM' };
}

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  return `https://wa.me/${phoneDigits}?text=${encodeURIComponent(message)}`;
}

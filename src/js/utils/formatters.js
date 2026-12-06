/**
 * Pure formatting helpers for Indian Rupee (INR) and Asia/Kolkata (IST) display.
 */

export function formatInr(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) {
    return '₹0';
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(numeric));
}

export function calculatePlanPrice(monthlyInr, billingCycle = 'monthly') {
  const base = Number(monthlyInr);
  if (!Number.isFinite(base) || base < 0) {
    return {
      effectiveMonthly: 0,
      billedTotal: 0,
      savingsPerYear: 0,
      billingCycle: 'monthly',
    };
  }

  if (billingCycle === 'annual') {
    const effectiveMonthly = Math.round(base * 0.8);
    const billedTotal = effectiveMonthly * 12;
    const savingsPerYear = base * 12 - billedTotal;
    return {
      effectiveMonthly,
      billedTotal,
      savingsPerYear,
      billingCycle: 'annual',
    };
  }

  return {
    effectiveMonthly: Math.round(base),
    billedTotal: Math.round(base),
    savingsPerYear: 0,
    billingCycle: 'monthly',
  };
}

export function slugifyBusinessName(name) {
  if (typeof name !== 'string') return '';
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

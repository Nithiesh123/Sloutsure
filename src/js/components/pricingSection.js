import { COMPARISON_ROWS, PRICING_PLANS } from '../data/siteData.js';
import { calculatePlanPrice, formatInr } from '../utils/formatters.js';
import { escapeHtml } from '../utils/dom.js';

export function renderPricingSection({ showComparison = true } = {}) {
  return `
    <section id="pricing-section" class="py-16 sm:py-20 bg-white border-y border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div class="max-w-2xl space-y-3">
            <p class="text-xs font-semibold text-indigo-700 tracking-wide">Transparent INR Pricing · 7-Day Free Trial on Starter</p>
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              Simple monthly or annual plans built for Indian SMBs
            </h2>
            <p class="text-base text-slate-600">
              Start with a 7-day free trial on the Starter (₹299/mo) plan, or subscribe directly to Growth or Business. Customer appointment payments settle to your own Razorpay merchant setup.
            </p>
          </div>

          <!-- Billing Cycle Segmented Control -->
          <div role="group" aria-label="Billing cycle" class="inline-flex items-center gap-1 p-1 bg-slate-100 border border-slate-200 rounded-lg self-start">
            <button
              type="button"
              data-billing-toggle="monthly"
              class="billing-toggle-btn px-4 py-2 text-xs font-semibold rounded-md bg-white text-slate-900 shadow-xs whitespace-nowrap"
            >
              Monthly Billing
            </button>
            <button
              type="button"
              data-billing-toggle="annual"
              class="billing-toggle-btn px-4 py-2 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 whitespace-nowrap"
            >
              Annual (Save 20%)
            </button>
          </div>
        </div>

        <!-- Plan Cards -->
        <div id="pricing-cards-grid" class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${renderPlanCardsHtml('monthly')}
        </div>

        ${
          showComparison
            ? `
          <div class="mt-16">
            <h3 class="text-xl font-bold text-slate-900 mb-6">Plan &amp; Feature Comparison</h3>
            <div class="overflow-x-auto border border-slate-200 rounded-xl">
              <table class="w-full text-left text-sm">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-700">
                  <tr>
                    <th class="px-5 py-3.5 font-semibold">Capability</th>
                    <th class="px-5 py-3.5 font-semibold">Starter (₹299/mo)</th>
                    <th class="px-5 py-3.5 font-semibold text-indigo-800">Growth (₹599/mo)</th>
                    <th class="px-5 py-3.5 font-semibold">Business (₹1,199/mo)</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-200 bg-white">
                  ${COMPARISON_ROWS.map(
                    (row) => `
                    <tr class="hover:bg-slate-50/70">
                      <td class="px-5 py-3.5 font-medium text-slate-900">${escapeHtml(row.feature)}</td>
                      <td class="px-5 py-3.5 text-slate-600">${escapeHtml(row.starter)}</td>
                      <td class="px-5 py-3.5 text-slate-900 font-medium">${escapeHtml(row.growth)}</td>
                      <td class="px-5 py-3.5 text-slate-600">${escapeHtml(row.business)}</td>
                    </tr>
                  `
                  ).join('')}
                </tbody>
              </table>
            </div>
          </div>
        `
            : ''
        }
      </div>
    </section>
  `;
}

function renderPlanCardsHtml(billingCycle) {
  return PRICING_PLANS.map((plan) => {
    const pricing = calculatePlanPrice(plan.monthlyInr, billingCycle);
    const isFeatured = plan.featured;
    return `
      <article class="flex flex-col justify-between rounded-xl p-6 sm:p-7 border ${
        isFeatured ? 'border-indigo-700 bg-indigo-50/30' : 'border-slate-200 bg-white'
      }">
        <div>
          <div class="flex items-baseline justify-between gap-2">
            <h3 class="text-xl font-bold text-slate-900">${escapeHtml(plan.name)}</h3>
            ${
              plan.trialDays > 0
                ? `<span class="text-xs font-semibold text-emerald-700">${plan.trialDays}-day free trial</span>`
                : isFeatured
                  ? `<span class="text-xs font-semibold text-indigo-700">Recommended</span>`
                  : `<span class="text-xs text-slate-500">Paid plan</span>`
            }
          </div>
          <p class="mt-2 text-sm text-slate-600 leading-relaxed">${escapeHtml(plan.audience)}</p>

          <div class="mt-6 pb-6 border-b border-slate-200">
            <div class="flex items-baseline gap-1.5">
              <span class="text-4xl font-extrabold text-slate-900 font-mono-tabular">${escapeHtml(
                formatInr(pricing.effectiveMonthly)
              )}</span>
              <span class="text-sm text-slate-500">/ month</span>
            </div>
            <p class="mt-1.5 text-xs text-slate-500 font-mono-tabular">
              ${
                billingCycle === 'annual'
                  ? `Billed ${escapeHtml(formatInr(pricing.billedTotal))} yearly · Save ${escapeHtml(
                      formatInr(pricing.savingsPerYear)
                    )}`
                  : 'Billed monthly · Cancel anytime'
              }
            </p>
          </div>

          <ul class="mt-6 space-y-3 text-sm text-slate-700">
            ${plan.limits
              .map(
                (item) => `
              <li class="flex items-start gap-2.5">
                <i data-lucide="check" class="w-4 h-4 text-indigo-700 mt-0.5 shrink-0"></i>
                <span>${escapeHtml(item)}</span>
              </li>
            `
              )
              .join('')}
          </ul>
        </div>

        <div class="mt-8">
          <a
            href="/register?plan=${plan.code}&billing=${billingCycle}"
            data-link
            class="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold rounded-lg ss-transition whitespace-nowrap ${
              isFeatured
                ? 'bg-indigo-800 text-white hover:bg-indigo-900'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }"
          >
            ${plan.trialDays > 0 ? 'Start 7-Day Free Trial' : `Get ${escapeHtml(plan.name)}`}
          </a>
        </div>
      </article>
    `;
  }).join('');
}

export function bindPricingEvents(hydrateIcons) {
  const grid = document.getElementById('pricing-cards-grid');
  if (!grid) return;

  document.querySelectorAll('.billing-toggle-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const cycle = btn.getAttribute('data-billing-toggle') || 'monthly';
      document.querySelectorAll('.billing-toggle-btn').forEach((b) => {
        const active = b.getAttribute('data-billing-toggle') === cycle;
        b.className = active
          ? 'billing-toggle-btn px-4 py-2 text-xs font-semibold rounded-md bg-white text-slate-900 shadow-xs whitespace-nowrap'
          : 'billing-toggle-btn px-4 py-2 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 whitespace-nowrap';
      });
      grid.innerHTML = renderPlanCardsHtml(cycle);
      if (typeof hydrateIcons === 'function') hydrateIcons();
    });
  });
}

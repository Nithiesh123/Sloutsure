import { bindPricingEvents, renderPricingSection } from '../components/pricingSection.js';
import { bindFaqEvents, renderFaqSection } from '../components/faqSection.js';

export function renderPricingPage() {
  return `
    <section class="pt-12 pb-6 bg-[#F8FAFC]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl space-y-3">
          <p class="text-xs font-semibold text-indigo-700 tracking-wide">Pricing</p>
          <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
            Predictable pricing in Indian Rupees, built to scale with your staff
          </h1>
          <p class="text-base text-slate-600">
            Start with a 7-day free trial on Starter (₹299/month), or choose Growth and Business with direct monthly or annual billing.
          </p>
        </div>
      </div>
    </section>
    ${renderPricingSection({ showComparison: true })}
    ${renderFaqSection()}
  `;
}

export function bindPricingPageEvents(hydrateIcons) {
  bindPricingEvents(hydrateIcons);
  bindFaqEvents();
}

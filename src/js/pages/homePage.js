import {
  CORE_FEATURES,
  DEMO_TESTIMONIALS,
  HOW_IT_WORKS_STEPS,
  INDUSTRIES,
} from '../data/siteData.js';
import { escapeHtml } from '../utils/dom.js';
import { initDashboardPreview, renderDashboardPreview } from '../components/dashboardPreview.js';
import { bindPricingEvents, renderPricingSection } from '../components/pricingSection.js';
import { bindFaqEvents, renderFaqSection } from '../components/faqSection.js';

export function renderHomePage() {
  return `
    <!-- Hero Section -->
    <section class="pt-12 pb-14 sm:pt-16 sm:pb-20 bg-[#F8FAFC]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl space-y-6">
          <p class="text-xs sm:text-sm font-medium text-slate-600">
            Built for Indian Salons, Tuition Centres, Fitness Trainers, Studios &amp; Consultants · INR (₹) · Asia/Kolkata
          </p>
          <h1 class="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 tracking-tight leading-[1.08] text-balance">
            Your Business. Your Bookings. All Under Control.
          </h1>
          <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
            SlotSure brings conflict-free appointment scheduling, customer history CRM, automated reminders, and direct Razorpay deposit collection into one multi-tenant workspace for your business.
          </p>
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="/register"
              data-link
              class="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg ss-transition whitespace-nowrap"
            >
              Start Free Trial
            </a>
            <a
              href="/pricing"
              data-link
              class="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg ss-transition whitespace-nowrap"
            >
              View Pricing
            </a>
          </div>
        </div>

        <!-- Live Interactive Product Dashboard Preview -->
        <div class="mt-12">
          ${renderDashboardPreview()}
        </div>
      </div>
    </section>

    <!-- Core Features Section -->
    <section class="py-16 sm:py-20 bg-white border-y border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl space-y-3 mb-12">
          <p class="text-xs font-semibold text-indigo-700 tracking-wide">Platform Capabilities</p>
          <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            Everything required to run an appointment business without spreadsheets
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          ${CORE_FEATURES.map(
            (feat) => `
            <div class="pt-5 border-t border-slate-200 space-y-2.5">
              <span class="text-xs font-mono-tabular font-semibold text-indigo-700">${escapeHtml(feat.number)}.</span>
              <h3 class="text-lg font-bold text-slate-900">${escapeHtml(feat.title)}</h3>
              <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(feat.summary)}</p>
              <p class="text-xs font-medium text-slate-800 pt-1">${escapeHtml(feat.outcome)}</p>
            </div>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- Target Market / Industries Section -->
    <section class="py-16 sm:py-20 bg-[#F8FAFC]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div class="max-w-2xl space-y-3">
            <p class="text-xs font-semibold text-indigo-700 tracking-wide">Designed for Indian Service Businesses</p>
            <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
              Tailored booking pages for every appointment workflow
            </h2>
          </div>
          <a href="/features" data-link class="text-sm font-semibold text-indigo-700 hover:text-indigo-900 whitespace-nowrap">
            Explore all features →
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          ${INDUSTRIES.map(
            (item) => `
            <article class="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
              <div class="aspect-[4/3] w-full img-fallback-bg overflow-hidden relative border-b border-slate-200">
                <img
                  src="${escapeHtml(item.image)}"
                  alt="${escapeHtml(item.alt)}"
                  referrerpolicy="no-referrer"
                  loading="lazy"
                  class="w-full h-full object-cover"
                  onerror="this.style.display='none'"
                />
              </div>
              <div class="p-6 space-y-2 flex-1 flex flex-col justify-between">
                <div class="space-y-2">
                  <h3 class="text-lg font-bold text-slate-900">${escapeHtml(item.title)}</h3>
                  <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(item.description)}</p>
                </div>
                <p class="pt-4 text-xs font-mono-tabular text-indigo-700">${escapeHtml(item.exampleUrl)}</p>
              </div>
            </article>
          `
          ).join('')}
        </div>

        <!-- Secondary Industry Row: Consultants & Repair -->
        <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div class="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h3 class="text-lg font-bold text-slate-900">Consultants &amp; Advisory Practices</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Collect consultation retainers before confirming 30- or 60-minute discovery calls, and keep private client notes locked to authorised advisors.
            </p>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h3 class="text-lg font-bold text-slate-900">Repair &amp; Maintenance Businesses</h3>
            <p class="text-sm text-slate-600 leading-relaxed">
              Assign field technicians to time windows, collect inspection fees upfront, and track repeat service records by customer phone number.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- How It Works Section -->
    <section class="py-16 sm:py-20 bg-slate-950 text-slate-100">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl space-y-3 mb-12">
          <p class="text-xs font-semibold text-indigo-400 tracking-wide">How SlotSure Works</p>
          <h2 class="text-3xl sm:text-4xl font-bold text-white tracking-tight text-balance">
            From signup to paid bookings in four straightforward steps
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          ${HOW_IT_WORKS_STEPS.map(
            (step) => `
            <div class="border border-slate-800 bg-slate-900/60 rounded-xl p-6 space-y-3">
              <p class="text-xs font-mono-tabular text-indigo-300 font-semibold">${escapeHtml(step.step)}</p>
              <h3 class="text-base font-bold text-white">${escapeHtml(step.title)}</h3>
              <p class="text-sm text-slate-300 leading-relaxed">${escapeHtml(step.description)}</p>
            </div>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- Customer Testimonials (Clearly Labelled Demo Testimonials) -->
    <section class="py-16 sm:py-20 bg-[#F8FAFC]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl space-y-3 mb-12">
          <p class="text-xs font-semibold text-indigo-700 tracking-wide">
            Demo Customer Scenarios · Illustrative Benchmarks
          </p>
          <h2 class="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight text-balance">
            How local service teams structure daily operations with SlotSure
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          ${DEMO_TESTIMONIALS.map(
            (item) => `
            <article class="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-6">
              <div class="space-y-4">
                <p class="text-xs font-medium text-slate-500">
                  Demo Testimonial · ${escapeHtml(item.city)}
                </p>
                <blockquote class="text-sm text-slate-700 leading-relaxed">
                  “${escapeHtml(item.quote)}”
                </blockquote>
              </div>
              <div class="pt-4 border-t border-slate-100 space-y-1">
                <p class="text-sm font-bold text-slate-900">${escapeHtml(item.name)}</p>
                <p class="text-xs text-slate-600">${escapeHtml(item.role)}</p>
                <p class="text-xs font-mono-tabular font-semibold text-indigo-700 pt-1">${escapeHtml(item.metric)}</p>
              </div>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>

    <!-- Pricing Comparison -->
    ${renderPricingSection({ showComparison: true })}

    <!-- FAQ -->
    ${renderFaqSection()}
  `;
}

export function bindHomePageEvents(hydrateIcons) {
  initDashboardPreview();
  bindPricingEvents(hydrateIcons);
  bindFaqEvents();
}

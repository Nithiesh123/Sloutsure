import { CORE_FEATURES, INDUSTRIES } from '../data/siteData.js';
import { escapeHtml } from '../utils/dom.js';

export function renderFeaturesPage() {
  const workflowMatrix = [
    {
      title: 'Appointment & Slot Locking Engine',
      points: [
        'Configurable service durations, buffers, and advance booking lead times',
        'Staff-level weekly working hours and holiday blackouts in Asia/Kolkata',
        'Server-side availability validation and database-level slot uniqueness',
        'Customer rescheduling, cancellation windows, and no-show status tracking',
      ],
    },
    {
      title: 'Dual-Flow Razorpay Payments',
      points: [
        'SaaS subscription billing (Starter ₹299, Growth ₹599, Business ₹1,199)',
        'Separate business merchant settlement for customer appointment payments',
        'Support for partial booking deposits or 100% upfront payment',
        'HMAC-SHA256 webhook verification with idempotent event logging and refunds',
      ],
    },
    {
      title: 'Multi-Tenant RBAC & CRM',
      points: [
        'Strict tenant workspace isolation via businessId across all queries',
        'Five roles enforced on backend APIs: Owner, Manager, Staff, Customer, Super Admin',
        'Customer lifetime spend ledger, booking history, and CSV export',
        'Role-restricted internal customer notes and audit trail logging',
      ],
    },
    {
      title: 'Verified Email & WhatsApp Alerts',
      points: [
        'Booking confirmation and payment receipt emails via Nodemailer',
        'Automated reminders, cancellation alerts, and renewal notifications',
        'Optional WhatsApp Business API notification dispatch',
        'Delivery logs updated strictly from confirmed provider responses',
      ],
    },
  ];

  return `
    <section class="py-14 sm:py-20 bg-[#F8FAFC]">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="max-w-3xl space-y-4 mb-14">
          <p class="text-xs font-semibold text-indigo-700 tracking-wide">Features</p>
          <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
            Purpose-built capabilities for high-trust appointment businesses
          </h1>
          <p class="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every workflow in SlotSure is engineered around Indian rupee billing, IST scheduling accuracy, and strict multi-tenant data isolation.
          </p>
          <div class="pt-2 flex flex-wrap gap-3">
            <a href="/register" data-link class="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg ss-transition">
              Start 7-Day Free Trial
            </a>
            <a href="/pricing" data-link class="px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg ss-transition">
              Compare Plans
            </a>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          ${workflowMatrix
            .map(
              (block) => `
            <div class="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
              <h2 class="text-xl font-bold text-slate-900">${escapeHtml(block.title)}</h2>
              <ul class="space-y-3 text-sm text-slate-600">
                ${block.points
                  .map(
                    (pt) => `
                  <li class="flex items-start gap-2.5">
                    <i data-lucide="check" class="w-4 h-4 text-indigo-700 mt-0.5 shrink-0"></i>
                    <span>${escapeHtml(pt)}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>
            </div>
          `
            )
            .join('')}
        </div>

        <div class="bg-white border border-slate-200 rounded-xl p-6 sm:p-10">
          <h2 class="text-2xl font-bold text-slate-900 mb-8">Core Platform Modules</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            ${CORE_FEATURES.map(
              (f) => `
              <div class="space-y-2">
                <span class="text-xs font-mono-tabular font-semibold text-indigo-700">${escapeHtml(f.number)}.</span>
                <h3 class="text-base font-bold text-slate-900">${escapeHtml(f.title)}</h3>
                <p class="text-sm text-slate-600 leading-relaxed">${escapeHtml(f.summary)}</p>
              </div>
            `
            ).join('')}
          </div>
        </div>

        <div class="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          ${INDUSTRIES.map(
            (ind) => `
            <div class="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <h3 class="text-sm font-bold text-slate-900">${escapeHtml(ind.title)}</h3>
              <p class="text-xs text-slate-600 leading-relaxed">${escapeHtml(ind.description)}</p>
              <p class="text-[11px] font-mono-tabular text-indigo-700 pt-1">${escapeHtml(ind.exampleUrl)}</p>
            </div>
          `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

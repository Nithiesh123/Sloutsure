export function renderAboutPage() {
  return `
    <section class="py-14 sm:py-20 bg-[#F8FAFC]">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div class="space-y-4">
          <p class="text-xs font-semibold text-indigo-700 tracking-wide">About SlotSure</p>
          <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight text-balance">
            Built to give local service businesses in India enterprise-grade booking control
          </h1>
          <p class="text-base sm:text-lg text-slate-600 leading-relaxed max-w-3xl">
            Most booking tools are built for Western markets with USD pricing, awkward timezones, and bloated marketplace commissions. SlotSure is engineered specifically for Indian salons, tuition centres, fitness trainers, photography studios, consultants, and repair teams.
          </p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h2 class="text-base font-bold text-slate-900">Direct Business Settlement</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              SaaS subscription fees are strictly separated from customer appointment revenue so businesses keep clear, auditable settlement records.
            </p>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h2 class="text-base font-bold text-slate-900">Strict Tenant Isolation</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              Every business record—bookings, customers, payments, staff notes—is scoped to a unique business ID and enforced on every backend query.
            </p>
          </div>
          <div class="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h2 class="text-base font-bold text-slate-900">India-First Defaults</h2>
            <p class="text-sm text-slate-600 leading-relaxed">
              INR (₹) currency formatting, Asia/Kolkata (IST) slot scheduling, Indian mobile validation, and Razorpay UPI-ready checkout flows.
            </p>
          </div>
        </div>

        <div class="bg-white border border-slate-200 rounded-xl p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div class="space-y-1.5">
            <h2 class="text-xl font-bold text-slate-900">Ready to organise your booking calendar?</h2>
            <p class="text-sm text-slate-600">Launch your public booking page in minutes with a 7-day free trial on Starter (₹299/mo).</p>
          </div>
          <div class="flex flex-wrap gap-3 shrink-0">
            <a href="/register" data-link class="px-5 py-2.5 text-sm font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg ss-transition">
              Start Free Trial
            </a>
            <a href="/contact" data-link class="px-5 py-2.5 text-sm font-semibold text-slate-800 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg ss-transition">
              Talk to Us
            </a>
          </div>
        </div>
      </div>
    </section>
  `;
}

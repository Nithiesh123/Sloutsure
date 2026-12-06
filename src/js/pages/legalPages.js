export function renderTermsPage() {
  return `
    <section class="py-14 sm:py-20 bg-[#F8FAFC]">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6">
        <div class="space-y-2 border-b border-slate-200 pb-6">
          <p class="text-xs font-semibold text-indigo-700">Legal</p>
          <h1 class="text-3xl font-bold text-slate-900">Terms and Conditions</h1>
          <p class="text-xs text-slate-500">Effective Date: December 2026 · Jurisdiction: Bengaluru, India</p>
        </div>

        <div class="space-y-5 text-sm text-slate-700 leading-relaxed">
          <section class="space-y-2">
            <h2 class="text-base font-bold text-slate-900">1. Platform Scope</h2>
            <p>SlotSure provides multi-tenant appointment scheduling, customer relationship management, and payment workflow tooling to businesses registered in India.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-base font-bold text-slate-900">2. Subscriptions &amp; Starter Free Trial</h2>
            <p>The Starter plan (₹299/month) includes a 7-day free trial; unless cancelled before trial expiry, recurring billing applies via Razorpay Subscriptions in INR. Growth (₹599/month) and Business (₹1,199/month) plans start directly on paid billing without a free trial.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-base font-bold text-slate-900">3. Customer Appointment Payments</h2>
            <p>Appointment payments and deposits are settled directly to the respective business merchant configuration. Each business is solely responsible for service fulfilment, GST invoicing, and customer refund compliance.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-base font-bold text-slate-900">4. Acceptable Use &amp; Suspension</h2>
            <p>Accounts engaging in fraudulent bookings, unauthorised cross-tenant access attempts, or prohibited activities may be suspended with audit logging.</p>
          </section>
        </div>
      </div>
    </section>
  `;
}

export function renderPrivacyPage() {
  return `
    <section class="py-14 sm:py-20 bg-[#F8FAFC]">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 bg-white border border-slate-200 rounded-xl p-6 sm:p-10 space-y-6">
        <div class="space-y-2 border-b border-slate-200 pb-6">
          <p class="text-xs font-semibold text-indigo-700">Legal</p>
          <h1 class="text-3xl font-bold text-slate-900">Privacy Policy</h1>
          <p class="text-xs text-slate-500">Effective Date: December 2026 · DPDP Compliance Alignment</p>
        </div>

        <div class="space-y-5 text-sm text-slate-700 leading-relaxed">
          <section class="space-y-2">
            <h2 class="text-base font-bold text-slate-900">1. Data We Collect</h2>
            <p>We collect account registration details (name, email, phone, business name, category), appointment records, and Razorpay transaction references. SlotSure never stores raw credit or debit card numbers.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-base font-bold text-slate-900">2. Multi-Tenant Data Isolation</h2>
            <p>All business customer directories, bookings, and internal notes are logically isolated by unique business identifiers and protected by backend role-based access controls.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-base font-bold text-slate-900">3. Cookies &amp; Sessions</h2>
            <p>Authentication sessions rely on secure HTTP-only cookies. We do not sell customer data to third-party advertisers.</p>
          </section>
          <section class="space-y-2">
            <h2 class="text-base font-bold text-slate-900">4. Data Retention &amp; Deletion</h2>
            <p>Business owners may export customer records via CSV and request account deletion from account settings, subject to statutory financial audit retention requirements.</p>
          </section>
        </div>
      </div>
    </section>
  `;
}

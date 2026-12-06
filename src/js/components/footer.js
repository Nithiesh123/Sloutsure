export function renderFooter() {
  return `
    <footer class="bg-slate-950 text-slate-300 border-t border-slate-800 mt-auto">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          <div class="md:col-span-4 space-y-4">
            <a href="/" data-link class="inline-flex items-center gap-2 text-lg font-bold text-white tracking-tight">
              <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-600 text-white" aria-hidden="true">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
                </svg>
              </span>
              <span>SlotSure</span>
            </a>
            <p class="text-sm text-slate-400 leading-relaxed max-w-sm">
              Appointment booking, customer CRM, and Razorpay payment automation built for service businesses across India.
            </p>
            <p class="text-xs text-slate-400 font-mono-tabular">
              INR (₹) · Asia/Kolkata (IST)
            </p>
          </div>

          <div class="md:col-span-2 space-y-3">
            <h3 class="text-sm font-semibold text-white">Product</h3>
            <ul class="space-y-2.5 text-sm">
              <li><a href="/" data-link class="hover:text-white ss-transition">Home</a></li>
              <li><a href="/features" data-link class="hover:text-white ss-transition">Features</a></li>
              <li><a href="/pricing" data-link class="hover:text-white ss-transition">Pricing</a></li>
              <li><a href="/about" data-link class="hover:text-white ss-transition">About</a></li>
            </ul>
          </div>

          <div class="md:col-span-3 space-y-3">
            <h3 class="text-sm font-semibold text-white">Account</h3>
            <ul class="space-y-2.5 text-sm">
              <li><a href="/register" data-link class="hover:text-white ss-transition">Start 7-Day Free Trial</a></li>
              <li><a href="/login" data-link class="hover:text-white ss-transition">Sign In</a></li>
              <li><a href="/forgot-password" data-link class="hover:text-white ss-transition">Forgot Password</a></li>
              <li><a href="/contact" data-link class="hover:text-white ss-transition">Contact Sales &amp; Support</a></li>
            </ul>
          </div>

          <div class="md:col-span-3 space-y-3">
            <h3 class="text-sm font-semibold text-white">Legal &amp; Compliance</h3>
            <ul class="space-y-2.5 text-sm">
              <li><a href="/terms" data-link class="hover:text-white ss-transition">Terms and Conditions</a></li>
              <li><a href="/privacy" data-link class="hover:text-white ss-transition">Privacy Policy</a></li>
            </ul>
            <p class="text-xs text-slate-400 pt-2">
              Support: hello@slotsure.in
            </p>
          </div>
        </div>

        <div class="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© ${new Date().getFullYear()} SlotSure Technologies Pvt. Ltd. All rights reserved.</p>
          <p>Multi-tenant SaaS architecture for Indian service SMBs.</p>
        </div>
      </div>
    </footer>
  `;
}

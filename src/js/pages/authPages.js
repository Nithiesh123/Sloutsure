import { BUSINESS_CATEGORIES, PRICING_PLANS } from '../data/siteData.js';
import { slugifyBusinessName } from '../utils/formatters.js';
import {
  validateForgotPasswordForm,
  validateLoginForm,
  validateRegistrationForm,
} from '../utils/validators.js';
import { escapeHtml } from '../utils/dom.js';

export function renderLoginPage() {
  return `
    <section class="py-14 sm:py-20 bg-[#F8FAFC] flex-1">
      <div class="max-w-md mx-auto px-4 sm:px-6">
        <div class="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div class="space-y-1.5">
            <h1 class="text-2xl font-bold text-slate-900 tracking-tight">Sign in to SlotSure</h1>
            <p class="text-sm text-slate-600">Access your business workspace, bookings, and payment ledger.</p>
          </div>

          <form id="login-form" novalidate class="space-y-4">
            <div id="login-status-banner" class="hidden rounded-lg p-3.5 text-sm" role="status" aria-live="polite"></div>

            <div>
              <label for="login-email" class="block text-sm font-medium text-slate-800 mb-1.5">Email address</label>
              <input
                id="login-email"
                name="email"
                type="email"
                autocomplete="email"
                required
                placeholder="owner@business.in"
                class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
              />
              <p id="error-login-email" class="mt-1 text-xs text-rose-600 hidden"></p>
            </div>

            <div>
              <div class="flex items-center justify-between mb-1.5">
                <label for="login-password" class="block text-sm font-medium text-slate-800">Password</label>
                <a href="/forgot-password" data-link class="text-xs font-medium text-indigo-700 hover:text-indigo-900">
                  Forgot password?
                </a>
              </div>
              <input
                id="login-password"
                name="password"
                type="password"
                autocomplete="current-password"
                required
                placeholder="Enter your password"
                class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
              />
              <p id="error-login-password" class="mt-1 text-xs text-rose-600 hidden"></p>
            </div>

            <button
              type="submit"
              class="w-full py-2.5 px-4 text-sm font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg ss-transition"
            >
              Sign In
            </button>
          </form>

          <p class="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
            New to SlotSure?
            <a href="/register?plan=starter" data-link class="font-semibold text-indigo-700 hover:text-indigo-900">Start your Starter free trial</a>
          </p>
        </div>
      </div>
    </section>
  `;
}

export function bindLoginPageEvents() {
  const form = document.getElementById('login-form');
  if (!form) return;
  const banner = document.getElementById('login-status-banner');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    ['email', 'password'].forEach((f) => {
      const el = document.getElementById(`error-login-${f}`);
      if (el) {
        el.textContent = '';
        el.classList.add('hidden');
      }
    });
    if (banner) banner.classList.add('hidden');

    const result = validateLoginForm({
      email: form.email.value,
      password: form.password.value,
    });

    if (!result.valid) {
      Object.entries(result.errors).forEach(([field, msg]) => {
        const el = document.getElementById(`error-login-${field}`);
        if (el) {
          el.textContent = msg;
          el.classList.remove('hidden');
        }
      });
      return;
    }

    banner.className = 'rounded-lg p-3.5 text-sm bg-indigo-50 border border-indigo-200 text-indigo-900';
    banner.textContent =
      'Credentials validated. Live JWT cookie authentication and workspace routing are scheduled for Phase 2 (Authentication & Business Accounts).';
    banner.classList.remove('hidden');
  });
}

export function renderRegisterPage(queryParams = new URLSearchParams()) {
  const requestedPlan = queryParams.get('plan');
  const preselectedPlan = PRICING_PLANS.some((p) => p.code === requestedPlan) ? requestedPlan : 'starter';
  const preselectedBilling = queryParams.get('billing') === 'annual' ? 'annual' : 'monthly';
  const activePlan = PRICING_PLANS.find((p) => p.code === preselectedPlan) || PRICING_PLANS[0];
  const hasTrial = activePlan.trialDays > 0;

  return `
    <section class="py-12 sm:py-16 bg-[#F8FAFC] flex-1">
      <div class="max-w-xl mx-auto px-4 sm:px-6">
        <div class="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div class="space-y-1.5">
            <p id="reg-trial-kicker" class="text-xs font-semibold text-indigo-700">
              ${
                hasTrial
                  ? '7-Day Free Trial on Starter (₹299/mo) · No Card Charge Today'
                  : `${escapeHtml(activePlan.name)} Plan (₹${activePlan.monthlyInr}/mo) · Direct Paid Subscription (No Free Trial)`
              }
            </p>
            <h1 class="text-2xl font-bold text-slate-900 tracking-tight">Create your SlotSure business account</h1>
            <p class="text-sm text-slate-600">Set up your isolated business workspace and public booking link.</p>
          </div>

          <form id="register-form" novalidate class="space-y-4">
            <div id="register-status-banner" class="hidden rounded-lg p-3.5 text-sm" role="status" aria-live="polite"></div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="reg-fullName" class="block text-sm font-medium text-slate-800 mb-1.5">Full name</label>
                <input
                  id="reg-fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="Ananya Deshmukh"
                  class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
                <p id="error-reg-fullName" class="mt-1 text-xs text-rose-600 hidden"></p>
              </div>

              <div>
                <label for="reg-phone" class="block text-sm font-medium text-slate-800 mb-1.5">Phone number</label>
                <input
                  id="reg-phone"
                  name="phone"
                  type="tel"
                  required
                  placeholder="9876543210"
                  class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
                <p id="error-reg-phone" class="mt-1 text-xs text-rose-600 hidden"></p>
              </div>
            </div>

            <div>
              <label for="reg-email" class="block text-sm font-medium text-slate-800 mb-1.5">Email address</label>
              <input
                id="reg-email"
                name="email"
                type="email"
                required
                placeholder="ananya@aurastudio.in"
                class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
              />
              <p id="error-reg-email" class="mt-1 text-xs text-rose-600 hidden"></p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="reg-businessName" class="block text-sm font-medium text-slate-800 mb-1.5">Business name</label>
                <input
                  id="reg-businessName"
                  name="businessName"
                  type="text"
                  required
                  placeholder="Aura Hair Studio"
                  class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
                <p id="reg-slug-preview" class="mt-1 text-[11px] font-mono-tabular text-slate-500">
                  slotsure.com/book/your-business
                </p>
                <p id="error-reg-businessName" class="mt-1 text-xs text-rose-600 hidden"></p>
              </div>

              <div>
                <label for="reg-businessCategory" class="block text-sm font-medium text-slate-800 mb-1.5">Business category</label>
                <select
                  id="reg-businessCategory"
                  name="businessCategory"
                  required
                  class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                >
                  <option value="">Select category</option>
                  ${BUSINESS_CATEGORIES.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
                </select>
                <p id="error-reg-businessCategory" class="mt-1 text-xs text-rose-600 hidden"></p>
              </div>
            </div>

            <div>
              <label for="reg-plan" class="block text-sm font-medium text-slate-800 mb-1.5">Selected plan</label>
              <select
                id="reg-plan"
                name="plan"
                class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
              >
                ${PRICING_PLANS.map(
                  (p) => `
                  <option value="${p.code}" ${p.code === preselectedPlan ? 'selected' : ''}>
                    ${escapeHtml(p.name)} — ₹${p.monthlyInr}/month (${
                      p.trialDays > 0
                        ? `7-day free trial, then ${escapeHtml(preselectedBilling)}`
                        : `${escapeHtml(preselectedBilling)} billing, no free trial`
                    })
                  </option>
                `
                ).join('')}
              </select>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label for="reg-password" class="block text-sm font-medium text-slate-800 mb-1.5">Password</label>
                <input
                  id="reg-password"
                  name="password"
                  type="password"
                  required
                  placeholder="Min. 8 characters"
                  class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
                <p id="error-reg-password" class="mt-1 text-xs text-rose-600 hidden"></p>
              </div>

              <div>
                <label for="reg-confirmPassword" class="block text-sm font-medium text-slate-800 mb-1.5">Confirm password</label>
                <input
                  id="reg-confirmPassword"
                  name="confirmPassword"
                  type="password"
                  required
                  placeholder="Re-enter password"
                  class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
                <p id="error-reg-confirmPassword" class="mt-1 text-xs text-rose-600 hidden"></p>
              </div>
            </div>

            <div>
              <label class="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                <input id="reg-acceptTerms" name="acceptTerms" type="checkbox" class="mt-0.5 rounded border-slate-300 text-indigo-700" />
                <span>
                  I agree to the
                  <a href="/terms" data-link class="underline text-slate-800 hover:text-indigo-700">Terms and Conditions</a>
                  and
                  <a href="/privacy" data-link class="underline text-slate-800 hover:text-indigo-700">Privacy Policy</a>.
                </span>
              </label>
              <p id="error-reg-acceptTerms" class="mt-1 text-xs text-rose-600 hidden"></p>
            </div>

            <button
              type="submit"
              class="w-full py-2.5 px-4 text-sm font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg ss-transition"
            >
              Create Business Account
            </button>
          </form>

          <p class="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
            Already have a workspace?
            <a href="/login" data-link class="font-semibold text-indigo-700 hover:text-indigo-900">Sign in</a>
          </p>
        </div>
      </div>
    </section>
  `;
}

export function bindRegisterPageEvents() {
  const form = document.getElementById('register-form');
  if (!form) return;

  const businessInput = document.getElementById('reg-businessName');
  const slugPreview = document.getElementById('reg-slug-preview');
  const banner = document.getElementById('register-status-banner');
  const planSelect = document.getElementById('reg-plan');
  const trialKicker = document.getElementById('reg-trial-kicker');

  if (businessInput && slugPreview) {
    businessInput.addEventListener('input', () => {
      const slug = slugifyBusinessName(businessInput.value) || 'your-business';
      slugPreview.textContent = `slotsure.com/book/${slug}`;
    });
  }

  if (planSelect && trialKicker) {
    planSelect.addEventListener('change', () => {
      const chosen = PRICING_PLANS.find((p) => p.code === planSelect.value) || PRICING_PLANS[0];
      trialKicker.textContent =
        chosen.trialDays > 0
          ? '7-Day Free Trial on Starter (₹299/mo) · No Card Charge Today'
          : `${chosen.name} Plan (₹${chosen.monthlyInr}/mo) · Direct Paid Subscription (No Free Trial)`;
    });
  }

  const fields = [
    'fullName',
    'phone',
    'email',
    'businessName',
    'businessCategory',
    'password',
    'confirmPassword',
    'acceptTerms',
  ];

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    fields.forEach((f) => {
      const el = document.getElementById(`error-reg-${f}`);
      if (el) {
        el.textContent = '';
        el.classList.add('hidden');
      }
    });
    if (banner) banner.classList.add('hidden');

    const payload = {
      fullName: form.fullName.value,
      phone: form.phone.value,
      email: form.email.value,
      businessName: form.businessName.value,
      businessCategory: form.businessCategory.value,
      password: form.password.value,
      confirmPassword: form.confirmPassword.value,
      acceptTerms: form.acceptTerms.checked,
    };

    const result = validateRegistrationForm(payload);
    if (!result.valid) {
      Object.entries(result.errors).forEach(([field, msg]) => {
        const el = document.getElementById(`error-reg-${field}`);
        if (el) {
          el.textContent = msg;
          el.classList.remove('hidden');
        }
      });
      return;
    }

    const slug = slugifyBusinessName(payload.businessName) || 'your-business';
    banner.className = 'rounded-lg p-3.5 text-sm bg-indigo-50 border border-indigo-200 text-indigo-900';
    banner.textContent = `Registration inputs validated for slotsure.com/book/${slug}. Persistent MongoDB account creation and email verification will be wired in Phase 2.`;
    banner.classList.remove('hidden');
  });
}

export function renderForgotPasswordPage() {
  return `
    <section class="py-14 sm:py-20 bg-[#F8FAFC] flex-1">
      <div class="max-w-md mx-auto px-4 sm:px-6">
        <div class="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          <div class="space-y-1.5">
            <h1 class="text-2xl font-bold text-slate-900 tracking-tight">Reset your password</h1>
            <p class="text-sm text-slate-600">Enter your account email and we will send a secure reset link.</p>
          </div>

          <form id="forgot-form" novalidate class="space-y-4">
            <div id="forgot-status-banner" class="hidden rounded-lg p-3.5 text-sm" role="status" aria-live="polite"></div>

            <div>
              <label for="forgot-email" class="block text-sm font-medium text-slate-800 mb-1.5">Email address</label>
              <input
                id="forgot-email"
                name="email"
                type="email"
                required
                placeholder="owner@business.in"
                class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
              />
              <p id="error-forgot-email" class="mt-1 text-xs text-rose-600 hidden"></p>
            </div>

            <button
              type="submit"
              class="w-full py-2.5 px-4 text-sm font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg ss-transition"
            >
              Send Reset Instructions
            </button>
          </form>

          <p class="text-center text-sm text-slate-600 pt-2 border-t border-slate-100">
            Remembered your password?
            <a href="/login" data-link class="font-semibold text-indigo-700 hover:text-indigo-900">Back to sign in</a>
          </p>
        </div>
      </div>
    </section>
  `;
}

export function bindForgotPasswordEvents() {
  const form = document.getElementById('forgot-form');
  if (!form) return;
  const banner = document.getElementById('forgot-status-banner');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const errEl = document.getElementById('error-forgot-email');
    if (errEl) {
      errEl.textContent = '';
      errEl.classList.add('hidden');
    }
    if (banner) banner.classList.add('hidden');

    const result = validateForgotPasswordForm({ email: form.email.value });
    if (!result.valid) {
      if (errEl) {
        errEl.textContent = result.errors.email;
        errEl.classList.remove('hidden');
      }
      return;
    }

    banner.className = 'rounded-lg p-3.5 text-sm bg-indigo-50 border border-indigo-200 text-indigo-900';
    banner.textContent =
      'Email format verified. Live password reset token dispatch via Nodemailer will be activated in Phase 2.';
    banner.classList.remove('hidden');
  });
}

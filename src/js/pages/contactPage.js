import { BUSINESS_CATEGORIES } from '../data/siteData.js';
import { validateContactForm } from '../utils/validators.js';
import { escapeHtml } from '../utils/dom.js';

export function renderContactPage() {
  return `
    <section class="py-14 sm:py-20 bg-[#F8FAFC]">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div class="lg:col-span-5 space-y-5">
            <p class="text-xs font-semibold text-indigo-700 tracking-wide">Contact</p>
            <h1 class="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Get in touch with the SlotSure team
            </h1>
            <p class="text-sm sm:text-base text-slate-600 leading-relaxed">
              Have questions about multi-location onboarding, Razorpay merchant setup, or WhatsApp notifications? Send us a note and our team in Bengaluru will respond within one business day.
            </p>
            <div class="pt-4 border-t border-slate-200 space-y-3 text-sm text-slate-700">
              <p><span class="font-semibold text-slate-900">Email:</span> hello@slotsure.in</p>
              <p><span class="font-semibold text-slate-900">Hours:</span> Mon–Sat, 9:30 AM – 6:30 PM IST</p>
              <p><span class="font-semibold text-slate-900">Location:</span> Indiranagar, Bengaluru, Karnataka</p>
            </div>
          </div>

          <div class="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <form id="contact-form" novalidate class="space-y-5">
              <div id="contact-status-banner" class="hidden rounded-lg p-4 text-sm" role="status" aria-live="polite"></div>

              <div>
                <label for="contact-fullName" class="block text-sm font-medium text-slate-800 mb-1.5">Full name</label>
                <input
                  id="contact-fullName"
                  name="fullName"
                  type="text"
                  required
                  placeholder="Aarav Sharma"
                  class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                />
                <p id="error-contact-fullName" class="mt-1 text-xs text-rose-600 hidden"></p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label for="contact-email" class="block text-sm font-medium text-slate-800 mb-1.5">Work email</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="aarav@studio.in"
                    class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                  />
                  <p id="error-contact-email" class="mt-1 text-xs text-rose-600 hidden"></p>
                </div>

                <div>
                  <label for="contact-phone" class="block text-sm font-medium text-slate-800 mb-1.5">Phone number (India)</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="9876543210"
                    class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                  />
                  <p id="error-contact-phone" class="mt-1 text-xs text-rose-600 hidden"></p>
                </div>
              </div>

              <div>
                <label for="contact-category" class="block text-sm font-medium text-slate-800 mb-1.5">Business category</label>
                <select
                  id="contact-category"
                  name="category"
                  required
                  class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                >
                  <option value="">Select category</option>
                  ${BUSINESS_CATEGORIES.map((cat) => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)}</option>`).join('')}
                </select>
                <p id="error-contact-category" class="mt-1 text-xs text-rose-600 hidden"></p>
              </div>

              <div>
                <label for="contact-message" class="block text-sm font-medium text-slate-800 mb-1.5">How can we help?</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="4"
                  required
                  placeholder="Tell us about your team size, number of locations, and booking requirements..."
                  class="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg bg-white text-slate-900 focus:border-indigo-700 focus:outline-none"
                ></textarea>
                <p id="error-contact-message" class="mt-1 text-xs text-rose-600 hidden"></p>
              </div>

              <button
                type="submit"
                id="contact-submit-btn"
                class="w-full sm:w-auto px-6 py-2.5 text-sm font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg ss-transition"
              >
                Send Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function bindContactPageEvents() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const fields = ['fullName', 'email', 'phone', 'category', 'message'];
  const statusBanner = document.getElementById('contact-status-banner');
  const submitBtn = document.getElementById('contact-submit-btn');

  const clearErrors = () => {
    fields.forEach((f) => {
      const el = document.getElementById(`error-contact-${f}`);
      if (el) {
        el.textContent = '';
        el.classList.add('hidden');
      }
    });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();
    if (statusBanner) statusBanner.classList.add('hidden');

    const payload = {
      fullName: form.fullName.value,
      email: form.email.value,
      phone: form.phone.value,
      category: form.category.value,
      message: form.message.value,
    };

    const result = validateContactForm(payload);
    if (!result.valid) {
      Object.entries(result.errors).forEach(([field, msg]) => {
        const el = document.getElementById(`error-contact-${field}`);
        if (el) {
          el.textContent = msg;
          el.classList.remove('hidden');
        }
      });
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    try {
      const res = await fetch('/api/public/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || 'Unable to submit your inquiry right now.');
      }

      statusBanner.className = 'rounded-lg p-4 text-sm bg-emerald-50 border border-emerald-200 text-emerald-900';
      statusBanner.textContent = json.message || 'Thank you. Your inquiry has been received by our team.';
      statusBanner.classList.remove('hidden');
      form.reset();
    } catch (err) {
      statusBanner.className = 'rounded-lg p-4 text-sm bg-rose-50 border border-rose-200 text-rose-900';
      statusBanner.textContent = err.message || 'Failed to send inquiry.';
      statusBanner.classList.remove('hidden');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Inquiry';
    }
  });
}

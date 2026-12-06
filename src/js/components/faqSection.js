import { FAQ_ITEMS } from '../data/siteData.js';
import { escapeHtml } from '../utils/dom.js';

export function renderFaqSection() {
  return `
    <section class="py-16 sm:py-20 bg-[#F8FAFC]">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="space-y-3 mb-10">
          <p class="text-xs font-semibold text-indigo-700 tracking-wide">Frequently Asked Questions</p>
          <h2 class="text-3xl font-bold text-slate-900 tracking-tight">
            Answers for Indian business owners
          </h2>
        </div>

        <div class="divide-y divide-slate-200 border border-slate-200 rounded-xl bg-white overflow-hidden">
          ${FAQ_ITEMS.map(
            (item, idx) => `
            <div class="faq-item">
              <button
                type="button"
                class="faq-trigger w-full px-6 py-4 text-left flex items-center justify-between gap-4 hover:bg-slate-50 ss-transition"
                aria-expanded="${idx === 0 ? 'true' : 'false'}"
                aria-controls="faq-panel-${idx}"
              >
                <span class="text-sm sm:text-base font-semibold text-slate-900">${escapeHtml(item.question)}</span>
                <i data-lucide="chevron-down" class="w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                  idx === 0 ? 'rotate-180' : ''
                }"></i>
              </button>
              <div
                id="faq-panel-${idx}"
                class="faq-panel px-6 pb-5 text-sm text-slate-600 leading-relaxed ${idx === 0 ? '' : 'hidden'}"
              >
                ${escapeHtml(item.answer)}
              </div>
            </div>
          `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

export function bindFaqEvents() {
  document.querySelectorAll('.faq-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      const icon = btn.querySelector('svg, i');

      btn.setAttribute('aria-expanded', String(!expanded));
      if (panel) panel.classList.toggle('hidden', expanded);
      if (icon) icon.classList.toggle('rotate-180', !expanded);
    });
  });
}

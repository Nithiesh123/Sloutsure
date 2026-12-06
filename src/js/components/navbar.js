import { escapeHtml } from '../utils/dom.js';

const NAV_LINKS = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/login', label: 'Sign In' },
];

export function renderNavbar(currentPath) {
  const desktopLinks = NAV_LINKS.map((link) => {
    const isActive = currentPath === link.href;
    return `
      <a
        href="${link.href}"
        data-link
        class="ss-transition whitespace-nowrap shrink-0 text-sm font-medium ${
          isActive
            ? 'text-indigo-700 underline underline-offset-8 decoration-2 decoration-indigo-700'
            : 'text-slate-600 hover:text-slate-900 hover:underline hover:underline-offset-8 decoration-slate-300'
        }"
      >${escapeHtml(link.label)}</a>
    `;
  }).join('');

  const mobileLinks = NAV_LINKS.map((link) => {
    const isActive = currentPath === link.href;
    return `
      <a
        href="${link.href}"
        data-link
        class="block px-3 py-3 text-base font-medium rounded-lg ${
          isActive ? 'bg-indigo-50 text-indigo-800' : 'text-slate-700 hover:bg-slate-100'
        }"
      >${escapeHtml(link.label)}</a>
    `;
  }).join('');

  return `
    <header class="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <!-- Zone 1: Single clean brand wordmark -->
        <a href="/" data-link class="text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 flex items-center gap-2">
          <span class="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-indigo-900 text-white" aria-hidden="true">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" />
              <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
            </svg>
          </span>
          <span>SlotSure</span>
        </a>

        <!-- Zone 2: Concise single-line navigation links -->
        <nav aria-label="Primary navigation" class="hidden md:flex items-center gap-7">
          ${desktopLinks}
        </nav>

        <!-- Zone 3: Primary CTA & Mobile Menu Toggle -->
        <div class="flex items-center gap-3 shrink-0">
          <a
            href="/register"
            data-link
            class="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg ss-transition whitespace-nowrap shrink-0"
          >
            Start Free Trial
          </a>
          <button
            type="button"
            id="mobile-menu-toggle"
            aria-expanded="false"
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            class="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 ss-transition"
          >
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <!-- Mobile Drawer -->
      <div id="mobile-nav-drawer" class="hidden md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
        ${mobileLinks}
        <div class="pt-3 border-t border-slate-100">
          <a
            href="/register"
            data-link
            class="flex items-center justify-center w-full px-4 py-3 text-sm font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg ss-transition"
          >
            Start Free Trial
          </a>
        </div>
      </div>
    </header>
  `;
}

export function bindNavbarEvents() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav-drawer');
  if (!toggleBtn || !drawer) return;

  toggleBtn.addEventListener('click', () => {
    const isExpanded = toggleBtn.getAttribute('aria-expanded') === 'true';
    toggleBtn.setAttribute('aria-expanded', String(!isExpanded));
    toggleBtn.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
    drawer.classList.toggle('hidden', isExpanded);
  });
}

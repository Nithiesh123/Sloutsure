import {
  Bell,
  CalendarCheck,
  Check,
  ChevronDown,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  Search,
  Users,
  createIcons,
} from 'lucide';
import { bindNavbarEvents, renderNavbar } from './components/navbar.js';
import { renderFooter } from './components/footer.js';
import { destroyPreviewCharts } from './components/dashboardPreview.js';
import { bindHomePageEvents, renderHomePage } from './pages/homePage.js';
import { renderFeaturesPage } from './pages/featuresPage.js';
import { bindPricingPageEvents, renderPricingPage } from './pages/pricingPage.js';
import { renderAboutPage } from './pages/aboutPage.js';
import { bindContactPageEvents, renderContactPage } from './pages/contactPage.js';
import {
  bindForgotPasswordEvents,
  bindLoginPageEvents,
  bindRegisterPageEvents,
  renderForgotPasswordPage,
  renderLoginPage,
  renderRegisterPage,
} from './pages/authPages.js';
import { renderPrivacyPage, renderTermsPage } from './pages/legalPages.js';

function hydrateIcons() {
  createIcons({
    icons: {
      Bell,
      CalendarCheck,
      Check,
      ChevronDown,
      LayoutDashboard,
      Menu,
      PanelLeftClose,
      Search,
      Users,
    },
  });
}

const ROUTES = {
  '/': {
    title: 'SlotSure — Your Business. Your Bookings. All Under Control.',
    render: () => renderHomePage(),
    bind: () => bindHomePageEvents(hydrateIcons),
  },
  '/features': {
    title: 'Features — SlotSure',
    render: () => renderFeaturesPage(),
    bind: null,
  },
  '/pricing': {
    title: 'Pricing (INR) — SlotSure',
    render: () => renderPricingPage(),
    bind: () => bindPricingPageEvents(hydrateIcons),
  },
  '/about': {
    title: 'About — SlotSure',
    render: () => renderAboutPage(),
    bind: null,
  },
  '/contact': {
    title: 'Contact — SlotSure',
    render: () => renderContactPage(),
    bind: () => bindContactPageEvents(),
  },
  '/login': {
    title: 'Sign In — SlotSure',
    render: () => renderLoginPage(),
    bind: () => bindLoginPageEvents(),
  },
  '/register': {
    title: 'Start Free Trial — SlotSure',
    render: (params) => renderRegisterPage(params),
    bind: () => bindRegisterPageEvents(),
  },
  '/forgot-password': {
    title: 'Forgot Password — SlotSure',
    render: () => renderForgotPasswordPage(),
    bind: () => bindForgotPasswordEvents(),
  },
  '/terms': {
    title: 'Terms and Conditions — SlotSure',
    render: () => renderTermsPage(),
    bind: null,
  },
  '/privacy': {
    title: 'Privacy Policy — SlotSure',
    render: () => renderPrivacyPage(),
    bind: null,
  },
};

function renderNotFoundPage() {
  return `
    <section class="py-20 bg-[#F8FAFC] flex-1">
      <div class="max-w-lg mx-auto px-4 text-center space-y-4">
        <p class="text-xs font-mono-tabular font-semibold text-indigo-700">404</p>
        <h1 class="text-3xl font-bold text-slate-900">Page not found</h1>
        <p class="text-sm text-slate-600">The page you requested does not exist on SlotSure.</p>
        <div class="pt-2">
          <a href="/" data-link class="inline-flex px-5 py-2.5 text-sm font-semibold text-white bg-indigo-800 hover:bg-indigo-900 rounded-lg ss-transition">
            Return Home
          </a>
        </div>
      </div>
    </section>
  `;
}

function renderRoute() {
  const appEl = document.getElementById('app');
  if (!appEl) return;

  destroyPreviewCharts();

  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const queryParams = new URLSearchParams(window.location.search);
  const route = ROUTES[pathname];

  document.title = route ? route.title : 'Page Not Found — SlotSure';

  const mainHtml = route ? route.render(queryParams) : renderNotFoundPage();

  appEl.innerHTML = `
    ${renderNavbar(pathname)}
    <main id="main-content" tabindex="-1" class="flex-1 flex flex-col focus:outline-none">
      ${mainHtml}
    </main>
    ${renderFooter()}
  `;

  bindNavbarEvents();
  if (route && typeof route.bind === 'function') {
    route.bind();
  }
  hydrateIcons();
}

export function navigate(url) {
  window.history.pushState({}, '', url);
  renderRoute();
  window.scrollTo({ top: 0, behavior: 'auto' });
}

document.addEventListener('click', (e) => {
  const anchor = e.target.closest('a[data-link]');
  if (!anchor) return;
  const href = anchor.getAttribute('href');
  if (!href || href.startsWith('http') || href.startsWith('mailto:')) return;
  e.preventDefault();
  navigate(href);
});

window.addEventListener('popstate', () => {
  renderRoute();
});

renderRoute();

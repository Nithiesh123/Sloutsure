import { Chart, registerables } from 'chart.js';
import {
  PREVIEW_BOOKINGS,
  PREVIEW_CUSTOMERS,
  PREVIEW_DASHBOARD_DATA,
} from '../data/siteData.js';
import { formatInr } from '../utils/formatters.js';
import { escapeHtml } from '../utils/dom.js';

Chart.register(...registerables);

let revenueChartInstance = null;
let bookingsChartInstance = null;

export function destroyPreviewCharts() {
  if (revenueChartInstance) {
    revenueChartInstance.destroy();
    revenueChartInstance = null;
  }
  if (bookingsChartInstance) {
    bookingsChartInstance.destroy();
    bookingsChartInstance = null;
  }
}

export function renderDashboardPreview() {
  return `
    <div id="dashboard-preview-root" class="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
      <!-- Preview Context Bar -->
      <div class="px-4 sm:px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
          <span class="font-semibold text-slate-900 whitespace-nowrap">Interactive Product Preview</span>
          <span aria-hidden="true" class="hidden sm:inline">·</span>
          <span class="whitespace-nowrap">Aura Hair &amp; Studio (Bengaluru)</span>
          <span aria-hidden="true" class="hidden sm:inline">·</span>
          <span class="font-mono-tabular whitespace-nowrap">INR (₹) · IST</span>
        </div>
        <div class="text-xs text-slate-500 hidden md:block">
          Use sidebar tabs, search, and timeframe filters to explore
        </div>
      </div>

      <div class="flex flex-col md:flex-row min-h-[540px] relative">
        <!-- Dark Collapsible Sidebar (horizontal bar on mobile, vertical sidebar on md+) -->
        <aside
          id="preview-sidebar"
          class="w-full md:w-56 bg-[#0F172A] text-slate-300 flex-shrink-0 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800 transition-all duration-200"
        >
          <div class="p-3 sm:p-4 space-y-3 md:space-y-6">
            <div class="flex items-center justify-between">
              <span class="text-sm font-bold text-white tracking-tight preview-sidebar-label">Aura Studio</span>
              <button
                type="button"
                id="preview-sidebar-toggle"
                aria-label="Toggle preview sidebar"
                aria-expanded="true"
                class="hidden md:inline-flex p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 ss-transition"
              >
                <i data-lucide="panel-left-close" class="w-4 h-4"></i>
              </button>
            </div>

            <nav aria-label="Preview workspace navigation" class="flex md:flex-col gap-1 overflow-x-auto">
              <button
                type="button"
                data-preview-tab="overview"
                class="preview-nav-btn flex-1 md:flex-none md:w-full flex items-center justify-center md:justify-start gap-2.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg bg-indigo-600 text-white text-left ss-transition whitespace-nowrap"
              >
                <i data-lucide="layout-dashboard" class="w-4 h-4 shrink-0"></i>
                <span class="preview-sidebar-label">Overview</span>
              </button>
              <button
                type="button"
                data-preview-tab="bookings"
                class="preview-nav-btn flex-1 md:flex-none md:w-full flex items-center justify-center md:justify-start gap-2.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-left ss-transition whitespace-nowrap"
              >
                <i data-lucide="calendar-check" class="w-4 h-4 shrink-0"></i>
                <span class="preview-sidebar-label">Bookings</span>
              </button>
              <button
                type="button"
                data-preview-tab="customers"
                class="preview-nav-btn flex-1 md:flex-none md:w-full flex items-center justify-center md:justify-start gap-2.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-left ss-transition whitespace-nowrap"
              >
                <i data-lucide="users" class="w-4 h-4 shrink-0"></i>
                <span class="preview-sidebar-label">Customers</span>
              </button>
            </nav>
          </div>

          <div class="hidden md:block p-4 border-t border-slate-800 text-xs text-slate-400 preview-sidebar-label">
            <p class="font-medium text-slate-200">Growth Plan · Active</p>
            <p class="mt-0.5">slotsure.com/book/aura</p>
          </div>
        </aside>

        <!-- Workspace Main Area -->
        <div class="flex-1 min-w-0 bg-[#F8FAFC] flex flex-col">
          <!-- Workspace Topbar -->
          <div class="bg-white border-b border-slate-200 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <div class="relative flex-1 min-w-[180px] max-w-xs">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"></i>
              <input
                id="preview-search-input"
                type="search"
                aria-label="Search preview bookings or customers"
                placeholder="Search customer or service..."
                class="w-full pl-9 pr-3 py-1.5 text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-600 focus:outline-none"
              />
            </div>

            <div class="flex items-center gap-2.5 relative">
              <!-- Notifications Dropdown -->
              <div class="relative">
                <button
                  type="button"
                  id="preview-notif-btn"
                  aria-expanded="false"
                  aria-label="Toggle preview notifications"
                  class="relative p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 ss-transition"
                >
                  <i data-lucide="bell" class="w-4 h-4"></i>
                </button>
                <div
                  id="preview-notif-menu"
                  class="hidden absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-lg p-3 z-20 text-left"
                >
                  <p class="text-xs font-semibold text-slate-900 pb-2 border-b border-slate-100">Recent Workspace Alerts</p>
                  <ul class="divide-y divide-slate-100 text-xs">
                    <li class="py-2.5 text-slate-700">Razorpay deposit ₹600 received from Meera K.</li>
                    <li class="py-2.5 text-slate-700">New booking BK-4824 confirmed for 04:15 PM IST.</li>
                  </ul>
                </div>
              </div>

              <!-- Profile Dropdown -->
              <div class="relative">
                <button
                  type="button"
                  id="preview-profile-btn"
                  aria-expanded="false"
                  class="flex items-center gap-2 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 ss-transition"
                >
                  <span class="w-6 h-6 rounded-md bg-indigo-800 text-white inline-flex items-center justify-center font-semibold">AD</span>
                  <span class="hidden sm:inline">Ananya D.</span>
                  <i data-lucide="chevron-down" class="w-3.5 h-3.5 text-slate-400"></i>
                </button>
                <div
                  id="preview-profile-menu"
                  class="hidden absolute right-0 mt-2 w-52 bg-white border border-slate-200 rounded-xl shadow-lg p-2 z-20 text-xs"
                >
                  <div class="px-3 py-2 border-b border-slate-100">
                    <p class="font-semibold text-slate-900">Ananya Deshmukh</p>
                    <p class="text-slate-500">Owner · Aura Studio</p>
                  </div>
                  <a href="/register" data-link class="block px-3 py-2 rounded-md text-indigo-700 font-medium hover:bg-indigo-50 mt-1">
                    Create Your Own Workspace
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- Active Panel Viewport -->
          <div class="p-4 sm:p-5 space-y-5 flex-1">
            <!-- Range Filter Bar -->
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 id="preview-panel-heading" class="text-base font-bold text-slate-900">Business Overview</h3>
                <p id="preview-range-caption" class="text-xs text-slate-500">Today · 6 Dec · Asia/Kolkata</p>
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <div role="group" aria-label="Timeframe filter" class="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
                  <button type="button" data-range="today" class="preview-range-btn px-3 py-1.5 text-xs font-semibold rounded-md bg-white text-slate-900 shadow-xs whitespace-nowrap">Today</button>
                  <button type="button" data-range="week" class="preview-range-btn px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 whitespace-nowrap">This Week</button>
                  <button type="button" data-range="month" class="preview-range-btn px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 whitespace-nowrap">This Month</button>
                  <button type="button" data-range="custom" class="preview-range-btn px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 whitespace-nowrap">Custom</button>
                </div>
                <div id="preview-custom-dates" class="hidden flex items-center gap-1.5 text-xs">
                  <input id="preview-date-from" type="date" aria-label="Custom start date" value="2026-11-25" class="px-2 py-1 border border-slate-300 rounded-md bg-white text-slate-800" />
                  <span class="text-slate-400">to</span>
                  <input id="preview-date-to" type="date" aria-label="Custom end date" value="2026-12-06" class="px-2 py-1 border border-slate-300 rounded-md bg-white text-slate-800" />
                </div>
              </div>
            </div>

            <!-- Overview Panel -->
            <div id="preview-panel-overview" class="space-y-5">
              <!-- 6 KPI Cards -->
              <div id="preview-kpi-grid" class="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3"></div>

              <!-- 2 Real Chart.js Charts -->
              <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div class="bg-white border border-slate-200 rounded-xl p-4">
                  <div class="flex items-center justify-between mb-3">
                    <h4 class="text-sm font-semibold text-slate-900">Revenue Trend (₹)</h4>
                    <span class="text-xs text-slate-500">Sample INR ledger</span>
                  </div>
                  <div class="h-48 relative">
                    <canvas id="preview-revenue-chart" data-testid="preview-revenue-chart"></canvas>
                  </div>
                </div>
                <div class="bg-white border border-slate-200 rounded-xl p-4">
                  <div class="flex items-center justify-between mb-3">
                    <h4 class="text-sm font-semibold text-slate-900">Booking Activity</h4>
                    <span class="text-xs text-slate-500">Confirmed appointments</span>
                  </div>
                  <div class="h-48 relative">
                    <canvas id="preview-bookings-chart" data-testid="preview-bookings-chart"></canvas>
                  </div>
                </div>
              </div>
            </div>

            <!-- Bookings Table Panel -->
            <div id="preview-panel-bookings" class="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div class="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <h4 class="text-sm font-semibold text-slate-900">Upcoming &amp; Recent Appointments</h4>
                <span id="preview-bookings-count" class="text-xs text-slate-500 tabular-nums">5 records</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                  <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <tr>
                      <th class="px-4 py-2.5 font-medium">Booking</th>
                      <th class="px-4 py-2.5 font-medium">Customer</th>
                      <th class="px-4 py-2.5 font-medium">Service</th>
                      <th class="px-4 py-2.5 font-medium">Time</th>
                      <th class="px-4 py-2.5 font-medium text-right">Amount</th>
                      <th class="px-4 py-2.5 font-medium">Status</th>
                    </tr>
                  </thead>
                  <tbody id="preview-bookings-tbody" class="divide-y divide-slate-100"></tbody>
                </table>
              </div>
            </div>

            <!-- Customers Panel -->
            <div id="preview-panel-customers" class="hidden bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div class="px-4 py-3 border-b border-slate-200 flex items-center justify-between">
                <h4 class="text-sm font-semibold text-slate-900">Customer CRM Directory</h4>
                <span class="text-xs text-slate-500">Lifetime INR spend</span>
              </div>
              <div class="overflow-x-auto">
                <table class="w-full text-left text-xs">
                  <thead class="bg-slate-50 text-slate-500 border-b border-slate-200">
                    <tr>
                      <th class="px-4 py-2.5 font-medium">Customer</th>
                      <th class="px-4 py-2.5 font-medium">Phone</th>
                      <th class="px-4 py-2.5 font-medium text-right">Bookings</th>
                      <th class="px-4 py-2.5 font-medium text-right">Total Spend</th>
                      <th class="px-4 py-2.5 font-medium">Last Visit</th>
                    </tr>
                  </thead>
                  <tbody id="preview-customers-tbody" class="divide-y divide-slate-100"></tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function initDashboardPreview() {
  const root = document.getElementById('dashboard-preview-root');
  if (!root) return;

  let currentRange = 'today';
  let currentTab = 'overview';
  let searchQuery = '';

  const renderKpis = (rangeKey) => {
    const dataset = PREVIEW_DASHBOARD_DATA[rangeKey];
    const kpiGrid = document.getElementById('preview-kpi-grid');
    const caption = document.getElementById('preview-range-caption');
    if (!kpiGrid || !dataset) return;

    if (caption) {
      if (rangeKey === 'custom') {
        const fromEl = document.getElementById('preview-date-from');
        const toEl = document.getElementById('preview-date-to');
        caption.textContent = `${fromEl?.value || '2026-11-25'} to ${toEl?.value || '2026-12-06'} · Asia/Kolkata`;
      } else {
        caption.textContent = `${dataset.label} · Asia/Kolkata`;
      }
    }

    const cards = [
      { label: 'Total Bookings', value: String(dataset.kpis.totalBookings) },
      { label: "Today's Bookings", value: String(dataset.kpis.todayBookings) },
      { label: 'Pending Bookings', value: String(dataset.kpis.pendingBookings) },
      { label: 'Completed Bookings', value: String(dataset.kpis.completedBookings) },
      { label: 'Monthly Revenue', value: formatInr(dataset.kpis.monthlyRevenue) },
      { label: 'Outstanding Payments', value: formatInr(dataset.kpis.outstandingPayments) },
    ];

    kpiGrid.innerHTML = cards
      .map(
        (card) => `
          <div class="bg-white border border-slate-200 rounded-lg p-3">
            <p class="text-[11px] font-medium text-slate-500 leading-tight">${escapeHtml(card.label)}</p>
            <p class="mt-1.5 text-base font-bold text-slate-900 font-mono-tabular">${escapeHtml(card.value)}</p>
          </div>
        `
      )
      .join('');
  };

  const renderCharts = (rangeKey) => {
    const dataset = PREVIEW_DASHBOARD_DATA[rangeKey];
    const revCanvas = document.getElementById('preview-revenue-chart');
    const bookCanvas = document.getElementById('preview-bookings-chart');
    if (!dataset || !revCanvas || !bookCanvas) return;

    destroyPreviewCharts();

    revenueChartInstance = new Chart(revCanvas, {
      type: 'bar',
      data: {
        labels: dataset.chartLabels,
        datasets: [
          {
            label: 'Revenue (₹)',
            data: dataset.revenueSeries,
            backgroundColor: '#3730A3',
            borderRadius: 6,
            maxBarThickness: 28,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#64748B', font: { size: 11 } } },
          y: {
            border: { display: false },
            grid: { color: '#F1F5F9' },
            ticks: {
              color: '#64748B',
              font: { size: 11 },
              callback: (v) => `₹${Number(v).toLocaleString('en-IN')}`,
            },
          },
        },
      },
    });

    bookingsChartInstance = new Chart(bookCanvas, {
      type: 'line',
      data: {
        labels: dataset.chartLabels,
        datasets: [
          {
            label: 'Bookings',
            data: dataset.bookingsSeries,
            borderColor: '#7C3AED',
            backgroundColor: 'rgba(124, 58, 237, 0.08)',
            borderWidth: 2,
            fill: true,
            tension: 0.35,
            pointRadius: 3,
            pointBackgroundColor: '#7C3AED',
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, ticks: { color: '#64748B', font: { size: 11 } } },
          y: {
            border: { display: false },
            grid: { color: '#F1F5F9' },
            ticks: { color: '#64748B', font: { size: 11 }, precision: 0 },
          },
        },
      },
    });
  };

  const renderTables = () => {
    const q = searchQuery.trim().toLowerCase();
    const filteredBookings = PREVIEW_BOOKINGS.filter(
      (b) =>
        !q ||
        b.customer.toLowerCase().includes(q) ||
        b.service.toLowerCase().includes(q) ||
        b.id.toLowerCase().includes(q)
    );

    const bookingsBody = document.getElementById('preview-bookings-tbody');
    const bookingsCount = document.getElementById('preview-bookings-count');
    if (bookingsCount) {
      bookingsCount.textContent = `${filteredBookings.length} record${filteredBookings.length === 1 ? '' : 's'}`;
    }
    if (bookingsBody) {
      bookingsBody.innerHTML = filteredBookings.length
        ? filteredBookings
            .map(
              (b) => `
              <tr class="hover:bg-slate-50/80">
                <td class="px-4 py-2.5 font-mono-tabular text-slate-600">${escapeHtml(b.id)}</td>
                <td class="px-4 py-2.5 font-medium text-slate-900">${escapeHtml(b.customer)}</td>
                <td class="px-4 py-2.5 text-slate-600">${escapeHtml(b.service)}</td>
                <td class="px-4 py-2.5 font-mono-tabular text-slate-600 whitespace-nowrap">${escapeHtml(b.time)}</td>
                <td class="px-4 py-2.5 font-mono-tabular text-right text-slate-900">${escapeHtml(formatInr(b.amount))}</td>
                <td class="px-4 py-2.5 font-medium ${
                  b.status === 'Completed'
                    ? 'text-emerald-700'
                    : b.status === 'Confirmed'
                      ? 'text-indigo-700'
                      : 'text-amber-700'
                }">${escapeHtml(b.status)}</td>
              </tr>
            `
            )
            .join('')
        : `<tr><td colspan="6" class="px-4 py-6 text-center text-slate-500">No matching bookings for "${escapeHtml(searchQuery)}".</td></tr>`;
    }

    const filteredCustomers = PREVIEW_CUSTOMERS.filter(
      (c) => !q || c.name.toLowerCase().includes(q) || c.phone.includes(q)
    );
    const customersBody = document.getElementById('preview-customers-tbody');
    if (customersBody) {
      customersBody.innerHTML = filteredCustomers.length
        ? filteredCustomers
            .map(
              (c) => `
              <tr class="hover:bg-slate-50/80">
                <td class="px-4 py-2.5 font-medium text-slate-900">${escapeHtml(c.name)}</td>
                <td class="px-4 py-2.5 font-mono-tabular text-slate-600">${escapeHtml(c.phone)}</td>
                <td class="px-4 py-2.5 font-mono-tabular text-right text-slate-700">${c.bookings}</td>
                <td class="px-4 py-2.5 font-mono-tabular text-right font-semibold text-slate-900">${escapeHtml(formatInr(c.spent))}</td>
                <td class="px-4 py-2.5 text-slate-600">${escapeHtml(c.lastVisit)}</td>
              </tr>
            `
            )
            .join('')
        : `<tr><td colspan="5" class="px-4 py-6 text-center text-slate-500">No matching customers.</td></tr>`;
    }
  };

  renderKpis(currentRange);
  renderCharts(currentRange);
  renderTables();

  const customDatesEl = document.getElementById('preview-custom-dates');
  const dateFromEl = document.getElementById('preview-date-from');
  const dateToEl = document.getElementById('preview-date-to');

  root.querySelectorAll('.preview-range-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentRange = btn.getAttribute('data-range') || 'today';
      root.querySelectorAll('.preview-range-btn').forEach((b) => {
        const active = b.getAttribute('data-range') === currentRange;
        b.className = active
          ? 'preview-range-btn px-3 py-1.5 text-xs font-semibold rounded-md bg-white text-slate-900 shadow-xs whitespace-nowrap'
          : 'preview-range-btn px-3 py-1.5 text-xs font-medium rounded-md text-slate-600 hover:text-slate-900 whitespace-nowrap';
      });
      if (customDatesEl) {
        customDatesEl.classList.toggle('hidden', currentRange !== 'custom');
      }
      renderKpis(currentRange);
      renderCharts(currentRange);
    });
  });

  [dateFromEl, dateToEl].forEach((input) => {
    if (input) {
      input.addEventListener('change', () => {
        if (currentRange === 'custom') renderKpis('custom');
      });
    }
  });

  const overviewPanel = document.getElementById('preview-panel-overview');
  const bookingsPanel = document.getElementById('preview-panel-bookings');
  const customersPanel = document.getElementById('preview-panel-customers');
  const headingEl = document.getElementById('preview-panel-heading');

  root.querySelectorAll('.preview-nav-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentTab = btn.getAttribute('data-preview-tab') || 'overview';
      root.querySelectorAll('.preview-nav-btn').forEach((b) => {
        const active = b.getAttribute('data-preview-tab') === currentTab;
        b.className = active
          ? 'preview-nav-btn flex-1 md:flex-none md:w-full flex items-center justify-center md:justify-start gap-2.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg bg-indigo-600 text-white text-left ss-transition whitespace-nowrap'
          : 'preview-nav-btn flex-1 md:flex-none md:w-full flex items-center justify-center md:justify-start gap-2.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 text-left ss-transition whitespace-nowrap';
      });

      if (currentTab === 'overview') {
        headingEl.textContent = 'Business Overview';
        overviewPanel.classList.remove('hidden');
        bookingsPanel.classList.remove('hidden');
        customersPanel.classList.add('hidden');
      } else if (currentTab === 'bookings') {
        headingEl.textContent = 'Appointment Schedule';
        overviewPanel.classList.add('hidden');
        bookingsPanel.classList.remove('hidden');
        customersPanel.classList.add('hidden');
      } else {
        headingEl.textContent = 'Customer CRM';
        overviewPanel.classList.add('hidden');
        bookingsPanel.classList.add('hidden');
        customersPanel.classList.remove('hidden');
      }
    });
  });

  const sidebar = document.getElementById('preview-sidebar');
  const sidebarToggle = document.getElementById('preview-sidebar-toggle');
  if (sidebar && sidebarToggle) {
    sidebarToggle.addEventListener('click', () => {
      const collapsed = sidebar.classList.contains('md:w-16');
      sidebar.classList.toggle('md:w-56', collapsed);
      sidebar.classList.toggle('md:w-16', !collapsed);
      sidebarToggle.setAttribute('aria-expanded', String(collapsed));
      sidebar.querySelectorAll('.preview-sidebar-label').forEach((el) => {
        el.classList.toggle('md:hidden', !collapsed);
      });
    });
  }

  const searchInput = document.getElementById('preview-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value || '';
      renderTables();
    });
  }

  const notifBtn = document.getElementById('preview-notif-btn');
  const notifMenu = document.getElementById('preview-notif-menu');
  const profileBtn = document.getElementById('preview-profile-btn');
  const profileMenu = document.getElementById('preview-profile-menu');

  if (notifBtn && notifMenu) {
    notifBtn.addEventListener('click', () => {
      const open = !notifMenu.classList.contains('hidden');
      notifMenu.classList.toggle('hidden', open);
      notifBtn.setAttribute('aria-expanded', String(!open));
      if (profileMenu) profileMenu.classList.add('hidden');
    });
  }

  if (profileBtn && profileMenu) {
    profileBtn.addEventListener('click', () => {
      const open = !profileMenu.classList.contains('hidden');
      profileMenu.classList.toggle('hidden', open);
      profileBtn.setAttribute('aria-expanded', String(!open));
      if (notifMenu) notifMenu.classList.add('hidden');
    });
  }
}

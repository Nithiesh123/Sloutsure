/**
 * Structured content and sample preview datasets for SlotSure Phase 1 public site.
 */

export const BUSINESS_CATEGORIES = [
  'Beauty Salon & Spa',
  'Tuition & Coaching Centre',
  'Fitness Trainer & Studio',
  'Photography Studio',
  'Consultant & Advisory',
  'Repair & Maintenance',
];

export const PRICING_PLANS = [
  {
    code: 'starter',
    name: 'Starter',
    audience: 'For solo practitioners and single-chair studios',
    monthlyInr: 299,
    trialDays: 7,
    featured: false,
    limits: [
      '1 business location',
      '1 staff calendar',
      'Basic appointment management',
      'Customer database & booking history',
      'Basic revenue & booking analytics',
      'Razorpay booking payment links',
    ],
  },
  {
    code: 'growth',
    name: 'Growth',
    audience: 'For growing salons, academies, and multi-trainer studios',
    monthlyInr: 599,
    trialDays: 0,
    featured: true,
    limits: [
      'Everything in Starter',
      'Up to 10 staff accounts with role permissions',
      'Automated email appointment reminders',
      'Detailed payment & deposit reports',
      'Advanced cohort & service analytics',
      'WhatsApp notification integration ready',
    ],
  },
  {
    code: 'business',
    name: 'Business',
    audience: 'For multi-branch service brands and high-volume teams',
    monthlyInr: 1199,
    trialDays: 0,
    featured: false,
    limits: [
      'Everything in Growth',
      'Multiple business locations',
      'Unlimited staff schedules',
      'Custom booking page branding',
      'Advanced financial & staff utilisation reports',
      'Priority onboarding & support',
    ],
  },
];

export const COMPARISON_ROWS = [
  { feature: 'Business Locations', starter: '1 location', growth: '1 location', business: 'Up to 5 locations' },
  { feature: 'Staff Accounts & Schedules', starter: '1 account', growth: 'Up to 10 accounts', business: 'Unlimited' },
  { feature: '7-Day Free Trial', starter: 'Included', growth: '—', business: '—' },
  { feature: 'Public Booking Page (slotsure.com/book/...)', starter: 'Standard', growth: 'Standard', business: 'Custom Branded' },
  { feature: 'Double-Booking Slot Lock', starter: 'Included', growth: 'Included', business: 'Included' },
  { feature: 'Customer CRM & CSV Export', starter: 'Included', growth: 'Included', business: 'Included' },
  { feature: 'Razorpay Deposits & Refunds', starter: 'Included', growth: 'Included', business: 'Included' },
  { feature: 'Automated Email Reminders', starter: '—', growth: 'Included', business: 'Included' },
  { feature: 'Payment & GST Summary Reports', starter: 'Basic', growth: 'Payment Reports', business: 'Advanced Reports' },
  { feature: 'Priority Support', starter: 'Email', growth: 'Email & Chat', business: 'Priority SLA' },
];

export const INDUSTRIES = [
  {
    title: 'Beauty Salons & Aesthetics',
    description: 'Manage stylist chairs, service durations, bridal deposits, and repeat visit reminders without phone tag.',
    exampleUrl: 'slotsure.com/book/aura-hair-koramangala',
    image: '/src/assets/images/salon_studio_india_1796577635893.jpg',
    alt: 'Modern Indian beauty salon studio with warm oak styling stations',
  },
  {
    title: 'Fitness Trainers & Studios',
    description: 'Schedule 1-on-1 personal training sessions, batch classes, and monthly package renewals in IST.',
    exampleUrl: 'slotsure.com/book/forma-pt-indiranagar',
    image: '/src/assets/images/fitness_coaching_studio_1796577636728.jpg',
    alt: 'Personal fitness training studio with kettlebells and natural light',
  },
  {
    title: 'Photography Studios',
    description: 'Collect advance booking retainers for portrait, maternity, and product shoots while blocking studio hours.',
    exampleUrl: 'slotsure.com/book/katha-frames-mumbai',
    image: '/src/assets/images/photography_studio_workspace_1796577637221.jpg',
    alt: 'Commercial photography studio workspace with softbox lighting',
  },
  {
    title: 'Tuition & Coaching Centres',
    description: 'Organise doubt-clearing slots, parent consultations, and batch fee tracking with automated reminders.',
    exampleUrl: 'slotsure.com/book/vidya-stem-pune',
    image: '/src/assets/images/tuition_learning_center_1796577637555.jpg',
    alt: 'Academic coaching centre classroom in India with study desks',
  },
];

export const CORE_FEATURES = [
  {
    number: '01',
    title: 'Conflict-Free Appointment Scheduling',
    summary: 'Real-time staff availability, holiday overrides, buffer times, and server-side slot locking prevent double bookings.',
    outcome: 'Eliminates manual calendar clashes across chairs, rooms, and trainers.',
  },
  {
    number: '02',
    title: 'Dual-Flow Razorpay Payments in INR',
    summary: 'Separate SaaS billing from customer appointment deposits. Customers pay your business settlement account directly via UPI, cards, or netbanking.',
    outcome: 'Cuts last-minute no-shows by collecting partial deposits or full fees upfront.',
  },
  {
    number: '03',
    title: 'Isolated Multi-Tenant Workspaces',
    summary: 'Every business gets a dedicated tenant workspace, custom booking slug, and strict backend role enforcement for Owners, Managers, and Staff.',
    outcome: 'Staff see only assigned appointments; internal customer notes stay protected.',
  },
  {
    number: '04',
    title: 'Customer CRM & Lifetime Spend Ledger',
    summary: 'Track total bookings, total ₹ spend, past visits, upcoming slots, and export clean CSV lists for tax or retention reviews.',
    outcome: 'Turns one-time walk-ins into predictable repeat clientele.',
  },
  {
    number: '05',
    title: 'Automated Email & WhatsApp Alerts',
    summary: 'Send verified booking confirmations, 24-hour reminders, cancellation updates, and payment receipts only after provider delivery confirmation.',
    outcome: 'Keeps both your front desk and customers aligned on Asia/Kolkata timings.',
  },
  {
    number: '06',
    title: 'Real-Time Business Analytics',
    summary: 'Monitor completed bookings, pending deposits, staff utilisation, and monthly ₹ revenue across Today, This Week, Month, and Custom ranges.',
    outcome: 'Clear cashflow visibility without stitching together spreadsheets.',
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: 'Step 01',
    title: 'Create your business workspace',
    description: 'Register with your business name and category to claim your public link (slotsure.com/book/your-name), starting with a 7-day free trial on the Starter ₹299 plan.',
  },
  {
    step: 'Step 02',
    title: 'Configure services, staff & hours',
    description: 'Set service prices in ₹, session durations, deposit rules, staff availability, and public holidays in Asia/Kolkata time.',
  },
  {
    step: 'Step 03',
    title: 'Share your link & collect deposits',
    description: 'Customers pick a service, preferred staff member, and live time slot, then confirm via Razorpay UPI or card payment.',
  },
  {
    step: 'Step 04',
    title: 'Track revenue & repeat visits',
    description: 'Manage check-ins, reschedules, refunds, and customer history from one clean dashboard.',
  },
];

export const DEMO_TESTIMONIALS = [
  {
    quote: 'Moving from WhatsApp messages and paper registers to deposit-backed slots cut our weekend no-shows by more than half within six weeks.',
    name: 'Ananya Deshmukh',
    role: 'Founder, Aura Hair & Skin Studio',
    city: 'Bengaluru',
    metric: '58% fewer no-shows in 45 days',
  },
  {
    quote: 'Parents book 1-on-1 counselling slots online and receive instant INR payment receipts without our admin team chasing screenshots.',
    name: 'Raghavendra Kulkarni',
    role: 'Director, Vidya STEM Academy',
    city: 'Pune',
    metric: '12+ hours saved weekly',
  },
  {
    quote: 'Having separate staff logins means my trainers check their own morning schedules while financial reports stay restricted to management.',
    name: 'Vikramaditya Nair',
    role: 'Head Coach, Forma Strength Collective',
    city: 'Kochi',
    metric: '4 trainers managed in 1 workspace',
  },
];

export const FAQ_ITEMS = [
  {
    question: 'How does the 7-day free trial work?',
    answer: 'The 7-day free trial is exclusively available on the Starter plan (₹299/month). You can configure services, test booking links, and explore analytics before activating billing. Growth (₹599/month) and Business (₹1,199/month) plans start directly on paid billing, and you can upgrade anytime.',
  },
  {
    question: 'Do customer booking payments go to SlotSure or directly to my business?',
    answer: 'SlotSure separates SaaS subscription billing from customer appointment payments. Customer deposits and full payments are routed to your business merchant settlement configuration, never pooled into a personal SaaS account.',
  },
  {
    question: 'How does SlotSure prevent double bookings?',
    answer: 'When two customers try to reserve the same staff member and time slot simultaneously, the backend validates real-time availability and enforces slot locking at the database level so only one booking succeeds.',
  },
  {
    question: 'Are all prices and schedules configured for India?',
    answer: 'Yes. SlotSure uses Indian Rupees (INR ₹) with Indian numbering format across pricing, deposits, invoices, and reports, and defaults to Asia/Kolkata (IST) for all slot calculations and reminders.',
  },
  {
    question: 'Can my staff access the dashboard without seeing all business revenue?',
    answer: 'Yes. Role-based access control separates Owner, Manager, Staff, and Customer permissions on the backend. Staff members only see their assigned schedule and permitted client details.',
  },
  {
    question: 'Can I upgrade or downgrade my plan later?',
    answer: 'You can switch between Starter (₹299/mo), Growth (₹599/mo), and Business (₹1,199/mo) or change between monthly and annual billing directly from your workspace billing settings.',
  },
];

/**
 * Interactive Preview Dataset for Home Page Product Dashboard Preview.
 * Clearly labelled as sample preview data in UI.
 */
export const PREVIEW_DASHBOARD_DATA = {
  today: {
    label: 'Today · 6 Dec',
    kpis: {
      totalBookings: 18,
      todayBookings: 18,
      pendingBookings: 3,
      completedBookings: 11,
      monthlyRevenue: 24850,
      outstandingPayments: 3200,
    },
    chartLabels: ['9 AM', '11 AM', '1 PM', '3 PM', '5 PM', '7 PM'],
    revenueSeries: [3200, 4800, 2900, 5150, 5600, 3200],
    bookingsSeries: [2, 4, 2, 4, 4, 2],
  },
  week: {
    label: 'This Week',
    kpis: {
      totalBookings: 94,
      todayBookings: 18,
      pendingBookings: 9,
      completedBookings: 78,
      monthlyRevenue: 118400,
      outstandingPayments: 8900,
    },
    chartLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    revenueSeries: [12400, 14800, 13200, 16900, 19500, 24100, 17500],
    bookingsSeries: [10, 12, 11, 14, 16, 19, 12],
  },
  month: {
    label: 'This Month',
    kpis: {
      totalBookings: 382,
      todayBookings: 18,
      pendingBookings: 14,
      completedBookings: 341,
      monthlyRevenue: 462800,
      outstandingPayments: 18450,
    },
    chartLabels: ['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'],
    revenueSeries: [104200, 116500, 123700, 118400],
    bookingsSeries: [86, 95, 107, 94],
  },
  custom: {
    label: 'Custom Range',
    kpis: {
      totalBookings: 148,
      todayBookings: 18,
      pendingBookings: 7,
      completedBookings: 132,
      monthlyRevenue: 184600,
      outstandingPayments: 6400,
    },
    chartLabels: ['25 Nov', '28 Nov', '01 Dec', '03 Dec', '06 Dec'],
    revenueSeries: [31200, 38400, 35100, 41900, 38000],
    bookingsSeries: [25, 31, 28, 34, 30],
  },
};

export const PREVIEW_BOOKINGS = [
  {
    id: 'BK-4821',
    customer: 'Meera Krishnan',
    service: 'Keratin Hair Spa (60m)',
    staff: 'Ritu Verma',
    time: '10:30 AM IST',
    amount: 2400,
    depositPaid: 600,
    status: 'Confirmed',
  },
  {
    id: 'BK-4822',
    customer: 'Siddharth Rao',
    service: 'Personal Training Assessment',
    staff: 'Karthik M.',
    time: '12:00 PM IST',
    amount: 1500,
    depositPaid: 1500,
    status: 'Completed',
  },
  {
    id: 'BK-4823',
    customer: 'Neha Kapoor',
    service: 'Bridal Trial Consultation',
    staff: 'Ritu Verma',
    time: '02:30 PM IST',
    amount: 3500,
    depositPaid: 0,
    status: 'Pending',
  },
  {
    id: 'BK-4824',
    customer: 'Arjun Malhotra',
    service: 'Studio Portrait Session (90m)',
    staff: 'Devika Sen',
    time: '04:15 PM IST',
    amount: 5500,
    depositPaid: 2000,
    status: 'Confirmed',
  },
  {
    id: 'BK-4825',
    customer: 'Priya Subramanian',
    service: 'Physics Doubt Clearing (1-on-1)',
    staff: 'Prof. Iyer',
    time: '05:45 PM IST',
    amount: 950,
    depositPaid: 950,
    status: 'Completed',
  },
];

export const PREVIEW_CUSTOMERS = [
  { name: 'Meera Krishnan', phone: '+91 98450 21834', bookings: 12, spent: 28400, lastVisit: '02 Dec 2026' },
  { name: 'Arjun Malhotra', phone: '+91 99201 44712', bookings: 5, spent: 24500, lastVisit: '28 Nov 2026' },
  { name: 'Neha Kapoor', phone: '+91 98114 77320', bookings: 8, spent: 19200, lastVisit: '19 Nov 2026' },
  { name: 'Siddharth Rao', phone: '+91 97390 61209', bookings: 16, spent: 21600, lastVisit: '06 Dec 2026' },
];

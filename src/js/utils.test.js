import test from 'node:test';
import assert from 'node:assert/strict';
import { calculatePlanPrice, formatInr, slugifyBusinessName } from './utils/formatters.js';
import {
  validateContactForm,
  validateForgotPasswordForm,
  validateLoginForm,
  validateRegistrationForm,
} from './utils/validators.js';

test('formatInr formats Indian Rupees with en-IN grouping', () => {
  assert.equal(formatInr(299), '₹299');
  assert.equal(formatInr(1199), '₹1,199');
  assert.equal(formatInr(142500), '₹1,42,500');
});

test('calculatePlanPrice handles monthly and 20% annual discount', () => {
  const monthly = calculatePlanPrice(599, 'monthly');
  assert.equal(monthly.effectiveMonthly, 599);
  assert.equal(monthly.billedTotal, 599);
  assert.equal(monthly.savingsPerYear, 0);

  const annual = calculatePlanPrice(599, 'annual');
  assert.equal(annual.effectiveMonthly, 479);
  assert.equal(annual.billedTotal, 479 * 12);
  assert.equal(annual.savingsPerYear, 599 * 12 - 479 * 12);
});

test('slugifyBusinessName creates clean public booking slug', () => {
  assert.equal(slugifyBusinessName('Aura Hair & Skin Studio!'), 'aura-hair-skin-studio');
  assert.equal(slugifyBusinessName('  Vidya STEM   Academy '), 'vidya-stem-academy');
});

test('validateContactForm rejects invalid input and accepts valid Indian business inquiry', () => {
  const bad = validateContactForm({
    fullName: 'A',
    email: 'not-an-email',
    phone: '12345',
    category: '',
    message: 'hi',
  });
  assert.equal(bad.valid, false);
  assert.ok(bad.errors.fullName);
  assert.ok(bad.errors.email);
  assert.ok(bad.errors.phone);
  assert.ok(bad.errors.category);
  assert.ok(bad.errors.message);

  const good = validateContactForm({
    fullName: 'Aarav Sharma',
    email: 'aarav@studio.in',
    phone: '+91 9876543210',
    category: 'Beauty Salon & Spa',
    message: 'Looking for multi-chair booking with Razorpay deposit support.',
  });
  assert.equal(good.valid, true);
  assert.deepEqual(good.errors, {});
});

test('validateRegistrationForm checks password match, phone, and terms consent', () => {
  const mismatch = validateRegistrationForm({
    fullName: 'Ananya Deshmukh',
    email: 'ananya@aura.in',
    phone: '9845021834',
    businessName: 'Aura Studio',
    businessCategory: 'Beauty Salon & Spa',
    password: 'Password123',
    confirmPassword: 'Password999',
    acceptTerms: false,
  });
  assert.equal(mismatch.valid, false);
  assert.ok(mismatch.errors.confirmPassword);
  assert.ok(mismatch.errors.acceptTerms);

  const valid = validateRegistrationForm({
    fullName: 'Ananya Deshmukh',
    email: 'ananya@aura.in',
    phone: '9845021834',
    businessName: 'Aura Studio',
    businessCategory: 'Beauty Salon & Spa',
    password: 'Password123',
    confirmPassword: 'Password123',
    acceptTerms: true,
  });
  assert.equal(valid.valid, true);
});

import { PRICING_PLANS } from './data/siteData.js';

test('validateLoginForm and validateForgotPasswordForm validate email and password length', () => {
  assert.equal(validateLoginForm({ email: 'bad', password: '123' }).valid, false);
  assert.equal(validateLoginForm({ email: 'owner@slotsure.in', password: 'Password123' }).valid, true);
  assert.equal(validateForgotPasswordForm({ email: 'bad' }).valid, false);
  assert.equal(validateForgotPasswordForm({ email: 'owner@slotsure.in' }).valid, true);
});

test('free trial is enabled exclusively on Starter ₹299 plan', () => {
  const starter = PRICING_PLANS.find((p) => p.code === 'starter');
  const growth = PRICING_PLANS.find((p) => p.code === 'growth');
  const business = PRICING_PLANS.find((p) => p.code === 'business');

  assert.equal(starter?.monthlyInr, 299);
  assert.equal(starter?.trialDays, 7);
  assert.equal(growth?.monthlyInr, 599);
  assert.equal(growth?.trialDays, 0);
  assert.equal(business?.monthlyInr, 1199);
  assert.equal(business?.trialDays, 0);
});

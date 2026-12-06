/**
 * Pure form validation helpers for SlotSure public forms.
 * Returns { valid: boolean, errors: Record<string, string> }.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const INDIAN_PHONE_RE = /^(?:\+91[\s-]?)?[6-9]\d{9}$/;

export function normalizeIndianPhone(raw) {
  if (typeof raw !== 'string') return '';
  return raw.replace(/[\s()-]/g, '');
}

export function isValidEmail(email) {
  return typeof email === 'string' && EMAIL_RE.test(email.trim());
}

export function isValidIndianPhone(phone) {
  const normalized = normalizeIndianPhone(phone);
  return INDIAN_PHONE_RE.test(normalized);
}

export function validateContactForm(data = {}) {
  const errors = {};
  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidIndianPhone(data.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number (e.g. 9876543210).';
  }
  if (!data.category || !data.category.trim()) {
    errors.category = 'Please select your business category.';
  }
  if (!data.message || data.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateLoginForm(data = {}) {
  const errors = {};
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid work or personal email.';
  }
  if (!data.password || data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateRegistrationForm(data = {}) {
  const errors = {};
  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required.';
  }
  if (!isValidEmail(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!isValidIndianPhone(data.phone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!data.businessName || data.businessName.trim().length < 2) {
    errors.businessName = 'Business name is required to create your workspace.';
  }
  if (!data.businessCategory || !data.businessCategory.trim()) {
    errors.businessCategory = 'Please choose a business category.';
  }
  if (!data.password || data.password.length < 8) {
    errors.password = 'Password must be at least 8 characters long.';
  }
  if (data.confirmPassword !== data.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }
  if (!data.acceptTerms) {
    errors.acceptTerms = 'Please accept the Terms and Privacy Policy to continue.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

export function validateForgotPasswordForm(data = {}) {
  const errors = {};
  if (!isValidEmail(data.email)) {
    errors.email = 'Enter the email address associated with your SlotSure account.';
  }
  return { valid: Object.keys(errors).length === 0, errors };
}

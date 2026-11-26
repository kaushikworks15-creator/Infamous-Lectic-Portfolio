import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInquirySubmission,
  hasValidationErrors,
  validateContactForm,
} from './contactValidation';
import {
  filterProjectsByCategory,
  formatCurrency,
  formatSlideCounter,
  getWrappedCarouselIndex,
} from './portfolioFilter';
import { STUDIO_CONFIG } from '../data/studioContent';

test('validateContactForm rejects empty fields with clear messages', () => {
  const errors = validateContactForm({
    name: ' ',
    email: '',
    packageInterest: 'Professional',
    projectDetails: 'Too short',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.projectDetails);
});

test('validateContactForm rejects malformed email addresses', () => {
  const errors = validateContactForm({
    name: 'Clara Jensen',
    email: 'clara@invalid',
    packageInterest: 'Starter',
    projectDetails: 'Looking to redesign our architecture firm site this autumn.',
  });

  assert.equal(hasValidationErrors(errors), true);
  assert.equal(errors.name, undefined);
  assert.ok(errors.email);
  assert.equal(errors.projectDetails, undefined);
});

test('validateContactForm passes valid input and builds trimmed submission', () => {
  const input = {
    name: '  Clara Jensen  ',
    email: '  clara@nordicform.dk  ',
    packageInterest: 'Professional',
    projectDetails: '  We need a full brand refresh and web flagship before Q3.  ',
  };

  const errors = validateContactForm(input);
  assert.equal(hasValidationErrors(errors), false);

  const submission = buildInquirySubmission(
    input,
    new Date('2026-11-25T10:00:00.000Z')
  );
  assert.equal(submission.name, 'Clara Jensen');
  assert.equal(submission.email, 'clara@nordicform.dk');
  assert.equal(submission.packageInterest, 'Professional');
  assert.equal(
    submission.projectDetails,
    'We need a full brand refresh and web flagship before Q3.'
  );
  assert.equal(submission.submittedAtIso, '2026-11-25T10:00:00.000Z');
});

test('filterProjectsByCategory returns matching projects or all projects', () => {
  const all = filterProjectsByCategory(
    STUDIO_CONFIG.portfolioSection.projects,
    'All'
  );
  assert.equal(all.length, STUDIO_CONFIG.portfolioSection.projects.length);

  const brandIdentity = filterProjectsByCategory(
    STUDIO_CONFIG.portfolioSection.projects,
    'Brand Identity'
  );
  assert.equal(brandIdentity.length, 2);
  assert.ok(brandIdentity.every((item) => item.category === 'Brand Identity'));
});

test('getWrappedCarouselIndex wraps cleanly in both directions', () => {
  assert.equal(getWrappedCarouselIndex(0, 'prev', 3), 2);
  assert.equal(getWrappedCarouselIndex(2, 'next', 3), 0);
  assert.equal(getWrappedCarouselIndex(1, 'next', 3), 2);
  assert.equal(getWrappedCarouselIndex(0, 'next', 0), 0);
});

test('formatCurrency and formatSlideCounter format studio numbers predictably', () => {
  assert.equal(formatCurrency(9500, 'USD'), '$9,500');
  assert.equal(formatSlideCounter(0, 3), '01 / 03');
  assert.equal(formatSlideCounter(2, 3), '03 / 03');
});

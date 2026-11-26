import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeScrollProgress,
  evaluateScrollReveal,
  sliceScrollProgress,
} from './scrollReveal';

test('stays hidden below viewport before scrolling down', () => {
  assert.equal(
    evaluateScrollReveal({ isIntersecting: false, boundingTop: 920 }),
    false
  );
});

test('reveals when intersecting viewport on scroll down', () => {
  assert.equal(
    evaluateScrollReveal({ isIntersecting: true, boundingTop: 640 }),
    true
  );
});

test('stays revealed when scrolled above viewport', () => {
  assert.equal(
    evaluateScrollReveal({ isIntersecting: false, boundingTop: -120 }),
    true
  );
});

test('reverses back to hidden when scrolling up past bottom threshold', () => {
  assert.equal(
    evaluateScrollReveal({ isIntersecting: false, boundingTop: 810 }),
    false
  );
});

test('always reveals when prefers-reduced-motion is enabled', () => {
  assert.equal(
    evaluateScrollReveal({
      isIntersecting: false,
      boundingTop: 920,
      prefersReducedMotion: true,
    }),
    true
  );
});

test('computeScrollProgress scrubs smoothly between 0 and 1 across viewport thresholds', () => {
  assert.equal(
    computeScrollProgress({ boundingTop: 1000, viewportHeight: 1000 }),
    0
  );
  const mid = computeScrollProgress({
    boundingTop: 790,
    viewportHeight: 1000,
    startRatio: 0.98,
    endRatio: 0.6,
  });
  assert.equal(mid, 0.5);
  assert.equal(
    computeScrollProgress({ boundingTop: 550, viewportHeight: 1000 }),
    1
  );
  assert.equal(
    computeScrollProgress({
      boundingTop: 1000,
      viewportHeight: 1000,
      prefersReducedMotion: true,
    }),
    1
  );
});

test('sliceScrollProgress maps staggered sub-ranges with cubic ease-out', () => {
  assert.equal(sliceScrollProgress(0.2, 0.2, 0.8), 0);
  assert.equal(sliceScrollProgress(0.8, 0.2, 0.8), 1);
  assert.ok(sliceScrollProgress(0.5, 0.2, 0.8) > 0.5);
});

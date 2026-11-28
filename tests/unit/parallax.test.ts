import { describe, expect, it } from 'vitest';
import { computeHeroParallaxSample, cssEase } from '../../src/animations/heroParallax';

describe('heroParallax math', () => {
  it('returns neutral transforms at scrollY=0', () => {
    const s = computeHeroParallaxSample(0, 3536);
    expect(s.progress).toBe(0);
    expect(s.skyTranslatePct).toBeCloseTo(0, 5);
    expect(s.mountainsTranslatePct).toBeCloseTo(0, 5);
    expect(s.foregroundTranslatePct).toBeCloseTo(0, 5);
    expect(s.heroTranslatePct).toBeCloseTo(0, 5);
    expect(s.heroOpacity).toBe(1);
  });

  it('reaches exact IX2 terminal transforms at >= 20% scroll range', () => {
    const s = computeHeroParallaxSample(750, 3536);
    expect(s.progress).toBe(1);
    expect(s.skyTranslatePct).toBe(-60);
    expect(s.mountainsTranslatePct).toBe(-30);
    expect(s.foregroundTranslatePct).toBe(-10);
    expect(s.heroTranslatePct).toBe(-60);
    expect(s.heroOpacity).toBe(0);
  });

  it('interpolates linearly at intermediate scroll positions matching IX2 continuous scroll', () => {
    const scrollRange = 3536;
    const scrollY = 300;
    const expectedNorm = scrollY / scrollRange / 0.2;
    const s = computeHeroParallaxSample(scrollY, scrollRange);
    expect(s.progress).toBeCloseTo(expectedNorm, 5);
    expect(s.skyTranslatePct).toBeCloseTo(-60 * expectedNorm, 5);
    expect(s.mountainsTranslatePct).toBeCloseTo(-30 * expectedNorm, 5);
    expect(s.foregroundTranslatePct).toBeCloseTo(-10 * expectedNorm, 5);
    expect(s.heroTranslatePct).toBeCloseTo(-60 * expectedNorm, 5);
    expect(s.heroOpacity).toBeCloseTo(1 - expectedNorm, 5);
  });

  it('evaluates cssEase monotonically on [0, 1]', () => {
    expect(cssEase(0)).toBe(0);
    expect(cssEase(1)).toBe(1);
    expect(cssEase(0.5)).toBeGreaterThan(0.5);
    expect(cssEase(0.25)).toBeLessThan(cssEase(0.75));
  });
});

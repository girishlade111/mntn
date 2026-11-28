export interface ParallaxTargets {
  sky: HTMLElement | null;
  mountains: HTMLElement | null;
  foreground: HTMLElement | null;
  heroContent: HTMLElement | null;
}

export interface ParallaxSample {
  progress: number;
  skyTranslatePct: number;
  mountainsTranslatePct: number;
  foregroundTranslatePct: number;
  heroTranslatePct: number;
  heroOpacity: number;
}

/**
 * Cubic bezier matching CSS `ease` (0.25, 0.1, 0.25, 1.0) used by the original
 * Webflow IX2 "Mountains" continuous scroll action.
 */
export function cssEase(t: number): number {
  const x = Math.min(1, Math.max(0, t));
  if (x === 0 || x === 1) return x;
  // Newton-Raphson solve for cubic-bezier(0.25, 0.1, 0.25, 1.0)
  let u = x;
  for (let i = 0; i < 6; i++) {
    const inv = 1 - u;
    const bx = 3 * inv * inv * u * 0.25 + 3 * inv * u * u * 0.25 + u * u * u;
    const dx = 3 * inv * inv * 0.25 + 6 * inv * u * 0 + 3 * u * u * 0.75;
    if (Math.abs(dx) < 1e-6) break;
    u = Math.min(1, Math.max(0, u - (bx - x) / dx));
  }
  const inv = 1 - u;
  return 3 * inv * inv * u * 0.1 + 3 * inv * u * u * 1.0 + u * u * u;
}

export function computeHeroParallaxSample(scrollY: number, scrollRange: number): ParallaxSample {
  if (scrollRange <= 0) {
    return {
      progress: 0,
      skyTranslatePct: 0,
      mountainsTranslatePct: 0,
      foregroundTranslatePct: 0,
      heroTranslatePct: 0,
      heroOpacity: 1
    };
  }
  const pageProgress = Math.min(1, Math.max(0, scrollY / scrollRange));
  // Webflow IX2 keyframes span 0% -> 20% of document scroll progress
  const normalized = Math.min(1, Math.max(0, pageProgress / 0.2));
  const eased = cssEase(normalized);

  return {
    progress: normalized,
    skyTranslatePct: -60 * eased,
    mountainsTranslatePct: -30 * eased,
    foregroundTranslatePct: -10 * eased,
    heroTranslatePct: -60 * normalized,
    heroOpacity: 1 - normalized
  };
}

export function initHeroParallax(targets: ParallaxTargets): () => void {
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafId: number | null = null;
  let currentProgress = 0;
  let targetProgress = 0;
  let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

  const applySample = (s: ParallaxSample) => {
    if (targets.sky) {
      targets.sky.style.transform = `translate3d(0, ${s.skyTranslatePct}%, 0)`;
    }
    if (targets.mountains) {
      targets.mountains.style.transform = `translate3d(0, ${s.mountainsTranslatePct}%, 0)`;
    }
    if (targets.foreground) {
      targets.foreground.style.transform = `translate3d(0, ${s.foregroundTranslatePct}%, 0)`;
    }
    if (targets.heroContent) {
      targets.heroContent.style.transform = `translate3d(0, ${s.heroTranslatePct}%, 0)`;
      targets.heroContent.style.opacity = String(s.heroOpacity);
    }
  };

  const resetReducedMotion = () => {
    currentProgress = 0;
    targetProgress = 0;
    applySample({
      progress: 0,
      skyTranslatePct: 0,
      mountainsTranslatePct: 0,
      foregroundTranslatePct: 0,
      heroTranslatePct: 0,
      heroOpacity: 1
    });
  };

  const computeTargetFromScroll = () => {
    maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pageProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    return Math.min(1, Math.max(0, pageProgress / 0.2));
  };

  const renderNormalized = (norm: number) => {
    const eased = cssEase(norm);
    applySample({
      progress: norm,
      skyTranslatePct: -60 * eased,
      mountainsTranslatePct: -30 * eased,
      foregroundTranslatePct: -10 * eased,
      heroTranslatePct: -60 * norm,
      heroOpacity: 1 - norm
    });
  };

  const tick = () => {
    rafId = null;
    if (reducedMotionQuery.matches) {
      resetReducedMotion();
      return;
    }
    // Smoothing factor matching Webflow IX2 smoothing: 70
    const diff = targetProgress - currentProgress;
    if (Math.abs(diff) < 0.0005) {
      currentProgress = targetProgress;
      renderNormalized(currentProgress);
      return;
    }
    currentProgress += diff * 0.28;
    renderNormalized(currentProgress);
    rafId = window.requestAnimationFrame(tick);
  };

  const schedule = () => {
    if (reducedMotionQuery.matches) {
      resetReducedMotion();
      return;
    }
    targetProgress = computeTargetFromScroll();
    if (rafId === null) {
      rafId = window.requestAnimationFrame(tick);
    }
  };

  const handleResize = () => {
    if (reducedMotionQuery.matches) {
      resetReducedMotion();
      return;
    }
    targetProgress = computeTargetFromScroll();
    currentProgress = targetProgress;
    renderNormalized(currentProgress);
  };

  // Initial synchronous apply
  if (reducedMotionQuery.matches) {
    resetReducedMotion();
  } else {
    targetProgress = computeTargetFromScroll();
    currentProgress = targetProgress;
    renderNormalized(currentProgress);
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', handleResize, { passive: true });
  window.addEventListener('orientationchange', handleResize, { passive: true });
  reducedMotionQuery.addEventListener('change', handleResize);

  return () => {
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', handleResize);
    window.removeEventListener('orientationchange', handleResize);
    reducedMotionQuery.removeEventListener('change', handleResize);
  };
}

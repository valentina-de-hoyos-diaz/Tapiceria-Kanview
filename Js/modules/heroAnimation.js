export function initHeroAnimation() {
  const hero = document.getElementById('hero');
  const sofaLeft = document.getElementById('sofaLeft');
  const sofaRight = document.getElementById('sofaRight');
  const sofaReveal = document.getElementById('sofaReveal');
  const heroOverlay = document.getElementById('heroOverlay');
  const sofaInnerBg = document.getElementById('sofaInnerBg');
  const heroScrollHint = document.getElementById('heroScrollHint');

  if (!hero || !sofaLeft || !sofaRight || !sofaReveal) return;

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  if (prefersReducedMotion) {
    sofaReveal.style.opacity = '1';
    sofaReveal.style.transform = 'scale(1)';
    if (sofaInnerBg) {
      sofaInnerBg.style.opacity = '1';
    }
    if (heroOverlay) {
      heroOverlay.style.opacity = '0';
      heroOverlay.style.transform = 'scale(0.95)';
    }
    if (heroScrollHint) {
      heroScrollHint.style.opacity = '0';
    }
    return;
  }

  let ticking = false;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function getMaxSplit() {
    return window.innerWidth * 0.32;
  }

  function update() {
    const heroHeight = hero.offsetHeight;
    const viewportHeight = window.innerHeight;

    const maxScroll = Math.max(heroHeight - viewportHeight, 1);
    const scrolled = Math.max(-hero.getBoundingClientRect().top, 0);
    const progress = Math.min(Math.max(scrolled / maxScroll, 0), 1);

    const eased = easeInOutCubic(progress);

    // Phase 1: zoom in (0% - 35%)
    const zoomPhase = Math.min(progress / 0.35, 1);
    const zoomEased = easeInOutCubic(zoomPhase);
    const zoomScale = 1 + zoomEased * 0.45;

    // Phase 2: doors open (25% - 100%)
    const openPhase = Math.max(0, Math.min((progress - 0.25) / 0.75, 1));
    const openEased = easeInOutCubic(openPhase);
    const maxSplit = getMaxSplit();
    const split = openEased * maxSplit;
    const rotateY = openEased * 55;
    const translateZ = openEased * 180;
    const shadowOpacity = openEased * 0.75;

    // Apply zoom to both halves, then open them
    sofaLeft.style.transform =
      `translateX(${-split}px) translateZ(${-translateZ}px) rotateY(${-rotateY}deg) scale(${zoomScale})`;
    sofaRight.style.transform =
      `translateX(${split}px) translateZ(${-translateZ}px) rotateY(${rotateY}deg) scale(${zoomScale})`;

    sofaLeft.style.boxShadow =
      `inset -32px 0 80px rgba(0,0,0,${shadowOpacity})`;
    sofaRight.style.boxShadow =
      `inset 32px 0 80px rgba(0,0,0,${shadowOpacity})`;

    // Interior background fades in during the opening
    if (sofaInnerBg) {
      sofaInnerBg.style.opacity = Math.min(1, openEased / 0.6);
    }

    // Reveal content appears once we are fully "inside"
    const revealProgress = Math.max(
      0,
      Math.min(1, (progress - 0.65) / 0.3)
    );
    sofaReveal.style.opacity = revealProgress;
    sofaReveal.style.transform = `scale(${0.9 + revealProgress * 0.1})`;

    // Initial overlay fades out as we zoom in
    if (heroOverlay) {
      const overlayFade = 1 - Math.min(1, progress / 0.35);
      heroOverlay.style.opacity = overlayFade;
      heroOverlay.style.transform = `scale(${1 + (1 - overlayFade) * 0.08})`;
    }

    // Scroll hint fades out immediately
    if (heroScrollHint) {
      const hintFade = 1 - Math.min(1, progress / 0.08);
      heroScrollHint.style.opacity = hintFade;
    }

    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

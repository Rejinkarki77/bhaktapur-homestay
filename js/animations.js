/* Coordinated scroll reveals and the family storytelling scene. */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const desktopQuery = window.matchMedia('(min-width: 901px)'); // checked live, so resizing across 900px keeps the right layout
  const supportsObserver = 'IntersectionObserver' in window;

  if (reduceMotion) return;
  document.body.classList.add('motion-ready');

  // Reveal supporting photographs once, after they have entered the viewport.
  const revealItems = document.querySelectorAll('[data-story-reveal], .volunteer-photo');
  if (supportsObserver) {
    // The reveal items start fully clipped (clip-path: inset(0 0 100% 0)), and a fully
    // clipped element never reports as intersecting. Observe each item's unclipped parent
    // instead and reveal the items inside it.
    const watched = new Map();
    revealItems.forEach((item) => {
      const parent = item.parentElement || item;
      if (!watched.has(parent)) watched.set(parent, []);
      watched.get(parent).push(item);
    });
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        (watched.get(entry.target) || []).forEach((item) => item.classList.add('is-visible'));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -5% 0px' });

    watched.forEach((items, parent) => revealObserver.observe(parent));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  const familySection = document.querySelector('.family-3d');
  const familyStage = document.querySelector('.family-3d-stage');
  const familySteps = [...document.querySelectorAll('.family-story-step')];
  const familyImages = [...document.querySelectorAll('.family-3d-card')];
  const familyIndex = document.querySelector('.family-3d-index');
  let familyFrame = 0;

  const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));

  function updateFamilyStory() {
    familyFrame = 0;
    if (!familySection || !familyStage || familySteps.length !== 3 || familyImages.length !== 3) return;

    if (!desktopQuery.matches) {
      familySteps.forEach((step) => {
        step.style.opacity = '1';
        step.style.transform = 'none';
        step.style.pointerEvents = 'auto';
      });
      familyImages.forEach((image) => {
        image.style.opacity = '1';
        image.style.transform = '';
        image.style.filter = '';
        image.style.zIndex = '';
      });
      if (familyIndex) familyIndex.firstChild.textContent = '01 ';
      return;
    }

    const sectionTop = window.scrollY + familySection.getBoundingClientRect().top;
    const heading = familySection.querySelector('.family-story-head');
    const headingHeight = heading ? heading.offsetHeight : 0;
    const start = sectionTop + headingHeight - window.innerHeight * 0.1;
    const end = sectionTop + familySection.offsetHeight - familyStage.offsetHeight - window.innerHeight * 0.1;
    const progress = clamp((window.scrollY - start) / Math.max(1, end - start));
    const position = progress * (familySteps.length - 1);

    familySteps.forEach((step, index) => {
      const distance = Math.abs(index - position);
      const opacity = Math.round(position) === index ? 1 : 0; // one paragraph at a time; the CSS opacity transition crossfades the swap
      const offset = (index - position) * 22;

      step.style.opacity = opacity.toFixed(3);
      step.style.transform = `translate3d(0, calc(-50% + ${offset.toFixed(1)}px), 0)`;
      step.style.pointerEvents = opacity > 0.85 ? 'auto' : 'none';
      step.setAttribute('aria-hidden', opacity < 0.05 ? 'true' : 'false');
    });

    familyImages.forEach((image, index) => {
      const distance = index - position;
      const absoluteDistance = Math.abs(distance);
      // Photos stay fully opaque: fading them let the cards show through each other and
      // washed the whole scene out. The active photo comes forward (depth + z-index) and the
      // others step back with a slight dim instead.
      const shade = 1 - Math.min(absoluteDistance * 0.1, 0.16);
      const x = distance * 48;
      const y = absoluteDistance * 20;
      const z = 120 - absoluteDistance * 100;
      const rotation = distance * -7;
      const scale = 1 - Math.min(absoluteDistance * 0.11, 0.2);

      image.style.opacity = '1';
      image.style.zIndex = String(10 - Math.round(absoluteDistance * 4));
      image.style.filter = `brightness(${shade.toFixed(3)})`;
      image.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, ${z.toFixed(1)}px) rotateY(${rotation.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
    });

    if (familyIndex) familyIndex.firstChild.textContent = `0${Math.min(3, Math.round(position) + 1)} `;
  }

  function requestFamilyFrame() {
    if (familyFrame) return;
    familyFrame = window.requestAnimationFrame(updateFamilyStory);
  }

  if (familySection && familyStage && familySteps.length === 3 && familyImages.length === 3) {
    window.addEventListener('scroll', requestFamilyFrame, { passive: true });
    window.addEventListener('resize', requestFamilyFrame);
    window.addEventListener('load', requestFamilyFrame, { once: true });
    updateFamilyStory();
  }

  // Small image drift is limited to visible images to avoid unnecessary layout work.
  const parallaxImages = [...document.querySelectorAll(
    '.life-image img, .culture-image img, .places-grid img, .volunteer-photo img'
  )];
  let parallaxFrame = 0;

  function updateParallax() {
    parallaxFrame = 0;
    const viewportHeight = window.innerHeight;

    parallaxImages.forEach((image) => {
      const bounds = image.parentElement.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > viewportHeight) return;

      const progress = (viewportHeight - bounds.top) / (viewportHeight + bounds.height);
      const offset = (progress - 0.5) * -20;
      image.style.setProperty('--chapter-drift', `${offset.toFixed(1)}px`);
    });
  }

  function requestParallaxFrame() {
    if (parallaxFrame) return;
    parallaxFrame = window.requestAnimationFrame(updateParallax);
  }

  window.addEventListener('scroll', requestParallaxFrame, { passive: true });
  window.addEventListener('resize', requestParallaxFrame);
  updateParallax();
})();

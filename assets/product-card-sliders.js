/* Independent, accessible carousels for the primary product cards. */
(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const english = document.documentElement.lang.startsWith('en');
  document.querySelectorAll('[data-product-carousel]').forEach(carousel => {
    const surface = carousel.closest('.product-slideshow-card') || carousel;
    const viewport = carousel.querySelector('.product-photo-viewport');
    const track = carousel.querySelector('.product-photo-track');
    const link = carousel.querySelector('.product-photo-link');
    if (!viewport || !track || !link) return;
    const slides = Array.from(track.children);
    if (slides.length < 2) return;
    const controls = surface.querySelector('.product-photo-controls');
    if (!controls) return;
    const previous = controls.querySelector('[data-carousel-action="previous"]');
    const toggle = controls.querySelector('[data-carousel-action="toggle"]');
    const next = controls.querySelector('[data-carousel-action="next"]');
    const caption = carousel.querySelector('.product-photo-caption');
    const count = carousel.querySelector('.product-photo-count');
    const captionRow = carousel.querySelector('figcaption');
    if (!previous || !toggle || !next || !caption || !count || !captionRow) return;
    const interval = Number(carousel.dataset.interval) || 3500;
    let index = 0, position = 1, timer = null, animationTimer = null;
    let animating = false, inView = false, hovered = false, focused = false;
    let paused = reducedMotion.matches, allowInteractionPlayback = false;
    let touchStart = null, suppressClickUntil = 0;

    slides.forEach((slide, i) => { slide.dataset.original = String(i); });
    const clone = slide => {
      const copy = slide.cloneNode(true);
      copy.removeAttribute('data-original');
      copy.setAttribute('aria-hidden', 'true');
      copy.dataset.clone = 'true';
      return copy;
    };
    track.prepend(clone(slides[slides.length - 1]));
    track.append(clone(slides[0]));

    const canPlay = () => !paused && inView && !document.hidden &&
      ((!hovered && !focused) || allowInteractionPlayback);
    const stopTimer = () => { clearTimeout(timer); timer = null; };
    function refreshControls() {
      const label = english
        ? (paused ? 'Play photo slideshow' : 'Pause photo slideshow')
        : (paused ? '사진 자동 전환 재생' : '사진 자동 전환 일시정지');
      toggle.setAttribute('aria-label', label);
      toggle.title = label;
      toggle.dataset.playing = String(!paused);
      captionRow.setAttribute('aria-live', paused ? 'polite' : 'off');
      carousel.dataset.carouselState = paused ? 'paused' : (canPlay() ? 'playing' : 'waiting');
    }
    function schedule() {
      stopTimer();
      refreshControls();
      if (canPlay()) timer = setTimeout(() => move(1), interval);
    }
    function draw(animate) {
      track.style.transition = animate && !reducedMotion.matches ? '' : 'none';
      track.style.transform = `translate3d(${-100 * position}%,0,0)`;
      caption.textContent = slides[index].dataset.caption;
      count.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
      carousel.dataset.slideIndex = String(index);
      slides.forEach((slide, i) => slide.setAttribute('aria-hidden', String(i !== index)));
    }
    function finishTransition() {
      if (!animating) return;
      clearTimeout(animationTimer);
      if (position === 0) position = slides.length;
      if (position === slides.length + 1) position = 1;
      draw(false);
      animating = false;
    }
    function move(direction) {
      if (animating) return;
      index = (index + direction + slides.length) % slides.length;
      position += direction;
      // Commit the starting position before enabling the next transition.
      void track.offsetWidth;
      animating = true;
      draw(true);
      if (reducedMotion.matches) finishTransition();
      else animationTimer = setTimeout(finishTransition, 500);
      schedule();
    }
    function choose(direction) {
      paused = true;
      allowInteractionPlayback = false;
      refreshControls();
      move(direction);
      stopTimer();
    }
    track.addEventListener('transitionend', event => {
      if (event.target === track && event.propertyName === 'transform') finishTransition();
    });
    previous.addEventListener('click', () => choose(-1));
    next.addEventListener('click', () => choose(1));
    toggle.addEventListener('click', () => {
      paused = !paused;
      allowInteractionPlayback = !paused;
      schedule();
    });
    surface.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      choose(event.key === 'ArrowLeft' ? -1 : 1);
    });
    surface.addEventListener('pointerenter', event => {
      if (event.pointerType !== 'mouse') return;
      hovered = true; allowInteractionPlayback = false; schedule();
    });
    surface.addEventListener('pointerleave', event => {
      if (event.pointerType !== 'mouse') return;
      hovered = false; schedule();
    });
    surface.addEventListener('focusin', () => {
      focused = true; allowInteractionPlayback = false; schedule();
    });
    surface.addEventListener('focusout', () => {
      requestAnimationFrame(() => {
        focused = surface.contains(document.activeElement);
        if (!focused) allowInteractionPlayback = false;
        schedule();
      });
    });
    link.addEventListener('dragstart', event => event.preventDefault());
    link.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'touch' && event.pointerType !== 'pen') return;
      touchStart = {x: event.clientX, y: event.clientY, id: event.pointerId};
      link.setPointerCapture(event.pointerId);
    });
    link.addEventListener('pointerup', event => {
      if (!touchStart || event.pointerId !== touchStart.id) return;
      const dx = event.clientX - touchStart.x, dy = event.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      suppressClickUntil = performance.now() + 500;
      event.preventDefault();
      choose(dx < 0 ? 1 : -1);
    });
    link.addEventListener('pointercancel', () => { touchStart = null; });
    link.addEventListener('click', event => {
      if (performance.now() < suppressClickUntil) event.preventDefault();
    });
    function setVisibility(visible) {
      inView = visible;
      if (visible) track.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
      schedule();
    }
    draw(false);
    carousel.classList.add('is-ready');
    controls.hidden = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        entries.forEach(entry => setVisibility(entry.isIntersecting && entry.intersectionRatio >= .2));
      }, {threshold: [0, .2]}).observe(viewport);
    } else setVisibility(true);
    document.addEventListener('visibilitychange', schedule);
    window.addEventListener('pagehide', stopTimer);
    window.addEventListener('pageshow', schedule);
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) { paused = true; allowInteractionPlayback = false; }
      finishTransition();
      schedule();
    });
    refreshControls();
  });
})();

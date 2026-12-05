/* Lightweight, wind-driven snowfall for the homepage. */
(() => {
  'use strict';

  const canvas = document.getElementById('screen-snow');
  if (!canvas) return;

  const context = canvas.getContext('2d', { alpha: true });
  if (!context) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const flakes = [];
  const COUNT = 14;
  let width = 0;
  let height = 0;
  let dpr = 1;
  let frameId = 0;
  let lastTime = 0;
  let running = false;

  const random = (min, max) => min + Math.random() * (max - min);

  function makeFlake(initial = false) {
    const duration = random(8.2, 11.2);
    const looping = Math.random() < 0.22;
    return {
      progress: 0,
      duration,
      // Seed the first frame across the viewport; replenished flakes enter from the upper-left.
      startX: initial ? random(-0.05, 0.9) : random(-0.12, 0.18),
      startY: initial ? random(-0.05, 0.9) : -0.08,
      size: random(2.2, 4.8),
      alpha: random(0.48, 0.68),
      phase: random(0, Math.PI * 2),
      windAmplitude: random(7, 15),
      rotation: random(0, Math.PI * 2),
      spin: random(-0.22, 0.22),
      looping,
      loopStart: random(0.29, 0.43),
      loopLength: random(1.25, 1.7) / duration,
      loopRadius: random(10, 17)
    };
  }

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawFlake(flake, x, y, rotation) {
    context.save();
    context.translate(x, y);
    context.rotate(rotation);
    context.strokeStyle = `rgba(91, 116, 139, ${flake.alpha})`;
    context.lineWidth = Math.max(0.8, flake.size * 0.22);
    context.lineCap = 'round';

    const r = flake.size;
    context.beginPath();
    for (let arm = 0; arm < 3; arm++) {
      const angle = arm * Math.PI / 3;
      const dx = Math.cos(angle) * r;
      const dy = Math.sin(angle) * r;
      context.moveTo(-dx, -dy);
      context.lineTo(dx, dy);
    }
    context.stroke();
    context.restore();
  }

  function render(deltaSeconds) {
    context.clearRect(0, 0, width, height);

    for (let i = 0; i < flakes.length; i++) {
      const flake = flakes[i];
      flake.progress += deltaSeconds / flake.duration;
      if (flake.progress >= 1) {
        flakes[i] = makeFlake();
        continue;
      }

      const p = flake.progress;
      // The dominant path is always diagonal: top-left toward bottom-right.
      const x = flake.startX * width + p * width * 0.72
        + Math.sin(p * Math.PI * 2.1 + flake.phase) * flake.windAmplitude;
      const y = flake.startY * height + p * height * 1.22;

      // A true circular eddy, superimposed on the diagonal path.
      // Its position and tangent meet the base path smoothly at both ends.
      let eddyX = 0;
      let eddyY = 0;
      if (flake.looping) {
        const u = (p - flake.loopStart) / flake.loopLength;
        if (u >= 0 && u <= 1) {
          const theta = u * Math.PI * 2;
          eddyX = flake.loopRadius * (Math.cos(theta) - 1);
          eddyY = flake.loopRadius * Math.sin(theta);
        }
      }

      flake.rotation += flake.spin * deltaSeconds;
      drawFlake(flake, x + eddyX, y + eddyY, flake.rotation);
    }
  }

  function animate(now) {
    if (!running) return;
    const delta = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
    lastTime = now;
    render(delta);
    frameId = window.requestAnimationFrame(animate);
  }

  function start() {
    if (running || reducedMotion.matches || document.hidden) return;
    running = true;
    lastTime = 0;
    frameId = window.requestAnimationFrame(animate);
  }

  function stop() {
    running = false;
    if (frameId) window.cancelAnimationFrame(frameId);
    frameId = 0;
    lastTime = 0;
  }

  resize();
  for (let i = 0; i < COUNT; i++) flakes.push(makeFlake(true));

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
    else start();
  });
  reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
      stop();
      context.clearRect(0, 0, width, height);
    } else {
      start();
    }
  });
  window.addEventListener('pagehide', stop, { once: true });
  start();
})();

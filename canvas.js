(() => {
  const canvas = document.getElementById('canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, ratio = 1, motes = [], frame = 0;

  function resize() {
    ratio = Math.min(window.devicePixelRatio || 1, 1.6);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    motes = Array.from({length: Math.max(20, Math.min(52, Math.round(width * height / 24000)))}, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 1.8 + .6, drift: Math.random() * .24 + .05,
      phase: Math.random() * Math.PI * 2, gold: Math.random() > .55
    }));
    paint();
  }
  function paint() {
    ctx.clearRect(0, 0, width, height);
    motes.forEach(p => {
      p.phase += .008;
      if (!reduceMotion) p.y -= p.drift;
      if (p.y < -5) p.y = height + 5;
      ctx.beginPath();
      ctx.arc(p.x + Math.sin(p.phase) * 3, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.gold ? 'rgba(190,145,77,.29)' : 'rgba(165,92,75,.16)';
      ctx.fill();
    });
    if (!reduceMotion) frame = requestAnimationFrame(paint);
  }
  window.addEventListener('resize', resize, {passive:true});
  resize();
})();

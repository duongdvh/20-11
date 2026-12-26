(() => {
  const canvas = document.getElementById("canvas");
  if (!canvas) return;
  const context = canvas.getContext("2d");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0, height = 0, scale = 1, particles = [];

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    scale = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    const amount = Math.min(48, Math.max(16, Math.round(width * height / 25000)));
    particles = Array.from({length: amount}, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 1.5 + .45,
      velocity: Math.random() * .18 + .04,
      phase: Math.random() * 6.28,
      tint: Math.random() > .55
    }));
    render();
  }
  function render() {
    context.clearRect(0, 0, width, height);
    particles.forEach(p => {
      p.phase += .008;
      if (!reduced) p.y -= p.velocity;
      if (p.y < -3) p.y = height + 3;
      context.beginPath();
      context.arc(p.x + Math.sin(p.phase) * 2, p.y, p.radius, 0, Math.PI * 2);
      context.fillStyle = p.tint ? "rgba(164,244,206,.32)" : "rgba(185,154,255,.25)";
      context.fill();
    });
    if (!reduced) requestAnimationFrame(render);
  }
  window.addEventListener("resize", resize, {passive:true});
  resize();
})();
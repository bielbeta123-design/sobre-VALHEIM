// animações do site — canvas de fundo, reveal on scroll, parallax leve e ajuste de imagem
(() => {
  // canvas background: partículas leves que simulam névoa/folhagem ao vento
  const canvas = document.getElementById('hero-canvas');
  const ctx = canvas && canvas.getContext && canvas.getContext('2d');
  let width = 0, height = 0, particles = [];

  function resize() {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.scale(dpr, dpr);
  }

  function initParticles() {
    particles = [];
    const count = Math.floor(Math.max(12, (width * height) / 50000));
    for (let i=0;i<count;i++){
      particles.push({
        x: Math.random()*width,
        y: Math.random()*height,
        size: 20 + Math.random()*60,
        vx: (Math.random()-0.5)*0.2,
        vy: -0.05 - Math.random()*0.2,
        alpha: 0.04 + Math.random()*0.12
      });
    }
  }

  function draw() {
    if (!ctx) return;
    ctx.clearRect(0,0,width,height);
    // gradient sky
    const g = ctx.createLinearGradient(0,0,0,height);
    g.addColorStop(0,'rgba(10,16,20,0.85)');
    g.addColorStop(1,'rgba(8,10,12,0.45)');
    ctx.fillStyle = g; ctx.fillRect(0,0,width,height);

    // draw particles as soft blobs
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.y + p.size < -100) p.y = height + 60;
      if (p.x < -200) p.x = width + 200;
      if (p.x > width + 200) p.x = -200;

      const rad = Math.max(8, p.size);
      const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
      grd.addColorStop(0, `rgba(240,200,158,${p.alpha})`);
      grd.addColorStop(0.6, `rgba(40,40,45,${p.alpha*0.6})`);
      grd.addColorStop(1, `rgba(10,12,14,0)`);
      ctx.beginPath();
      ctx.fillStyle = grd;
      ctx.arc(p.x, p.y, rad, 0, Math.PI*2);
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  // reveal on scroll
  function initReveal() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, {threshold: 0.12});
    document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
  }

  // a imagem agora utiliza animação CSS suave (subtleFloat) — não precisamos de parallax por JS
  function initParallax() {
    // function kept for compatibility if needed later; does nothing now
    return;
  }

  // ensure image keeps a good proportion and is centered
  function adaptImage() {
    const img = document.getElementById('featured-image');
    if (!img) return;
    function apply(){
      const w = window.innerWidth;
      if (w < 520) img.style.width = Math.round(w*0.92) + 'px';
      else if (w < 900) img.style.width = '92vw';
      else img.style.width = '720px';
    }
    apply(); window.addEventListener('resize', apply);
  }

  // inicialização
  function start() {
    if (canvas && ctx) {
      resize(); initParticles(); draw();
      window.addEventListener('resize', ()=>{ resize(); initParticles(); });
    }
    initReveal(); initParallax(); adaptImage();
  }

  // espera DOM
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();

})();

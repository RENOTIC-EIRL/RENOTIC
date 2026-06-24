(() => {
  const nav = document.getElementById('mainNav');
  const topButton = document.getElementById('toTop');
  const year = document.getElementById('year');
  const progress = document.getElementById('scrollProgress');
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle?.querySelector('i');
  const themeText = themeToggle?.querySelector('.theme-toggle-text');
  const body = document.body;
  year.textContent = new Date().getFullYear();

  const setTheme = (theme) => {
    body.dataset.theme = theme;
    localStorage.setItem('renotic-theme', theme);
    const light = theme === 'light';
    themeIcon?.classList.toggle('bi-sun-fill', !light);
    themeIcon?.classList.toggle('bi-moon-stars-fill', light);
    if (themeText) themeText.textContent = light ? 'Oscuro' : 'Claro';
    themeToggle?.setAttribute('aria-label', light ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro');
  };
  const savedTheme = localStorage.getItem('renotic-theme');
  setTheme(savedTheme || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'));
  themeToggle?.addEventListener('click', () => setTheme(body.dataset.theme === 'dark' ? 'light' : 'dark'));

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 15);
    topButton.classList.toggle('show', window.scrollY > 500);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.querySelectorAll('.navbar .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const collapse = document.querySelector('#navMenu');
      if (collapse?.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(collapse).hide();
    });
  });

  // Movimiento sutil de tarjetas según el cursor, sin afectar móviles.
  if (window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        card.style.setProperty('--mx', `${x * 100}%`);
        card.style.setProperty('--my', `${y * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${(0.5-y)*5}deg) rotateY(${(x-0.5)*5}deg) translateY(-7px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  // Fondo de nodos tecnológico en canvas; ligero y responsive.
  const canvas = document.getElementById('techCanvas');
  const ctx = canvas?.getContext('2d');
  let nodes = [], width = 0, height = 0, raf = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setupCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = width * dpr; canvas.height = height * dpr;
    canvas.style.width = `${width}px`; canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(54, Math.max(22, Math.floor(width / 28)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      vx: (Math.random() - .5) * .18, vy: (Math.random() - .5) * .18,
      r: Math.random() * 1.25 + .45
    }));
  }
  function renderCanvas() {
    if (!ctx) return;
    ctx.clearRect(0,0,width,height);
    const light = body.dataset.theme === 'light';
    const dot = light ? 'rgba(7,138,195,.23)' : 'rgba(91,224,249,.31)';
    const line = light ? 'rgba(13,141,190,.08)' : 'rgba(85,221,249,.09)';
    for (let i=0;i<nodes.length;i++) {
      const a = nodes[i];
      if (!reduceMotion) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < -10 || a.x > width+10) a.vx *= -1;
        if (a.y < -10 || a.y > height+10) a.vy *= -1;
      }
      ctx.fillStyle = dot; ctx.beginPath(); ctx.arc(a.x,a.y,a.r,0,Math.PI*2); ctx.fill();
      for (let j=i+1;j<nodes.length;j++) {
        const b = nodes[j], dx=a.x-b.x, dy=a.y-b.y, d=Math.hypot(dx,dy);
        if (d < 115) { ctx.strokeStyle=line; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke(); }
      }
    }
    if (!reduceMotion) raf = requestAnimationFrame(renderCanvas);
  }
  setupCanvas(); renderCanvas();
  window.addEventListener('resize', () => { cancelAnimationFrame(raf); setupCanvas(); renderCanvas(); }, { passive:true });

  if (window.anime && !reduceMotion) {
    anime({ targets: '.orbit-a', rotate: '1turn', duration: 18000, easing: 'linear', loop: true });
    anime({ targets: '.orbit-b', rotate: '-1turn', duration: 13000, easing: 'linear', loop: true });
    anime({ targets: '.orbit-c', rotate: '1turn', duration: 21000, easing: 'linear', loop: true });
    anime({ targets: '.node', scale: [0.7, 1.2, 0.7], opacity: [0.45, 1, 0.45], duration: 2200, delay: anime.stagger(250), easing: 'easeInOutSine', loop: true });
    anime({ targets: '.signal-lines span', scaleY: [0.55, 1.15, 0.55], transformOrigin: 'bottom', duration: 1250, delay: anime.stagger(130), easing: 'easeInOutSine', loop: true });
    anime({ targets: '.floating-one', translateY: [-7, 7], duration: 2600, direction: 'alternate', easing: 'easeInOutSine', loop: true });
    anime({ targets: '.floating-two', translateY: [7, -7], duration: 3000, direction: 'alternate', easing: 'easeInOutSine', loop: true });
    anime({ targets: '.mini-chart span', scaleY: [0.36, 1], transformOrigin: 'bottom', delay: anime.stagger(90), duration: 900, easing:'easeOutElastic(1,.65)' });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || entry.target.dataset.animated) return;
        entry.target.dataset.animated = 'true';
        anime({ targets: entry.target, opacity: [0, 1], translateY: [24, 0], duration: 720, easing: 'easeOutCubic' });
      });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => { el.style.opacity = '0'; observer.observe(el); });
  }
})();

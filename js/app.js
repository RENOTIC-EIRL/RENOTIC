(() => {
  const nav = document.getElementById('mainNav');
  const topButton = document.getElementById('toTop');
  const year = document.getElementById('year');
  year.textContent = new Date().getFullYear();

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 15);
    topButton.classList.toggle('show', window.scrollY > 500);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  topButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  document.querySelectorAll('.navbar .nav-link').forEach(link => {
    link.addEventListener('click', () => {
      const collapse = document.querySelector('#navMenu');
      if (collapse.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(collapse).hide();
    });
  });

  if (window.anime) {
    anime({
      targets: '.orbit-a', rotate: '1turn', duration: 18000, easing: 'linear', loop: true
    });
    anime({
      targets: '.orbit-b', rotate: '-1turn', duration: 13000, easing: 'linear', loop: true
    });
    anime({
      targets: '.orbit-c', rotate: '1turn', duration: 21000, easing: 'linear', loop: true
    });
    anime({
      targets: '.node', scale: [0.7, 1.2, 0.7], opacity: [0.45, 1, 0.45], duration: 2200, delay: anime.stagger(250), easing: 'easeInOutSine', loop: true
    });
    anime({
      targets: '.signal-lines span', scaleY: [0.55, 1.15, 0.55], transformOrigin: 'bottom', duration: 1250, delay: anime.stagger(130), easing: 'easeInOutSine', loop: true
    });
    anime({
      targets: '.floating-one', translateY: [-7, 7], duration: 2600, direction: 'alternate', easing: 'easeInOutSine', loop: true
    });
    anime({
      targets: '.floating-two', translateY: [7, -7], duration: 3000, direction: 'alternate', easing: 'easeInOutSine', loop: true
    });

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting || entry.target.dataset.animated) return;
        entry.target.dataset.animated = 'true';
        anime({ targets: entry.target, opacity: [0, 1], translateY: [24, 0], duration: 700, easing: 'easeOutCubic' });
      });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => { el.style.opacity = '0'; observer.observe(el); });
  }
})();

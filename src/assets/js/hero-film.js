(() => {
  const frame = document.querySelector('.hero-film__frame');
  const film = frame.querySelector('video');
  const button = frame.querySelector('button');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const phone = matchMedia('(max-width: 620px)');
  const connection = navigator.connection;
  let visible = false;
  let userPaused = false;
  let failed = false;

  function syncControl() {
    const label = film.paused ? 'Play film' : 'Pause film';
    button.setAttribute('aria-label', label);
    button.title = label;
    button.querySelector('path').setAttribute('d', film.paused ? 'M7 4v16l13-8z' : 'M6 4h4v16H6z M14 4h4v16h-4z');
  }

  function update() {
    const stillOnly = motion.matches || connection?.saveData;
    if (stillOnly || failed) {
      film.pause();
      film.hidden = true;
      button.hidden = true;
      if (film.hasAttribute('src')) {
        film.removeAttribute('src');
        film.load();
      }
      if (connection?.saveData) {
        frame.querySelector('img').srcset = '';
        frame.querySelector('picture source:last-of-type').srcset = `${film.dataset.film}-portrait-still.jpg`;
        frame.querySelector('img').src = `${film.dataset.film}-still.jpg`;
      }
      return;
    }

    if (!visible || document.hidden) {
      film.pause();
      return;
    }
    const format = film.canPlayType('video/webm; codecs="vp9"') ? 'webm' : 'mp4';
    const src = `${film.dataset.film}${phone.matches ? '-portrait' : ''}.${format}`;
    if (film.getAttribute('src') !== src) {
      film.hidden = true;
      film.src = src;
    }
    button.hidden = false;
    if (userPaused) {
      film.pause();
    } else {
      film.play().catch(error => {
        if (error.name === 'AbortError') return;
        if (error.name === 'NotAllowedError') {
          userPaused = true;
          syncControl();
        } else {
          console.warn('Homepage film playback failed:', error);
          failed = true;
          update();
        }
      });
    }
  }

  film.addEventListener('playing', () => {
    film.hidden = false;
  });
  film.addEventListener('play', syncControl);
  film.addEventListener('pause', syncControl);
  film.addEventListener('error', () => {
    if (!film.hasAttribute('src')) return;
    console.warn('Homepage film could not load:', film.error);
    failed = true;
    update();
  });
  button.addEventListener('click', () => {
    userPaused = !film.paused;
    update();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  }).observe(frame);
  motion.addEventListener('change', update);
  phone.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  connection?.addEventListener('change', update);
})();

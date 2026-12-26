(() => {
  const present = document.getElementById('present');
  const card = document.getElementById('card');
  const audio = document.getElementById('playAudio');
  const musicToggle = document.getElementById('musicToggle');
  const closeButton = card?.querySelector('.card-close');
  const boxLabel = present?.querySelector('.info-text');
  if (!present || !card) return;

  const recipient = typeof nameGirl !== 'undefined' ? nameGirl : 'Thầy Cô';
  const event = typeof eventName !== 'undefined' ? eventName : 'Chúc mừng 20-11';
  const title = typeof titleCard !== 'undefined' ? titleCard : 'Tặng người lái đò';
  const message = typeof contentCard !== 'undefined' ? contentCard : 'Kính chúc thầy cô luôn mạnh khỏe, hạnh phúc và giữ mãi ngọn lửa yêu nghề.';
  const image = typeof giftImage !== 'undefined' ? giftImage : 'images/nhagiaoVN.jpg';
  const link = typeof giftUrl !== 'undefined' ? giftUrl : '';

  document.querySelector('.present-box .to')?.setAttribute('data-before', event);
  document.getElementById('nametag').textContent = recipient;
  card.querySelector('.title-card').textContent = title;
  card.querySelector('.content-card').textContent = message;
  card.querySelector('.honey').src = image;
  card.querySelector('.honey').alt = title;
  const imageWrap = document.getElementById('present-image');
  if (link) {
    const anchor = document.createElement('a');
    anchor.href = link; anchor.target = '_blank'; anchor.rel = 'noopener noreferrer';
    imageWrap.appendChild(anchor);
    const img = document.createElement('img'); img.src = image; img.alt = title;
    anchor.appendChild(img);
  } else {
    const img = document.createElement('img'); img.src = image; img.alt = title;
    imageWrap.appendChild(img);
  }

  function openCard() {
    present.classList.add('open');
    card.classList.add('card-show');
    card.setAttribute('aria-hidden', 'false');
    document.body.classList.add('card-open');
    present.setAttribute('aria-expanded', 'true');
    if (boxLabel) boxLabel.textContent = 'Món quà dành tặng thầy cô';
    closeButton?.focus({preventScroll:true});
  }
  function closeCard() {
    card.classList.remove('card-show');
    card.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('card-open');
    present.classList.remove('open');
    present.setAttribute('aria-expanded', 'false');
    present.focus({preventScroll:true});
  }
  present.setAttribute('aria-expanded', 'false');
  present.addEventListener('click', openCard);
  present.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCard(); }
  });
  closeButton?.addEventListener('click', closeCard);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && card.classList.contains('card-show')) closeCard(); });
  card.addEventListener('click', e => { if (e.target === card) closeCard(); });

  musicToggle?.addEventListener('click', async () => {
    if (audio.paused) {
      try {
        await audio.play();
        musicToggle.classList.add('is-playing');
        musicToggle.setAttribute('aria-label', 'Tắt nhạc nền');
        musicToggle.setAttribute('aria-pressed', 'true');
        musicToggle.querySelector('.music-label').textContent = 'Tắt nhạc';
      } catch (_) {
        musicToggle.querySelector('.music-label').textContent = 'Thử lại';
      }
    } else {
      audio.pause();
      musicToggle.classList.remove('is-playing');
      musicToggle.setAttribute('aria-label', 'Bật nhạc nền');
      musicToggle.setAttribute('aria-pressed', 'false');
      musicToggle.querySelector('.music-label').textContent = 'Bật nhạc';
    }
  });
})();

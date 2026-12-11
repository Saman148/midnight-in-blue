(() => {
  const stages = [...document.querySelectorAll('.stage')];
  const progress = document.getElementById('stage-progress');
  let current = 0;
  function showStage(index) {
    current = index;
    stages.forEach((stage, i) => {
      stage.classList.toggle('active', i === index);
      stage.setAttribute('aria-hidden', String(i !== index));
    });
    progress.textContent = `${String(index + 1).padStart(2, '0')} — 05`;
    if (index === 3) window.dispatchEvent(new Event('show-cat-game'));
    if (index === 4) revealAge();
    if (index === 4) celebrate();
  }
  showStage(0);
  let ageRevealed = false;
  function revealAge() {
    if (ageRevealed) return;
    ageRevealed = true;
    const splash = document.getElementById('age-splash');
    const content = document.getElementById('letter-content');
    splash.classList.add('age-growing');
    setTimeout(() => { splash.textContent = '17'; splash.classList.add('age-turn'); }, 1800);
    setTimeout(() => { splash.classList.add('age-fade'); content.classList.add('letter-show'); }, 3600);
    setTimeout(() => { splash.hidden = true; }, 4700);
  }

  const no = document.getElementById('no-button');
  let noScale = 1;
  function shrinkNo() {
    noScale = Math.max(.22, noScale * .78);
    no.style.transform = `scale(${noScale})`;
    document.getElementById('answer-hint').textContent = 'Hmm… maybe try the other one?';
  }
  no.addEventListener('click', shrinkNo);
  no.addEventListener('touchstart', shrinkNo, { passive: true });
  document.getElementById('yes-button').addEventListener('click', () => {
    document.getElementById('question').classList.add('leaving');
    setTimeout(() => { showStage(1); setTimeout(() => showStage(2), 1700); }, 650);
  });

  const puzzles = [
    { title: '', prompt: 'You are a my .....', choices: ['Good boy', "(I'm supid)", "(I'm idiot)"], answer: 'Good boy' },
    { title: '', prompt: 'Do you like the music I choice for you?', choices: ['yeh baby I love you so much', 'I dont like deftones', 'fuck you'], answer: 'yeh baby I love you so much' },
    { title: '', prompt: 'Would you send me your masterpeices?', choices: ['Of course baby I do whatever you want', 'fuck me', "I'm gay"], answer: 'Of course baby I do whatever you want' }
  ];
  let puzzleIndex = 0;
  const content = document.getElementById('puzzle-content');
  function renderPuzzle() {
    const puzzle = puzzles[puzzleIndex];
    document.getElementById('puzzle-count').textContent = `PUZZLE ${puzzleIndex + 1} OF 3`;
    document.getElementById('puzzle-title').textContent = puzzle.title;
    document.getElementById('puzzle-prompt').textContent = puzzle.prompt;
    document.getElementById('puzzle-feedback').textContent = '';
    content.replaceChildren();
    puzzle.choices.forEach(choice => {
      const button = document.createElement('button');
      button.className = 'button puzzle-choice'; button.textContent = choice;
      button.addEventListener('click', () => {
        if (choice === puzzle.answer) {
          document.getElementById('puzzle-feedback').textContent = 'That’s right. The path opens.';
          setTimeout(() => { puzzleIndex += 1; if (puzzleIndex === puzzles.length) { showStage(3); } else renderPuzzle(); }, 750);
          content.querySelectorAll('button').forEach(item => { item.disabled = true; });
        } else document.getElementById('puzzle-feedback').textContent = 'Not quite. Take another guess.';
      });
      content.append(button);
    });
  }
  renderPuzzle();
  window.addEventListener('birthday-game-won', () => showStage(4));
  function celebrate() {
    player.pause();
    player.currentTime = 0;
    player.removeAttribute('src');
    player.load();
    activeAudio = birthdayAudio;
    celebrationStarted = true;
    triedAutoplay = false;
    birthdayAudio.currentTime = 0;
    playCurrentAudio();
    const field = document.getElementById('fireworks'); field.replaceChildren();
    for (let i=0;i<32;i++) { const burst=document.createElement('i'); burst.style.setProperty('--x', `${Math.random()*100}vw`); burst.style.setProperty('--delay', `${Math.random()*1.8}s`); burst.style.setProperty('--hue', `${195+Math.random()*90}`); field.append(burst); }
  }

  const playlist = ['assets/audio/Lucky%20You%20%20%20Deftones.mp3', 'assets/audio/risk%20(slowed%20%2B%20reverb).m4a'];
  const player = document.getElementById('playlist-audio');
  const birthdayAudio = document.getElementById('birthday-audio');
  const musicToggle = document.getElementById('music-toggle');
  let trackIndex = 0;
  let triedAutoplay = false;
  let requestPending = false;
  let celebrationStarted = false;
  let activeAudio = player;
  player.src = playlist[trackIndex];
  player.loop = false;
  function syncMusicControl() {
    const playing = !activeAudio.paused;
    musicToggle.setAttribute('aria-pressed', String(playing));
    musicToggle.textContent = playing ? 'Music: on · tap to pause' : 'Music: tap to play';
  }
  function playCurrentAudio() {
    if (triedAutoplay || requestPending || !activeAudio.paused) return;
    requestPending = true;
    activeAudio.play().then(() => { triedAutoplay = true; requestPending = false; syncMusicControl(); }).catch(() => { requestPending = false; syncMusicControl(); });
  }
  player.addEventListener('ended', () => { trackIndex = (trackIndex + 1) % playlist.length; player.src = playlist[trackIndex]; triedAutoplay = false; playCurrentAudio(); });
  musicToggle.addEventListener('click', () => {
    if (activeAudio.paused) { triedAutoplay = false; playCurrentAudio(); }
    else activeAudio.pause();
    syncMusicControl();
  });
  player.addEventListener('pause', syncMusicControl);
  player.addEventListener('play', syncMusicControl);
  birthdayAudio.addEventListener('pause', syncMusicControl);
  birthdayAudio.addEventListener('play', syncMusicControl);
  document.addEventListener('pointerdown', event => { if (!musicToggle.contains(event.target)) playCurrentAudio(); });
  document.addEventListener('touchend', event => { if (!musicToggle.contains(event.target)) playCurrentAudio(); }, { passive: true });
  document.addEventListener('keydown', playCurrentAudio);
  player.play().then(() => { triedAutoplay = true; syncMusicControl(); }).catch(syncMusicControl);
  const motionButton = document.getElementById('motion-toggle');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rainOn = !reduced.matches;
  const rain = window.MidnightRain;
  rain?.setActive(rainOn);
  function syncMotion() {
    motionButton.disabled = reduced.matches;
    motionButton.setAttribute('aria-pressed', String(!rainOn));
    motionButton.querySelector('.motion-label').textContent = reduced.matches ? 'Rain: off' : `Rain: ${rainOn ? 'on' : 'off'}`;
  }
  syncMotion();
  motionButton.addEventListener('click', () => { rainOn = !rainOn; rain?.setActive(rainOn); syncMotion(); });
  reduced.addEventListener?.('change', event => { if (event.matches) rainOn = false; rain?.setActive(rainOn); syncMotion(); });
})();

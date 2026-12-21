const $ = (selector) => document.querySelector(selector);
const modal = $('#modal');
const body = $('#modal-body');
const data = {
  settings: ['Sozlamalar', '<div class="listrow">Ovozlar</div><div class="listrow">Musiqa</div><div class="listrow">Do‘stlarni taklif qilish</div><div class="listrow">Profil parametrlari</div><div class="listrow">Biz bilan bog‘lanish</div>'],
  rating: ['Reyting', '<div class="listrow">TOP reyting — original ro‘yxat va ballar keyingi bosqichda ulanadi.</div>'],
  achievements: ['Yutuqlar', '<div class="grid">' + Array.from({ length: 12 }, (_, i) => '<div class="tile">🏅<br>Yutuq ' + (i + 1) + '</div>').join('') + '</div>'],
  bottles: ['Butilkalar', '<div class="grid">' + ['🍾', '🧴', '🍶', '🍷', '🥃', '🧪', '🫙', '🍸', '🧉'].map((x, i) => '<div class="tile">' + x + '<br>Butilka ' + (i + 1) + '</div>').join('') + '</div>'],
  rewards: ['O‘yin vaqti uchun mukofotlar', '<div class="listrow">Mukofot taymeri</div><div class="listrow">Vaqt bosqichlari</div><div class="listrow">TOP o‘yinchilar</div>'],
  frames: ['Bezaklar', '<div class="grid">' + Array.from({ length: 18 }, () => '<div class="tile">✧<br>Bezak</div>').join('') + '</div>'],
  gifts: ['Sovg‘alar', '<div class="grid">' + ['🎁', '🌹', '💎', '⭐', '🎂', '💐'].map((x) => '<div class="tile">' + x + '</div>').join('') + '</div>'],
  players: ['O‘yinchilar', '<div class="listrow">O‘yinchilar boshqaruvi — original qoidalar bo‘yicha keyingi bosqichda ulanadi.</div>']
};

document.querySelectorAll('[data-open]').forEach((button) => {
  button.addEventListener('click', () => {
    const item = data[button.dataset.open];
    if (!item || !modal || !body) return;
    body.innerHTML = '<h2>' + item[0] + '</h2>' + item[1];
    modal.showModal();
  });
});
$('#close')?.addEventListener('click', () => modal?.close());

// Original recordings show a deep blue board and an icy aqua variant.
// The amber board is an additional selectable finish.
const board = $('#game-board');
const themeButton = $('#theme-switcher');
const boardThemes = [
  { id: 'blue', title: 'Ko‘k stol' },
  { id: 'aqua', title: 'Muzrang stol' },
  { id: 'amber', title: 'To‘q sariq stol' }
];
let themeIndex = 0;
function setBoardTheme(index) {
  if (!board) return;
  themeIndex = (index + boardThemes.length) % boardThemes.length;
  const theme = boardThemes[themeIndex];
  board.dataset.theme = theme.id;
  themeButton?.setAttribute('aria-label', 'Stol rangi: ' + theme.title + '. Keyingi rangga o‘tkazish');
  themeButton?.setAttribute('title', theme.title + ' — rangni almashtirish');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = theme.id === 'blue' ? '#24488f' : theme.id === 'aqua' ? '#86aeb1' : '#b96d38';
}
themeButton?.addEventListener('click', () => setBoardTheme(themeIndex + 1));
setBoardTheme(0);

let spinning = false;
$('#spin')?.addEventListener('click', () => {
  if (spinning) return;
  const bottle = $('#spin');
  const prompt = $('#prompt');
  const turn = $('#turn');
  if (!bottle || !prompt || !turn) return;
  spinning = true;
  bottle.classList.add('spinning');
  prompt.textContent = 'Butilka aylanmoqda...';
  turn.textContent = 'Raund davom etmoqda';
  window.setTimeout(() => {
    bottle.classList.remove('spinning');
    prompt.textContent = 'Navbatdagi o‘yinchi tanlandi';
    turn.textContent = 'Vizual demo — original server qoidalari ulanmagan';
    spinning = false;
  }, 3500);
});

if (window.Telegram?.WebApp) {
  window.Telegram.WebApp.ready();
  window.Telegram.WebApp.expand();
}

// Keep the exact intro visible while the game screen and its assets initialize.
(() => {
  const splash = document.getElementById('loading-screen');
  const gameApp = document.querySelector('.phone');
  if (!splash || !gameApp) return;

  const minimumSplashTime = 3250;
  const startedAt = performance.now();
  let hasStartedClosing = false;

  const revealGame = () => {
    if (hasStartedClosing) return;
    hasStartedClosing = true;

    const remaining = Math.max(0, minimumSplashTime - (performance.now() - startedAt));
    window.setTimeout(() => {
      splash.classList.add('is-leaving');
      gameApp.classList.add('is-ready');
      window.setTimeout(() => splash.remove(), 650);
    }, remaining);
  };

  if (document.readyState === 'complete') {
    revealGame();
  } else {
    window.addEventListener('load', revealGame, { once: true });
  }

  // Safety fallback: a slow third-party script must not trap the user on the splash.
  window.setTimeout(revealGame, 6500);
})();

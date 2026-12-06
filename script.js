const JOKES = [
  '— Сынок, ты почему не спишь?\n— Мам, я деплою!\n— А зачем в 3 часа ночи?\n— Так на localhost уже всё работает!',
  'Студент на экзамене:\n— Профессор, я выучил всё, кроме одного билета.\n— И какой же он?\n— Ну, с первого по тридцатый…',
  'Программист перед сном ставит рядом два стакана: один с водой — если захочет пить, и пустой — если не захочет.',
  'У первокурсника спрашивают:\n— В чём разница между Git и GitHub?\n— Git это где я всё сломал, а GitHub — где это видят все.',
  'Работает — не трогай. Работает на паре — вообще не дыши и не нажимай Ctrl+S.',
  'Настоящий оптимизм — это удалить node_modules и верить, что npm install пройдёт за минуту до сдачи лабы.',
  'Препод:\n— Почему ваш код не компилируется?\n— Он компилируется! Просто в душе он Python.',
  'Самая короткая хоррор-история для разработчика: «Зашёл в репозиторий, а последний коммит 6 месяцев назад назывался final-fix-2».',
  'Будильник в 6:45 утра — единственный баг, который студент фиксит кнопкой «Отложить на 5 минут» до 11:00.',
  'Если долго смотреть на ошибку 404, можно заметить, как к ней подкрадывается сессия.',
];

const jokeTextEl = document.getElementById('joke-text');
const counterEl = document.getElementById('joke-counter');
const nextBtn = document.getElementById('next-btn');
const autoBtn = document.getElementById('auto-btn');
const autoNoteEl = document.getElementById('auto-note');

let currentIndex = 0;
let dodgeStep = 0;

const DODGES = [
  { x: 24, y: -14, label: 'Не так быстро!' },
  { x: -18, y: 12, label: 'Почти поймал...' },
  { x: 16, y: -10, label: 'Ладно, иди учи билеты 😅' },
];

function showJoke(index) {
  jokeTextEl.innerText = JOKES[index];
  counterEl.textContent = `Анекдот ${index + 1} из ${JOKES.length}`;
}

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % JOKES.length;
  showJoke(currentIndex);
});

function handlePrank() {
  if (dodgeStep < DODGES.length) {
    const move = DODGES[dodgeStep];
    autoBtn.style.transform = `translate(${move.x}px, ${move.y}px)`;
    autoBtn.textContent = move.label;
    dodgeStep += 1;
    return;
  }

  autoBtn.style.transform = 'translate(0, 0)';
  autoBtn.textContent = 'Автомат не выдан';
  autoNoteEl.hidden = false;
  autoNoteEl.textContent =
    'Шутка! Но за посещение мастер-класса +100 к карме на сессии уже начислено.';
}

autoBtn.addEventListener('mouseenter', () => {
  if (dodgeStep < DODGES.length) {
    handlePrank();
  }
});

autoBtn.addEventListener('click', handlePrank);

showJoke(0);

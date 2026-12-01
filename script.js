'use strict';

const DOG_API_URL = 'https://dog.ceo/api/breeds/image/random';

const FACTS = [
  {
    ru: 'У собак около 300 миллионов обонятельных рецепторов в носу, тогда как у человека их всего около 6 миллионов.',
    en: 'Dogs have around 300 million olfactory receptors in their noses, compared to about 6 million in humans.'
  },
  {
    ru: 'Отпечаток носа каждой собаки так же уникален, как отпечатки пальцев человека.',
    en: "Every dog's nose print is as unique as a human fingerprint."
  },
  {
    ru: 'Собаки видят мир не чёрно-белым, а преимущественно в оттенках синего и жёлтого (дихроматическое зрение).',
    en: "Dogs don't see the world in black and white; they have dichromatic vision and see mainly in shades of blue and yellow."
  },
  {
    ru: 'У щенков 28 молочных зубов, а у взрослых собак — 42 постоянных зуба.',
    en: 'Puppies have 28 baby teeth, while adult dogs have 42 permanent teeth.'
  },
  {
    ru: 'Собаки потеют в основном через подушечки лап, а охлаждаются преимущественно с помощью учащённого дыхания.',
    en: 'Dogs sweat primarily through their paw pads and cool down mainly by panting.'
  },
  {
    ru: 'Третье веко (мигательная перепонка) защищает глаза собаки от пыли и помогает увлажнять роговицу.',
    en: "A dog's third eyelid (nictitating membrane) protects the eyes from dust and helps keep the cornea moist."
  },
  {
    ru: 'Басенджи — единственная порода собак, которая почти не лает; вместо этого они издают звуки, похожие на йодль.',
    en: 'Basenjis are known as the "barkless dog" because they make yodel-like sounds instead of barking.'
  },
  {
    ru: 'В Древнем Египте собак ценили настолько высоко, что после смерти питомца хозяева в знак траура сбривали брови.',
    en: 'In Ancient Egypt, dogs were so revered that owners shaved their eyebrows in mourning when a pet passed away.'
  },
  {
    ru: 'Собаки способны слышать звуки частотой до 45–65 кГц, что значительно выше человеческого предела в 20 кГц.',
    en: 'Dogs can hear frequencies up to 45–65 kHz, far beyond the human hearing limit of 20 kHz.'
  },
  {
    ru: 'Движение ушей у собак обеспечивают около 18 мышц, позволяя им точно определять источник звука.',
    en: "Around 18 muscles control a dog's ears, allowing them to pinpoint the exact source of a sound."
  },
  {
    ru: 'Нормальная температура тела здоровой собаки выше человеческой и составляет примерно 38–39 °C.',
    en: "A healthy dog's normal body temperature is higher than a human's, ranging from about 38 to 39 °C (100.5–102.5 °F)."
  },
  {
    ru: 'Щенки рождаются глухими, слепыми и беззубыми; их глаза и ушные каналы открываются примерно на второй неделе жизни.',
    en: 'Puppies are born deaf, blind, and toothless; their eyes and ear canals open around the second week of life.'
  },
  {
    ru: 'У всех щенков далматина шерсть при рождении полностью белая, а характерные пятна проявляются позже.',
    en: 'All Dalmatian puppies are born completely white, developing their signature spots as they grow.'
  },
  {
    ru: 'Борзые (грейхаунды) — самые быстрые собаки в мире, способные развивать скорость до 70 км/ч.',
    en: 'Greyhounds are the fastest dog breed in the world, capable of reaching speeds up to 70 km/h (45 mph).'
  },
  {
    ru: 'Шоколад опасен для собак, так как содержит теобромин — вещество, которое их организм перерабатывает слишком медленно.',
    en: 'Chocolate is toxic to dogs because it contains theobromine, a compound their bodies metabolize very slowly.'
  },
  {
    ru: 'Виляние хвостом не всегда означает радость: направление и высота хвоста передают разные эмоции — от восторга до настороженности.',
    en: "Tail wagging doesn't always mean happiness; the direction, speed, and height convey emotions ranging from joy to caution."
  },
  {
    ru: 'У чау-чау и шарпеев язык имеет характерный сине-чёрный цвет.',
    en: 'Chow Chows and Shar-Peis are famous for having distinctive blue-black tongues.'
  },
  {
    ru: 'У собак есть специальная светоотражающая оболочка за сетчаткой (тапетум), которая улучшает зрение в сумерках.',
    en: 'Dogs have a reflective layer behind the retina called the tapetum lucidum, which improves their vision in low light.'
  },
  {
    ru: 'Собаки могут распознавать человеческие эмоции по выражению лица и интонации голоса.',
    en: 'Dogs can recognize human emotions by reading facial expressions and vocal tone.'
  },
  {
    ru: 'Салюки считается одной из древнейших пород собак, изображения которой встречаются в гробницах возрастом более 4000 лет.',
    en: 'The Saluki is one of the oldest known dog breeds, depicted in tombs dating back over 4,000 years.'
  },
  {
    ru: 'Ньюфаундленды обладают перепончатыми лапами и водоотталкивающей шерстью, что делает их превосходными пловцами и спасателями.',
    en: 'Newfoundlands have webbed feet and a water-resistant coat, making them natural swimmers and water rescuers.'
  },
  {
    ru: 'Собаки сворачиваются калачиком во сне, чтобы сохранить тепло и защитить уязвимые органы — этот инстинкт достался им от диких предков.',
    en: 'Dogs curl into a ball when sleeping to conserve body heat and protect vital organs—an instinct inherited from wild ancestors.'
  },
  {
    ru: 'По оценкам учёных, собаки понимают в среднем около 150–165 слов и жестов, а самые способные — более 250.',
    en: 'Researchers estimate that average dogs can understand around 150–165 words and gestures, with top learners knowing over 250.'
  },
  {
    ru: 'У бладхаунда настолько острое обоняние, что его показания в суде некоторых стран могут приниматься как косвенное доказательство.',
    en: "A Bloodhound's sense of smell is so accurate that its tracking results can be admissible as evidence in some courts."
  },
  {
    ru: 'Влажный нос помогает собаке лучше улавливать запахи, так как молекулы аромата легче растворяются во влажной среде.',
    en: 'A wet nose helps dogs absorb scent chemicals more effectively, sharpening their sense of smell.'
  },
  {
    ru: 'Мозг собаки реагирует на запах знакомого человека активацией центров удовольствия сильнее, чем на запах еды.',
    en: "A dog's brain shows stronger activation in reward centers for the scent of a familiar human than for food."
  },
  {
    ru: 'Собаки спят в среднем 12–14 часов в сутки, включая короткие фазы быстрого сна, когда им снятся сны.',
    en: 'Dogs sleep an average of 12–14 hours a day, including brief REM phases during which they experience dreams.'
  },
  {
    ru: 'Во время питья собаки зачерпывают воду, загибая кончик языка назад в форме маленького ковша.',
    en: 'When drinking, dogs curl the tip of their tongue backward to form a ladle that scoops water upward.'
  },
  {
    ru: 'Австралийская пастушья собака по кличке Блюи попала в Книгу рекордов Гиннесса, прожив 29 лет и 5 месяцев.',
    en: 'An Australian Cattle Dog named Bluey holds a Guinness World Record after living for 29 years and 5 months.'
  },
  {
    ru: 'В 1957 году советская собака Лайка стала первым животным, вышедшим на орбиту Земли.',
    en: 'In 1957, the Soviet dog Laika became the first animal to orbit the Earth.'
  },
  {
    ru: 'Сенбернары изначально выводились монахами в Швейцарских Альпах для поиска и спасения путников, заблудившихся в снегу.',
    en: 'St. Bernards were originally bred by monks in the Swiss Alps to locate and rescue travelers lost in the snow.'
  },
  {
    ru: 'У собак есть вомероназальный орган (орган Якобсона), который улавливает феромоны и социальные сигналы.',
    en: "Dogs possess a vomeronasal organ (Jacobson's organ) that detects pheromones and social cues."
  },
  {
    ru: 'Породы с удлинённой мордой (долихоцефалы) имеют более широкое поле зрения, чем плоскомордые породы.',
    en: 'Dogs with longer snouts (dolichocephalic breeds) generally have a wider field of vision than flat-faced breeds.'
  },
  {
    ru: 'Пудель изначально выводился в Германии как охотничья водяная собака; слово «пудель» означает «плескаться в воде».',
    en: 'Poodles were originally bred in Germany as water retrievers; the name comes from the German word "pudeln," meaning to splash in water.'
  },
  {
    ru: 'Исследования показывают, что поглаживание собаки в течение нескольких минут снижает уровень кортизола и давление у человека.',
    en: 'Studies show that petting a dog for just a few minutes can lower cortisol levels and blood pressure in humans.'
  },
  {
    ru: 'Собаки могут заражаться зевотой от своих хозяев — это проявление эмпатии и тесной социальной связи.',
    en: 'Dogs can catch yawns from their owners, a sign of empathy and strong social bonding.'
  },
  {
    ru: 'У щенков и мелких пород пульс значительно выше, чем у крупных взрослых собак: он может достигать 120–160 ударов в минуту.',
    en: 'Puppies and small-breed dogs have much faster heart rates than large adults, often reaching 120–160 beats per minute.'
  },
  {
    ru: 'Самой маленькой породой собак в мире считается чихуахуа, а самой высокой — ирландский волкодав.',
    en: 'The Chihuahua is the smallest dog breed in the world, while the Irish Wolfhound is the tallest.'
  },
  {
    ru: 'Собаки умеют определять время по изменению концентрации запахов в помещении, которые ослабевают в течение дня.',
    en: 'Dogs can sense the passage of time partly through fading scent concentrations in a room throughout the day.'
  },
  {
    ru: 'Поглаживание и спокойный голос хозяина активируют у собаки выработку окситоцина — «гормона привязанности».',
    en: 'Gentle petting and a calm voice from an owner trigger oxytocin release in dogs, strengthening their bond.'
  },
  {
    ru: 'У многих собак на передних лапах есть пятый палец (прибылой), который помогает им удерживать предметы и маневрировать.',
    en: 'Many dogs have a dewclaw on their front paws that acts like a thumb to grip objects and stabilize sharp turns.'
  },
  {
    ru: 'Золотистый ретривер обладает «мягкой хваткой»: порода выводилась так, чтобы переносить добычу, не повреждая её.',
    en: 'Golden Retrievers are known for their "soft mouth," bred to carry retrieved items gently without damaging them.'
  }
];

const I18N = {
  ru: {
    brand: 'ГавФакт',
    factLabel: 'Факт о собаках',
    nextBtn: 'Новый факт',
    copyBtn: 'Скопировать факт',
    copiedBtn: 'Скопировано!',
    errorText: 'Не удалось загрузить фото собаки',
    retryBtn: 'Повторить',
    keyboardHint: 'Подсказка: нажмите <kbd>Space</kbd> или <kbd>Enter</kbd> для нового факта',
    altPrefix: 'Собака породы',
    altFallback: 'Случайная собака',
    langAria: 'Switch language to English',
    themeAria: 'Переключить тему'
  },
  en: {
    brand: 'WoofFact',
    factLabel: 'Dog Fact',
    nextBtn: 'New Fact',
    copyBtn: 'Copy Fact',
    copiedBtn: 'Copied!',
    errorText: 'Could not load dog photo',
    retryBtn: 'Retry',
    keyboardHint: 'Tip: press <kbd>Space</kbd> or <kbd>Enter</kbd> for a new fact',
    altPrefix: 'Dog breed:',
    altFallback: 'Random dog',
    langAria: 'Переключить язык на русский',
    themeAria: 'Toggle theme'
  }
};

// DOM elements
const dogImage = document.getElementById('dog-image');
const skeleton = document.getElementById('skeleton');
const imageError = document.getElementById('image-error');
const breedBadge = document.getElementById('breed-badge');
const factText = document.getElementById('fact-text');
const factCounter = document.getElementById('fact-counter');
const nextBtn = document.getElementById('next-btn');
const copyBtn = document.getElementById('copy-btn');
const copyLabel = document.getElementById('copy-label');
const retryBtn = document.getElementById('retry-btn');
const langToggle = document.getElementById('lang-toggle');
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');

// App state
let currentLang = localStorage.getItem('lang') === 'en' ? 'en' : 'ru';
let currentFactIndex = -1;
let preloadedUrl = null;
let preloadPromise = null;
let copyTimeoutId = null;

/**
 * Extracts and formats the breed name from a Dog CEO image URL.
 * Example: https://images.dog.ceo/breeds/retriever-golden/n02099601_100.jpg -> "Golden Retriever"
 */
function extractBreedFromUrl(url) {
  try {
    const match = url.match(/\/breeds\/([^/]+)\//i);
    if (!match) return '';
    const parts = match[1].split('-');
    const formatted = parts
      .reverse()
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1));
    return formatted.join(' ');
  } catch {
    return '';
  }
}

/**
 * Picks a random fact index that differs from the previous one.
 */
function getNextFactIndex() {
  let index;
  do {
    index = Math.floor(Math.random() * FACTS.length);
  } while (index === currentFactIndex && FACTS.length > 1);
  return index;
}

/**
 * Updates the visible fact text and counter.
 */
function renderFact(index) {
  currentFactIndex = index;
  factText.classList.add('is-updating');

  requestAnimationFrame(() => {
    factText.textContent = FACTS[index][currentLang];
    factCounter.textContent = `#${index + 1} / ${FACTS.length}`;
    factText.classList.remove('is-updating');
  });
}

/**
 * Fetches a random dog image URL from Dog CEO API and preloads it in memory.
 */
async function fetchAndPreloadImage() {
  const response = await fetch(DOG_API_URL, { cache: 'no-store' });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }
  const data = await response.json();
  if (data.status !== 'success' || !data.message) {
    throw new Error('Invalid API response');
  }

  const url = data.message;
  await new Promise((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve();
    img.onerror = () => reject(new Error('Image load failed'));
    img.src = url;
  });

  return url;
}

/**
 * Starts preloading the next image in the background.
 */
function queueNextPreload() {
  preloadedUrl = null;
  preloadPromise = fetchAndPreloadImage()
    .then((url) => {
      preloadedUrl = url;
      return url;
    })
    .catch(() => {
      preloadedUrl = null;
      return null;
    });
}

/**
 * Displays a dog image by URL and updates alt/badge metadata.
 */
function showImage(url) {
  const breed = extractBreedFromUrl(url);
  const t = I18N[currentLang];

  imageError.hidden = true;
  dogImage.alt = breed ? `${t.altPrefix} ${breed}` : t.altFallback;
  dogImage.src = url;
  dogImage.classList.remove('is-loading');
  skeleton.classList.add('is-hidden');

  if (breed) {
    breedBadge.textContent = breed;
    breedBadge.hidden = false;
  } else {
    breedBadge.hidden = true;
  }
}

/**
 * Shows loading skeleton state.
 */
function showLoadingState() {
  imageError.hidden = true;
  breedBadge.hidden = true;
  dogImage.classList.add('is-loading');
  skeleton.classList.remove('is-hidden');
}

/**
 * Shows error state with retry button.
 */
function showErrorState() {
  skeleton.classList.add('is-hidden');
  dogImage.classList.add('is-loading');
  breedBadge.hidden = true;
  imageError.hidden = false;
}

/**
 * Loads a new fact and a new dog image (using preloaded image if ready).
 */
async function loadNextCard() {
  renderFact(getNextFactIndex());

  if (preloadedUrl) {
    const readyUrl = preloadedUrl;
    showImage(readyUrl);
    queueNextPreload();
    return;
  }

  showLoadingState();
  try {
    const url = preloadPromise ? await preloadPromise : await fetchAndPreloadImage();
    if (!url) {
      throw new Error('Preload returned null');
    }
    showImage(url);
    queueNextPreload();
  } catch {
    showErrorState();
    preloadPromise = null;
  }
}

/**
 * Retries loading only the image if the previous image request failed.
 */
async function retryImageOnly() {
  showLoadingState();
  try {
    const url = await fetchAndPreloadImage();
    showImage(url);
    queueNextPreload();
  } catch {
    showErrorState();
  }
}

/**
 * Copies the current fact text to the clipboard with visual feedback.
 */
async function copyCurrentFact() {
  if (currentFactIndex < 0) return;
  const text = FACTS[currentFactIndex][currentLang];

  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.setAttribute('readonly', '');
    helper.style.position = 'absolute';
    helper.style.left = '-9999px';
    document.body.appendChild(helper);
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  }

  clearTimeout(copyTimeoutId);
  copyLabel.textContent = I18N[currentLang].copiedBtn;
  copyTimeoutId = setTimeout(() => {
    copyLabel.textContent = I18N[currentLang].copyBtn;
  }, 1800);
}

/**
 * Applies translations for the selected language.
 */
function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('lang', lang);
  document.documentElement.lang = lang;

  const t = I18N[lang];
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (!t[key]) return;
    if (key === 'keyboardHint') {
      el.innerHTML = t[key];
    } else {
      el.textContent = t[key];
    }
  });

  langToggle.textContent = lang === 'ru' ? 'EN' : 'RU';
  langToggle.setAttribute('aria-label', t.langAria);
  themeToggle.setAttribute('aria-label', t.themeAria);

  if (currentFactIndex >= 0) {
    factText.textContent = FACTS[currentFactIndex][lang];
  }

  if (dogImage.src && imageError.hidden) {
    const breed = extractBreedFromUrl(dogImage.src);
    dogImage.alt = breed ? `${t.altPrefix} ${breed}` : t.altFallback;
  }
}

/**
 * Initializes and toggles light/dark theme.
 */
function getEffectiveTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'light' || saved === 'dark') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
}

function toggleTheme() {
  const nextTheme = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
  localStorage.setItem('theme', nextTheme);
  applyTheme(nextTheme);
}

// Event Listeners
nextBtn.addEventListener('click', loadNextCard);
retryBtn.addEventListener('click', retryImageOnly);
copyBtn.addEventListener('click', copyCurrentFact);

langToggle.addEventListener('click', () => {
  applyLanguage(currentLang === 'ru' ? 'en' : 'ru');
});

themeToggle.addEventListener('click', toggleTheme);

// Keyboard shortcut: Space or Enter triggers next fact when not focused on a button
document.addEventListener('keydown', (event) => {
  if (event.key !== ' ' && event.key !== 'Enter') return;
  const activeTag = document.activeElement?.tagName;
  if (activeTag === 'BUTTON' || activeTag === 'A' || activeTag === 'INPUT') return;

  event.preventDefault();
  loadNextCard();
});

// Initialize app
applyTheme(getEffectiveTheme());
applyLanguage(currentLang);
loadNextCard();

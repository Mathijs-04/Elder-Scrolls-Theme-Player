const games = [
  {
    id: "arena",
    title: "Arena",
    fullTitle: "The Elder Scrolls: Arena",
    year: "1994",
    audio: "audio/TES-Arena-Theme.mp3",
  },
  {
    id: "daggerfall",
    title: "Daggerfall",
    fullTitle: "The Elder Scrolls II: Daggerfall",
    year: "1996",
    audio: "audio/TES-Daggerfall-Theme.mp3",
  },
  {
    id: "morrowind",
    title: "Morrowind",
    fullTitle: "The Elder Scrolls III: Morrowind",
    year: "2002",
    audio: "audio/TES-Morrowind-Theme.mp3",
  },
  {
    id: "oblivion",
    title: "Oblivion",
    fullTitle: "The Elder Scrolls IV: Oblivion",
    year: "2006",
    audio: "audio/TES-Oblivion-Theme.mp3",
  },
  {
    id: "skyrim",
    title: "Skyrim",
    fullTitle: "The Elder Scrolls V: Skyrim",
    year: "2011",
    audio: "audio/TES-Skyrim-Theme.mp3",
  },
  {
    id: "online",
    title: "Online",
    fullTitle: "The Elder Scrolls Online",
    year: "2014",
    audio: "audio/TES-Online-Theme.mp3",
  },
];

const body = document.body;
const audio = document.querySelector("#theme-audio");
const gameList = document.querySelector("#game-list");
const currentGame = document.querySelector("#current-game");
const currentMeta = document.querySelector("#current-meta");
const playToggle = document.querySelector("#play-toggle");
const volumeSlider = document.querySelector("#volume-slider");
const progressSlider = document.querySelector("#progress-slider");
const currentTime = document.querySelector("#current-time");
const duration = document.querySelector("#duration");

let activeGameId = games[0].id;
let isPlaying = false;

function renderGames() {
  gameList.innerHTML = "";

  games.forEach((game) => {
    const button = document.createElement("button");
    button.className = "game-button";
    button.type = "button";
    button.dataset.gameId = game.id;
    button.setAttribute("aria-pressed", String(game.id === activeGameId));
    button.innerHTML = `
      <span class="game-year">${game.year}</span>
      <span class="game-title">${game.title}</span>
    `;

    button.addEventListener("click", () => selectGame(game.id));
    gameList.append(button);
  });
}

function updateActiveButton() {
  document.querySelectorAll(".game-button").forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.gameId === activeGameId));
  });
}

function updatePlayerText(game) {
  currentGame.textContent = game.title;
  currentMeta.textContent = `${game.year} • ${game.fullTitle}`;
}

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) {
    return "0:00";
  }

  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60).toString().padStart(2, "0");

  return `${minutes}:${remainingSeconds}`;
}

function updateProgress() {
  progressSlider.max = Number.isFinite(audio.duration) ? audio.duration : 0;
  progressSlider.value = audio.currentTime;
  currentTime.textContent = formatTime(audio.currentTime);
  duration.textContent = formatTime(audio.duration);
}

async function playCurrentTheme() {
  try {
    await audio.play();
    isPlaying = true;
    playToggle.textContent = "Pause Theme";
  } catch {
    isPlaying = false;
    playToggle.textContent = "Play Theme";
  }
}

function pauseCurrentTheme() {
  audio.pause();
  isPlaying = false;
  playToggle.textContent = "Play Theme";
}

function selectGame(gameId) {
  if (gameId === activeGameId) {
    return;
  }

  const selectedGame = games.find((game) => game.id === gameId);
  const shouldResume = isPlaying;

  activeGameId = selectedGame.id;
  body.dataset.theme = selectedGame.id;
  audio.src = selectedGame.audio;
  progressSlider.value = 0;
  currentTime.textContent = "0:00";
  duration.textContent = "0:00";

  updatePlayerText(selectedGame);
  updateActiveButton();

  if (shouldResume) {
    playCurrentTheme();
  } else {
    pauseCurrentTheme();
  }
}

playToggle.addEventListener("click", () => {
  if (isPlaying) {
    pauseCurrentTheme();
    return;
  }

  playCurrentTheme();
});

volumeSlider.addEventListener("input", (event) => {
  audio.volume = event.target.value;
});

progressSlider.addEventListener("input", (event) => {
  audio.currentTime = event.target.value;
  updateProgress();
});

audio.addEventListener("loadedmetadata", updateProgress);
audio.addEventListener("timeupdate", updateProgress);

audio.addEventListener("ended", () => {
  isPlaying = false;
  playToggle.textContent = "Play Theme";
  updateProgress();
});

audio.volume = volumeSlider.value;
renderGames();

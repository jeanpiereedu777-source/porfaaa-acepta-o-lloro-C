const scenes = {
  intro: document.getElementById("introScene"),
  travel: document.getElementById("travelScene"),
  planet1: document.getElementById("planet1Scene"),
  planet2: document.getElementById("planet2Scene"),
  planet3: document.getElementById("planet3Scene"),
  planet4: document.getElementById("planet4Scene"),
  planet5: document.getElementById("planet5Scene"),
  enter: document.getElementById("enterScene"),
  finalWorld: document.getElementById("finalWorldScene")
};

const startJourneyBtn = document.getElementById("startJourneyBtn");
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

const planet1Typing = document.getElementById("planet1Typing");
const planet1Hint = document.getElementById("planet1Hint");
const nextFromPlanet1 = document.getElementById("nextFromPlanet1");

const planet2Typing = document.getElementById("planet2Typing");
const planet2Hint = document.getElementById("planet2Hint");
const nextFromPlanet2 = document.getElementById("nextFromPlanet2");

const planet3Typing = document.getElementById("planet3Typing");
const planet3Hint = document.getElementById("planet3Hint");
const nextFromPlanet3 = document.getElementById("nextFromPlanet3");

const planet4Typing = document.getElementById("planet4Typing");
const planet4Hint = document.getElementById("planet4Hint");
const nextFromPlanet4 = document.getElementById("nextFromPlanet4");

const planet5Typing = document.getElementById("planet5Typing");
const enterPlanet5 = document.getElementById("enterPlanet5");

const finalTyping = document.getElementById("finalTyping");
const whatsappBtn = document.getElementById("whatsappBtn");

const planet1Text = [
  "No sé cuándo pasó...",
  "pero contigo todo se siente bonito",
  "no me arrepiento averme enamorado de ti",
  "me encantas demasiadoooo"
];

const planet2Text = [
  "Me encanta pasar tiempo contigo...",
  "incluso en cosas simples como jugar.",
  "Porque no es el juego...",
  "eres tú."
];

const planet3Text = [
  "Sé que a veces no supe expresarme...",
  "y quizás todo fue un poco confuso.",
  "Pero no era porque no sintiera algo...",
  "era porque sentía demasiado...",
  "y no sabía cómo decirlo."
];

const planet4Text = [
  "No quiero que lo nuestro sea algo pasajero...",
  "quiero algo real.",
  "Quiero crecer contigo...",
  "apoyarnos...",
  "y ver hasta dónde podemos llegar juntos."
];

const planet5Text = [
  "Hay algo importante que quiero decirte...",
  "pero para eso...",
  "tienes que entrar."
  
];

const finalText = [
  "Y esta vez... no quiero quedarme callado.",
  "Me haces sentir tranquilo, feliz...",
  "y no quiero que lo nuestro sea algo pasajero.",
  "Quiero algo real.",
  "Y por eso quería preguntarte...",
  "¿Te gustaría ser mi novia oficialmente?",
  
];

let musicPlaying = false;
let isTyping = false;

function showScene(sceneToShow) {
  Object.values(scenes).forEach(scene => {
    if (scene) scene.classList.remove("active");
  });
  sceneToShow.classList.add("active");
}

function playMusic() {
  bgMusic.play()
    .then(() => {
      musicPlaying = true;
      if (musicBtn) musicBtn.textContent = "Música activada";
    })
    .catch(() => {
      if (musicBtn) musicBtn.textContent = "Activa la música manualmente";
    });
}

function typeText(element, lines, speed = 45, linePause = 700) {
  return new Promise((resolve) => {
    let lineIndex = 0;
    let charIndex = 0;
    element.innerHTML = "";
    isTyping = true;

    function writeLine() {
      if (lineIndex >= lines.length) {
        isTyping = false;
        resolve();
        return;
      }

      const currentLine = lines[lineIndex];

      function writeChar() {
        if (charIndex < currentLine.length) {
          element.innerHTML += currentLine.charAt(charIndex);
          charIndex++;
          setTimeout(writeChar, speed);
        } else {
          element.innerHTML += "<br>";
          lineIndex++;
          charIndex = 0;
          setTimeout(writeLine, linePause);
        }
      }

      writeChar();
    }

    writeLine();
  });
}

async function startPlanet1Sequence() {
  planet1Hint.classList.remove("show");
  await typeText(planet1Typing, planet1Text, 48, 800);
  setTimeout(() => planet1Hint.classList.add("show"), 600);
}

async function startPlanet2Sequence() {
  planet2Hint.classList.remove("show");
  await typeText(planet2Typing, planet2Text, 45, 700);
  setTimeout(() => planet2Hint.classList.add("show"), 600);
}

async function startPlanet3Sequence() {
  planet3Hint.classList.remove("show");
  await typeText(planet3Typing, planet3Text, 42, 850);
  setTimeout(() => planet3Hint.classList.add("show"), 900);
}

async function startPlanet4Sequence() {
  planet4Hint.classList.remove("show");
  await typeText(planet4Typing, planet4Text, 44, 780);
  setTimeout(() => planet4Hint.classList.add("show"), 700);
}

async function startPlanet5Sequence() {
  await typeText(planet5Typing, planet5Text, 46, 800);
}

async function startFinalSequence() {
  whatsappBtn.classList.remove("show");
  await typeText(finalTyping, finalText, 42, 850);
  setTimeout(() => whatsappBtn.classList.add("show"), 700);
}

if (musicBtn) {
  musicBtn.addEventListener("click", playMusic);
}

if (startJourneyBtn) {
  startJourneyBtn.addEventListener("click", () => {
    if (!musicPlaying) playMusic();

    showScene(scenes.travel);
    setTimeout(() => {
      showScene(scenes.planet1);
      startPlanet1Sequence();
    }, 3200);
  });
}

if (nextFromPlanet1) {
  nextFromPlanet1.addEventListener("click", () => {
    if (isTyping) return;
    showScene(scenes.travel);
    setTimeout(() => {
      showScene(scenes.planet2);
      startPlanet2Sequence();
    }, 2600);
  });
}

if (nextFromPlanet2) {
  nextFromPlanet2.addEventListener("click", () => {
    if (isTyping) return;
    showScene(scenes.travel);
    setTimeout(() => {
      showScene(scenes.planet3);
      startPlanet3Sequence();
    }, 2600);
  });
}

if (nextFromPlanet3) {
  nextFromPlanet3.addEventListener("click", () => {
    if (isTyping) return;
    showScene(scenes.travel);
    setTimeout(() => {
      showScene(scenes.planet4);
      startPlanet4Sequence();
    }, 2600);
  });
}

if (nextFromPlanet4) {
  nextFromPlanet4.addEventListener("click", () => {
    if (isTyping) return;
    showScene(scenes.travel);
    setTimeout(() => {
      showScene(scenes.planet5);
      startPlanet5Sequence();
    }, 2600);
  });
}

if (enterPlanet5) {
  enterPlanet5.addEventListener("click", () => {
    if (isTyping) return;

    showScene(scenes.enter);

    setTimeout(() => {
      showScene(scenes.finalWorld);
      startFinalSequence();
    }, 2500);
  });
}


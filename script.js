const yesButton = document.getElementById("yesButton");
const maybeButton = document.getElementById("maybeButton");
const closeButton = document.getElementById("closeButton");
const celebration = document.getElementById("celebration");
const canvas = document.getElementById("stars");

const context = canvas.getContext("2d");
let stars = [];

function sizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * ratio;
  canvas.height = window.innerHeight * ratio;
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  stars = Array.from({ length: Math.min(110, Math.floor(window.innerWidth / 12)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 0.8 + 0.15,
    opacity: Math.random() * 0.42 + 0.08,
  }));
}

function drawStars() {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    context.beginPath();
    context.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(255, 232, 224, ${star.opacity})`;
    context.fill();
  }
}

sizeCanvas();
drawStars();
window.addEventListener("resize", () => {
  sizeCanvas();
  drawStars();
});

let maybeCount = 0;

maybeButton.addEventListener("click", () => {
  maybeCount += 1;

  if (maybeCount === 1) {
    maybeButton.textContent = "Are you sure?";
  } else if (maybeCount === 2) {
    maybeButton.textContent = "Could your answer be yes?";
  } else {
    maybeButton.textContent = "I'll wait for you, however long";
  }

  yesButton.style.transform = `scale(${Math.min(1 + maybeCount * 0.04, 1.2)})`;
});

yesButton.addEventListener("click", () => {
  celebration.classList.add("show");
  celebration.setAttribute("aria-hidden", "false");
  createPetals();
});

closeButton.addEventListener("click", () => {
  celebration.classList.remove("show");
  celebration.setAttribute("aria-hidden", "true");
});

function createPetals() {
  for (let i = 0; i < 38; i += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.setProperty("--duration", `${3 + Math.random() * 3}s`);
    petal.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    petal.style.opacity = `${0.55 + Math.random() * 0.45}`;
    petal.style.animationDelay = `${Math.random() * 0.8}s`;
    petal.style.transform = `rotate(${Math.random() * 180}deg)`;
    document.body.append(petal);

    petal.addEventListener("animationend", () => petal.remove());
  }
}

// Media from indexmod/liminal, pinned to its original source revision.
const media = 'https://raw.githubusercontent.com/indexmod/liminal/0dfa815a726601b2e14a3017821d99d18b6530e2/liminal-index';
const images = ["0100000.jpg", "1.jpg", "114.jpg", "116.jpg", "117.jpg", "118.jpg", "119.jpg", "12.jpg", "120.jpg", "121.jpg", "122.jpg", "123.jpg", "124.jpg", "125.jpg", "126.jpg", "127.jpg", "128.jpg", "129.jpg", "13.jpg", "131.jpg", "133.jpg", "134.jpg", "135.jpg", "137.jpg", "139.jpg", "14.jpg", "143.jpg", "144.jpg", "145.jpg", "146.jpg", "150.jpg", "151.jpg", "170.webp", "171.webp", "172.webp", "173.webp", "18.jpg", "24.jpg", "26.jpg", "27.jpg", "28.jpg", "30.jpg", "34.jpg", "37.jpg", "39.jpg", "4.jpg", "46.jpg", "49.jpg", "52.jpg", "56.jpg", "59.jpg", "60.jpg", "61.jpg", "63.jpg", "7.jpg", "73.jpg", "77.jpg", "79.jpg", "8.jpg", "80.jpg", "82.jpg", "89.jpg", "90.jpg", "91.jpg", "95.jpg", "96.jpg", "98.jpg"];
const sounds = ["-audio0.mp3", "-audio1.mp3", "-audio2.mp3", "-audio3.mp3", "-audio4.mp3"];
const scene = document.querySelector('.scene');
const image = scene.querySelector('img');
const sound = document.querySelector('.sound');
const audio = document.querySelector('audio');
let current = images.length - 1;
let track = -1;
let listening = false;

function nextImage() {
  let index = Math.floor(Math.random() * (images.length - 1));
  if (index >= current) index++;
  current = index;
  image.src = media + images[current];
}

function setListening(value) {
  listening = value;
  sound.setAttribute('aria-pressed', String(value));
  sound.textContent = value ? 'Выключить звук' : 'Звук';
  if (!value) audio.pause();
}

async function nextSound() {
  track = (track + 1) % sounds.length;
  audio.src = media + sounds[track];
  try {
    await audio.play();
  } catch {
    if (listening && audio.paused) setListening(false);
  }
}

function advance() {
  nextImage();
  if (listening) nextSound();
}

scene.addEventListener('click', advance);
document.addEventListener('keydown', event => {
  if (event.code === 'Space' && !event.repeat && !event.target.closest('button')) {
    event.preventDefault();
    advance();
  }
});
sound.addEventListener('click', () => {
  setListening(!listening);
  if (listening) nextSound();
});
audio.addEventListener('ended', () => { if (listening) nextSound(); });
nextImage();

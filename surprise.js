// ---- CONFIGURE HOW LONG THE CANDLES STAY LIT (seconds) ----
const CANDLE_BURN_SECONDS = 5;

// Ambient floating hearts
const floaters = document.getElementById('floaters');
const heartEmojis = ['💖','💕','🎈','✨'];
for(let i=0;i<14;i++){
  const s = document.createElement('span');
  s.textContent = heartEmojis[Math.floor(Math.random()*heartEmojis.length)];
  s.style.left = Math.random()*100 + 'vw';
  s.style.animationDuration = (8 + Math.random()*10) + 's';
  s.style.animationDelay = (Math.random()*10) + 's';
  s.style.fontSize = (14 + Math.random()*16) + 'px';
  floaters.appendChild(s);
}

const lightBtn = document.getElementById('lightBtn');
const candles = document.querySelectorAll('.candle');
const timerWrap = document.getElementById('timerWrap');
const timerNum = document.getElementById('timerNum');
const mainHeading = document.getElementById('mainHeading');
const subText = document.getElementById('subText');

lightBtn.addEventListener('click', () => {
  lightBtn.disabled = true;
  lightBtn.textContent = '🕯️ Candles are lit...';

  // Light each candle with a small stagger
  candles.forEach((c, i) => {
    setTimeout(() => c.classList.add('lit'), i * 200);
  });

  mainHeading.innerHTML = 'Make a <span class="accent">wish</span>! 🎶';
  subText.textContent = "Candles are lit — make your wish before they burn out!";

  // Start the countdown
  let secondsLeft = CANDLE_BURN_SECONDS;
  timerNum.textContent = secondsLeft;
  timerWrap.classList.add('active');

  const countdown = setInterval(() => {
    secondsLeft--;
    timerNum.textContent = Math.max(secondsLeft, 0);
    if(secondsLeft <= 0){
      clearInterval(countdown);
      blowOutCandles();
    }
  }, 1000);
});

function blowOutCandles(){
  candles.forEach((c, i) => {
    setTimeout(() => {
      c.classList.remove('lit');
      c.classList.add('out');
    }, i * 150);
  });

  timerWrap.classList.remove('active');
  mainHeading.innerHTML = '🎉 Wish <span class="accent">Granted</span>!';
  subText.textContent = 'Happy Birthday! May everything you wished for come true. 💖';
  lightBtn.style.display = 'none';

  launchConfetti();
}

function launchConfetti(){
  const layer = document.getElementById('confettiLayer');
  const colors = ['#ff3d77','#ffb703','#8ec9f2','#ff8fab','#ffd166','#c792ea'];
  for(let i=0;i<60;i++){
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = Math.random()*100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random()*colors.length)];
    piece.style.animationDuration = (2.5 + Math.random()*2) + 's';
    piece.style.animationDelay = (Math.random()*0.6) + 's';
    layer.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}

// ---- Build the 10-rose bouquet ----
const ROSE_COUNT = 10;
const roseColors = ['#e91e63','#ff3d77','#ff6f9c','#ff8fab','#c2185b'];

function makeRosePetals(size, color){
  let petals = '';
  for(let p = 0; p < 5; p++){
    const angle = p * 72;
    petals += `<ellipse cx="0" cy="-${size*0.45}" rx="${size*0.4}" ry="${size*0.55}" fill="${color}" transform="rotate(${angle})" opacity="0.95"/>`;
  }
  return petals;
}

function buildBouquet(){
  const group = document.getElementById('rosesGroup');
  if(!group) return;

  const centerX = 100, baseY = 158, radius = 62;
  const spreadDeg = 130; // total fan spread
  const startDeg = -spreadDeg / 2;

  let svgContent = '';
  for(let i = 0; i < ROSE_COUNT; i++){
    const t = ROSE_COUNT === 1 ? 0.5 : i / (ROSE_COUNT - 1);
    const angleDeg = startDeg + t * spreadDeg;
    const angleRad = angleDeg * Math.PI / 180;

    // Slight radius variation so roses aren't in a perfect arc
    const r = radius - Math.abs(t - 0.5) * 14 + (i % 2 === 0 ? 4 : -2);
    const cx = centerX + r * Math.sin(angleRad);
    const cy = baseY - r * Math.cos(angleRad) - 20;

    const size = 15 + (i % 3) * 1.5;
    const color = roseColors[i % roseColors.length];
    const centerShade = '#7a1030';

    svgContent += `
      <g transform="translate(${cx.toFixed(1)},${cy.toFixed(1)})">
        ${makeRosePetals(size, color)}
        <circle r="${(size*0.28).toFixed(1)}" fill="${centerShade}"/>
      </g>`;
  }
  group.innerHTML = svgContent;
}
buildBouquet();

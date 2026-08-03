// Build bunting flags — they start merged at the center flag's spot,
// then the left-side flags fly left and the right-side flags fly right.
const flagColors = ['#ff3d77','#ffb703','#8ec9f2','#ff8fab','#ffd166','#c792ea'];
const buntingEl = document.getElementById('bunting');
const TOTAL_FLAGS = 9;
const FLAG_SPACING = 44; // approx spacing (flag width + gap) in px
const centerIndex = (TOTAL_FLAGS - 1) / 2;

for(let i=0;i<TOTAL_FLAGS;i++){
  const f = document.createElement('div');
  f.className = 'flag unfurl';
  f.style.setProperty('--f', flagColors[i % flagColors.length]);

  const distFromCenter = i - centerIndex; // negative = left side, positive = right side
  // Start position: pulled back toward the center flag's natural spot
  f.style.setProperty('--offset', (-distFromCenter * FLAG_SPACING) + 'px');
  // Stagger so it ripples outward from the middle
  f.style.setProperty('--delay', (Math.abs(distFromCenter) * 0.08) + 's');

  f.addEventListener('animationend', (e) => {
    if(e.animationName === 'unfurl'){
      f.classList.remove('unfurl');
      f.classList.add('sway');
    }
  });

  buntingEl.appendChild(f);
}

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

document.getElementById('nextBtn').addEventListener('click', () => {
  window.location.href = "next.html";
});

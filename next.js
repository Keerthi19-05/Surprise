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

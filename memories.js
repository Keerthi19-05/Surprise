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

// Lightbox
const lightbox = document.getElementById('lightbox');
const lbImage = document.getElementById('lbImage');
const lbVideo = document.getElementById('lbVideo');
const lbCaption = document.getElementById('lbCaption');
const lbClose = document.getElementById('lbClose');

document.querySelectorAll('.photo-tile').forEach(tile => {
  tile.addEventListener('click', () => {
    const isPlaceholder = tile.classList.contains('placeholder');
    const isVideo = tile.dataset.type === 'video';

    lbCaption.textContent = tile.dataset.caption || '';

    if(isVideo){
      lbImage.style.display = 'none';
      lbImage.src = '';
      if(isPlaceholder){
        lbVideo.style.display = 'none';
      } else {
        lbVideo.style.display = 'block';
        lbVideo.src = tile.dataset.src;
        lbVideo.play().catch(() => {});
      }
    } else {
      lbVideo.style.display = 'none';
      lbVideo.pause();
      lbVideo.src = '';
      if(isPlaceholder){
        lbImage.style.display = 'none';
      } else {
        const img = tile.querySelector('img');
        lbImage.style.display = 'block';
        lbImage.src = img.src;
      }
    }

    lightbox.classList.add('active');
  });
});

function closeLightbox(){
  lightbox.classList.remove('active');
  lbVideo.pause();
  lbVideo.src = '';
}

lbClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
  if(e.target === lightbox) closeLightbox();
});

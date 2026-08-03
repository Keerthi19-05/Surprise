// ---- CONFIGURE THE SECRET PASSWORD HERE ----
const SECRET_PASSWORD = "0486"; // change this to whatever you like

const passwordInput = document.getElementById('passwordInput');
const unlockBtn = document.getElementById('unlockBtn');
const toggleEye = document.getElementById('toggleEye');
const inlineError = document.getElementById('inlineError');

toggleEye.addEventListener('click', () => {
  const isPw = passwordInput.type === 'password';
  passwordInput.type = isPw ? 'text' : 'password';
  toggleEye.textContent = isPw ? '🙈' : '👁';
});

function checkPassword(){
  const val = passwordInput.value.trim();
  if(val.length === 0){
    inlineError.textContent = "Please enter a password.";
    return;
  }
  if(val.toLowerCase() === SECRET_PASSWORD.toLowerCase()){
    window.location.href = "success.html";
  } else {
    window.location.href = "wrong-password.html";
  }
}

unlockBtn.addEventListener('click', checkPassword);
passwordInput.addEventListener('keydown', (e) => {
  if(e.key === 'Enter') checkPassword();
});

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

const sadCard = document.getElementById('sadCard');
window.addEventListener('DOMContentLoaded', () => {
  sadCard.classList.add('shake');
});

document.getElementById('tryAgainBtn').addEventListener('click', () => {
  window.location.href = "password.html";
});

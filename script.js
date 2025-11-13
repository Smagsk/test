const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) backToTop.style.display = 'block';
  else backToTop.style.display = 'none';
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const skillCards = document.querySelectorAll('.skill-card img');
skillCards.forEach(img => {
  img.addEventListener('click', () => {
    img.style.filter = 'hue-rotate(' + Math.floor(Math.random()*360) + 'deg)';
  });
});

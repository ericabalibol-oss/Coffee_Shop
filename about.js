// Animate member cards on scroll
const memberCards = document.querySelectorAll('.member-card');

window.addEventListener('scroll', () => {
  memberCards.forEach(card => {
    const top = card.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;
    if(top < windowHeight - 100){
      card.classList.add('visible');
    }
  });
});

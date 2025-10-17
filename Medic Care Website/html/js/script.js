const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

  //hero img
const heroData = [
  {
    bg: 'images/img1.jpg', 
    word: 'health'
  },
  {
    bg: 'images/img2.jpg', 
    word: 'lives'
  },
  {
    bg: 'images/img3.jpg', 
    word: 'days'
  }
];

let current = 0;
const bgDiv = document.getElementById('hero-bg');
const textSpan = document.getElementById('slider-text');

function setHero(index) {
  bgDiv.style.backgroundImage = `url('${heroData[index].bg}')`;
  textSpan.textContent = heroData[index].word;
}

setHero(current);

setInterval(() => {
  current = (current + 1) % heroData.length;
  setHero(current);
}, 1500); 
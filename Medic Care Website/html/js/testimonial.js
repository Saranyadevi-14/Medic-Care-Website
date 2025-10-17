const reviews = [
  {
    stars: 5,
    title: 'Great services!',
    text: 'Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec sit amet velit vitae purus aliquam efficitur.',
    img: 'images/lura.jpg',
    name: 'Laura Zono',
    status: 'New Patient'
  },
  {
    stars: 4,
    title: 'Best Advices',
    text: 'Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Maecenas faucibus mollis interdum. Donec ullamcorper nulla non metus auctor fringilla.',
    img: 'images/rosy.jpg',
    name: 'Rosey',
    status: 'Almost Recovered'
  },
  {
    stars: 4,
    title: 'Best Health Care',
    text: 'Phasellus ligula ante, tempus ac imperdiet ut, mattis ac nibh. Orci varius natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.',
    img: 'images/marine.jpg',
    name: 'Marie',
    status: 'Patient'
  },
  {
    stars: 4,
    title: 'Doctor cares everyone!',
    text: 'Donec in elementum orci, nec posuere ligula. Quisque pulvinar ullamcorper ullamcorper. Pellentesque vestibulum neque at leo fermentum mattis.',
    img: 'images/ben.jpg',
    name: 'Ben Walker',
    status: 'Recovered'
  }
];

let current = 0;
const track = document.getElementById('slider-track');

// Render function
function renderSlider(idx) {
  track.innerHTML = '';
  // Preview left
  if(idx-1 >= 0){
    track.innerHTML += getCard(idx-1, true);
  } else {
    track.innerHTML += `<div class="review-card preview"></div>`;
  }
  // Center/Active
  track.innerHTML += getCard(idx, false);
  // Preview right 
  if(idx+1 < reviews.length){
    track.innerHTML += getCard(idx+1, true);
  } else {
    track.innerHTML += `<div class="review-card preview"></div>`;
  }
}

// Helper to build card html
function getCard(index, preview){
  const r = reviews[index];
  return `<div class="review-card${preview?' preview':''}">
     <div class="review-stars">${getStars(r.stars)}</div>
     <div class="review-title">${r.title}</div>
     <div class="review-text">${r.text}</div>
     <div class="review-profile">
        <img src="${r.img}" class="profile-img" alt="${r.name}" />
        <span class="profile-name">${r.name}</span>
        <span class="profile-status">${r.status}</span>
     </div>
   </div>`;
}
function getStars(count){
  let html = '';
  for(let i=1; i<=5; i++) html += (i <= count ? '★':'☆');
  return html;
}

// Initial render
renderSlider(current);

// Event listeners
document.getElementById('slider-next').onclick = () => {
  current = (current+1)%reviews.length;
  renderSlider(current);
};
document.getElementById('slider-prev').onclick = () => {
  current = (current-1+reviews.length)%reviews.length;
  renderSlider(current);
};

// Auto change every 4 seconds
setInterval(() => {
  current = (current+1)%reviews.length;
  renderSlider(current);
}, 1500);
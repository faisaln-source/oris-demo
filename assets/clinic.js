document.documentElement.classList.add('js');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// Before/after slider
const slider = document.querySelector('#slider');
slider.addEventListener('input', () => {
  document.querySelector('#comparison').style.setProperty('--reveal', slider.value + '%');
});

// Booking form -> WhatsApp
const booking = document.querySelector('#book form');
const today = new Date();
const isoDay = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
booking.elements.day.min = isoDay(today);
booking.elements.day.max = isoDay(new Date(today.getTime() + 90 * 864e5));
booking.addEventListener('submit', event => {
  event.preventDefault();
  const f = new FormData(booking);
  const text = 'Hello Oris, my name is ' + f.get('name').trim() + '. I would like to request a visit for ' + f.get('treatment') + ' on ' + f.get('day') + '. Please confirm availability.';
  location.assign('https://wa.me/918891333836?text=' + encodeURIComponent(text));
});

// Why Oris: tabs swap the photo
const whyTabs = [...document.querySelectorAll('.why-list [role=tab]')];
const whyImg = document.querySelector('.why-photo img');
whyTabs.forEach(tab => {
  const pick = () => {
    if (tab.getAttribute('aria-selected') === 'true') return;
    whyTabs.forEach(t => t.setAttribute('aria-selected', t === tab));
    whyImg.classList.add('fade');
    setTimeout(() => { whyImg.src = tab.dataset.img; whyImg.classList.remove('fade'); }, 250);
  };
  tab.addEventListener('click', pick);
  tab.addEventListener('mouseenter', pick);
});

// Treatment journey: stepper that auto-advances until the visitor takes over
const steps = [...document.querySelectorAll('.steps button')];
const panels = [...document.querySelectorAll('.panel')];
const bar = document.querySelector('.track i');
let current = 0, timer;
const show = i => {
  current = i;
  steps.forEach((s, n) => { s.setAttribute('aria-selected', n === i); s.parentElement.classList.toggle('done', n < i); });
  panels.forEach((p, n) => p.classList.toggle('is-on', n === i));
  bar.style.width = ((i + 1) / steps.length) * 100 + '%';
};
steps.forEach((s, i) => s.addEventListener('click', () => { clearInterval(timer); show(i); }));
const journey = document.querySelector('[data-journey]');
if (!reduced) new IntersectionObserver(([e], o) => {
  if (!e.isIntersecting) return;
  o.disconnect();
  timer = setInterval(() => show((current + 1) % steps.length), 4500);
}, { threshold: .4 }).observe(journey);
journey.addEventListener('pointerenter', () => clearInterval(timer));


// Reveal sections on scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('main .block .wrap > *, .services article, .tour figure').forEach(el => { el.classList.add('reveal'); io.observe(el); });

// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn'), mainNav = document.querySelector('#mainnav');
const setMenu = open => { menuBtn.setAttribute('aria-expanded', open); mainNav.classList.toggle('open', open); };
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
mainNav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

// hero: grid spotlight follows the cursor
(function(){var h=document.querySelector('.hero');if(!h||!matchMedia('(hover:hover)').matches)return;
h.addEventListener('pointermove',function(e){var r=h.getBoundingClientRect();h.style.setProperty('--mx',e.clientX-r.left+'px');h.style.setProperty('--my',e.clientY-r.top+'px');h.classList.add('lit')});
h.addEventListener('pointerleave',function(){h.classList.remove('lit')});})();

// hide floating WhatsApp button while the hero is on screen
(function(){var h=document.querySelector('.hero'),f=document.querySelector('.float');if(!h||!f||!window.IntersectionObserver)return;
new IntersectionObserver(function(e){f.classList.toggle('off',e[0].isIntersecting)},{threshold:.15}).observe(h);})();

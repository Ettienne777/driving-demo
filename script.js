// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// ---- Route progress bar (signature scroll element) ----
const routeFill = document.getElementById('routeFill');
const routeFlag = document.getElementById('routeFlag');

function updateRoute(){
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
  routeFill.style.width = pct + '%';
  routeFlag.style.left = pct + '%';
}
window.addEventListener('scroll', updateRoute, { passive:true });
window.addEventListener('resize', updateRoute);
updateRoute();

// ---- Mobile nav toggle ----
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('navMobile');
burger.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    burger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ---- Scroll reveal ----
const revealEls = document.querySelectorAll('.reveal-up');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => io.observe(el));

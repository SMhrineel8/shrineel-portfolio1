const links = document.querySelectorAll('.chapter-links a');
const sections = document.querySelectorAll('.chapter');
const chapterCount = document.getElementById('chapterCount');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

let currentIndex = 0;

function setActive(index) {
  links.forEach(l => l.classList.remove('active'));
  const activeLink = document.querySelector(`.chapter-links a[data-index="${index}"]`);
  if (activeLink) activeLink.classList.add('active');
  chapterCount.textContent = `0${index + 1} / 06`;
  currentIndex = index;
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const index = Array.from(sections).indexOf(entry.target);
      setActive(index);
    }
  });
}, { threshold: 0.5 });

sections.forEach(section => observer.observe(section));

prevBtn.addEventListener('click', () => {
  const target = Math.max(0, currentIndex - 1);
  sections[target].scrollIntoView({ behavior: 'smooth' });
});

nextBtn.addEventListener('click', () => {
  const target = Math.min(sections.length - 1, currentIndex + 1);
  sections[target].scrollIntoView({ behavior: 'smooth' });
});

setActive(0);

document.querySelectorAll('.work-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.parentElement.classList.toggle('open');
  });
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('visible');
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

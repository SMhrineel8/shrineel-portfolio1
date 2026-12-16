// 1. Custom Cursor + Scroll Progress + Footer Year + Mobile Menu
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
window.addEventListener('mousemove', (e) => {
  if (!dot || !ring) return;
  dot.style.left = `${e.clientX}px`;
  dot.style.top = `${e.clientY}px`;
  ring.style.left = `${e.clientX}px`;
  ring.style.top = `${e.clientY}px`;
});
document.querySelectorAll('[data-cursor="hover"]').forEach(el => {
  el.addEventListener('mouseenter', () => ring?.classList.add('hover'));
  el.addEventListener('mouseleave', () => ring?.classList.remove('hover'));
});

const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${(window.scrollY / max) * 100}%`;
}, { passive: true });

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const burger = document.getElementById('navBurger');
const navLinksEl = document.getElementById('navLinks');
burger?.addEventListener('click', () => navLinksEl.classList.toggle('open'));

// 2. Reveal Observer
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// 3. 3D Flip Cards in Hero
document.querySelectorAll('.flip-card').forEach(card => {
  card.addEventListener('click', () => card.classList.toggle('flipped'));
});

// 4. Scroll-Driven Arch Portal Zoom
const archPortal = document.querySelector('.arch-portal');
window.addEventListener('scroll', () => {
  if (!archPortal) return;
  const rect = archPortal.getBoundingClientRect();
  const center = window.innerHeight * 0.55;
  const dist = Math.max(-1, Math.min(1, (rect.top + rect.height / 2 - center) / window.innerHeight));
  const scale = 1.05 - Math.abs(dist) * 0.12;
  archPortal.style.transform = `scale(${scale.toFixed(3)})`;
}, { passive: true });

// 5. 3D Perspective Work Carousel
const cCards = document.querySelectorAll('.c-card');
const cCounter = document.getElementById('cCounter');
let cIdx = 1;

function updateCarousel(idx) {
  cIdx = (idx + cCards.length) % cCards.length;
  cCards.forEach((c, i) => c.classList.toggle('active', i === cIdx));
  cCounter.textContent = `0${cIdx + 1} / 0${cCards.length}`;
}
cCards.forEach(c => c.addEventListener('click', () => updateCarousel(Number(c.dataset.idx))));
document.getElementById('cPrev').addEventListener('click', () => updateCarousel(cIdx - 1));
document.getElementById('cNext').addEventListener('click', () => updateCarousel(cIdx + 1));

// 6. Interactive Project Output Previews
const DEMOS = {
  equities: {
    reliance: { title: 'RELIANCE.NS · Structured Synthesis (Sample)', text: 'Workflow: Fetch NSE snapshot → NVIDIA NIM API summary → Flag data-quality gaps before analyst review. Status: Working prototype.' },
    tcs: { title: 'TCS.NS · Structured Synthesis (Sample)', text: 'Workflow: Compare sector multiples → Extract margin commentary → Output structured notebook brief for human verification.' }
  },
  counterfactual: {
    base: { title: 'Base Input Probe', text: 'Logs model prediction + self-explanation baseline before applying controlled token-level counterfactual edits.' },
    swap: { title: 'Counterfactual Perturbation', text: 'Swaps key causal entity in prompt → Measures whether model explanation shifts consistently with actual output.' }
  },
  ops: {
    reprise: { title: 'IPG Mediabrands — Reprise', text: '54+ accounts across 9+ markets · 33+ Search Query Reports · Amazon WFS pacing · Sizmek & Bing in Looker Studio.' },
    dadia: { title: 'GD Dadia & Company', text: '10+ B2B client relationships · Standardized quotations, vendor follow-ups, invoicing, and GST workflows in Tally.' }
  }
};

document.querySelectorAll('.demo-tabs').forEach(group => {
  const demoId = group.dataset.demo;
  group.querySelectorAll('.d-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      group.querySelectorAll('.d-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const d = DEMOS[demoId][tab.dataset.key];
      document.getElementById(`demo-${demoId}`).innerHTML = `<strong>${d.title}</strong><p>${d.text}</p>`;
    });
  });
});

// 7. Scroll-Triggered 2D Gravity + Collision + Draggable Stack Bubbles
const STACK = [
  { name: 'Claude', cat: 'ai', label: 'AI & LLMs', style: 'ember', r: 44, desc: 'Primary thinking and prototyping partner for scoping workflows and testing prompt reliability.' },
  { name: 'Claude Code', cat: 'ai', label: 'AI & LLMs', style: 'ink', r: 46, desc: 'Agentic coding workflow for iterating on prototypes, scripts, and web builds rapidly.' },
  { name: 'Claude Cowork', cat: 'ai', label: 'AI & LLMs', style: '', r: 46, desc: 'Collaborative AI workspace for structured analysis, documentation, and operations.' },
  { name: 'NVIDIA NIM', cat: 'ai', label: 'AI & LLMs', style: 'ember', r: 44, desc: 'Explored API-backed model inference for the Indian Equities Research Terminal prototype.' },
  { name: 'ChatGPT', cat: 'ai', label: 'AI & LLMs', style: '', r: 40, desc: 'Prompt engineering and comparative model testing across research workflows.' },
  { name: 'Cursor', cat: 'ai', label: 'AI & LLMs', style: 'ink', r: 38, desc: 'AI-assisted IDE for writing, refactoring, and debugging Python and web builds.' },
  { name: 'Codex', cat: 'ai', label: 'AI & LLMs', style: '', r: 36, desc: 'Code generation and API integration experimentation across prototypes.' },
  { name: 'Python', cat: 'ml', label: 'Python & ML', style: 'ink', r: 44, desc: 'Core language for research scripts, model experiments, and API prototypes.' },
  { name: 'PyTorch', cat: 'ml', label: 'Python & ML', style: 'ember', r: 42, desc: 'Used in independent research exploring counterfactual self-interpretation.' },
  { name: 'Transformers', cat: 'ml', label: 'Python & ML', style: '', r: 46, desc: 'Hugging Face library for loading, probing, and evaluating language models.' },
  { name: 'pandas', cat: 'ml', label: 'Python & ML', style: '', r: 38, desc: 'Structured data cleaning, transformation, and quality checks before analysis.' },
  { name: 'NumPy', cat: 'ml', label: 'Python & ML', style: '', r: 36, desc: 'Numerical computation supporting Python ML experiments.' },
  { name: 'scikit-learn', cat: 'ml', label: 'Python & ML', style: '', r: 44, desc: 'Evaluation metrics and analysis pipelines in the counterfactual repo.' },
  { name: 'Colab', cat: 'ml', label: 'Python & ML', style: '', r: 36, desc: 'Notebook environment used to prototype the Indian Equities Research Terminal.' },
  { name: 'Looker Studio', cat: 'ops', label: 'Operations & BI', style: 'ink', r: 46, desc: 'Sizmek and Microsoft Bing campaign reporting across 54+ accounts at Reprise.' },
  { name: 'Excel', cat: 'ops', label: 'Operations & BI', style: '', r: 36, desc: 'Pacing trackers, 33+ Search Query Reports, and post-buy analyses.' },
  { name: 'Sheets', cat: 'ops', label: 'Operations & BI', style: '', r: 38, desc: 'Standardized trackers and templates for recurring coordination tasks.' },
  { name: 'Tally', cat: 'ops', label: 'Operations & BI', style: 'ember', r: 38, desc: 'Invoicing, purchase/sales records, expenses, and GST workflows at GD Dadia & Co.' }
];

const arena = document.getElementById('bubbleArena');
const bodies = [];

function initPhysics() {
  const W = arena.clientWidth || 900;
  STACK.forEach((item, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = `stack-bubble ${item.style}`;
    el.dataset.cat = item.cat;
    el.textContent = item.name;
    el.style.width = `${item.r * 2}px`;
    el.style.height = `${item.r * 2}px`;
    arena.appendChild(el);

    const body = {
      el, item, r: item.r,
      x: 60 + ((i * 73) % (W - 120)),
      y: -40 - Math.floor(i / 6) * 70,
      vx: (Math.random() - 0.5) * 2.5,
      vy: 0,
      drag: false
    };

    let offsetX = 0, offsetY = 0;
    el.addEventListener('pointerdown', (e) => {
      body.drag = true;
      const rect = arena.getBoundingClientRect();
      offsetX = e.clientX - rect.left - body.x;
      offsetY = e.clientY - rect.top - body.y;
      el.setPointerCapture(e.pointerId);
      document.getElementById('rCat').textContent = item.label;
      document.getElementById('rName').textContent = item.name;
      document.getElementById('rDesc').textContent = item.desc;
    });
    el.addEventListener('pointermove', (e) => {
      if (!body.drag) return;
      const rect = arena.getBoundingClientRect();
      const nx = e.clientX - rect.left - offsetX;
      const ny = e.clientY - rect.top - offsetY;
      body.vx = (nx - body.x) * 0.4;
      body.vy = (ny - body.y) * 0.4;
      body.x = nx; body.y = ny;
    });
    el.addEventListener('pointerup', () => { body.drag = false; });
    bodies.push(body);
  });

  function step() {
    const W = arena.clientWidth, H = arena.clientHeight;
    for (let i = 0; i < bodies.length; i++) {
      const b = bodies[i];
      if (!b.drag) {
        b.vy += 0.35;
        b.vx *= 0.99;
        b.vy *= 0.99;
        b.x += b.vx;
        b.y += b.vy;

        if (b.x < b.r) { b.x = b.r; b.vx *= -0.6; }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -0.6; }
        if (b.y > H - b.r - 12) { b.y = H - b.r - 12; b.vy *= -0.5; }
      }
      for (let j = i + 1; j < bodies.length; j++) {
        const o = bodies[j];
        const dx = o.x - b.x, dy = o.y - b.y;
        const dist = Math.hypot(dx, dy) || 1;
        const minDist = b.r + o.r + 3;
        if (dist < minDist) {
          const overlap = (minDist - dist) * 0.5;
          const nx = dx / dist, ny = dy / dist;
          if (!b.drag) { b.x -= nx * overlap; b.y -= ny * overlap; }
          if (!o.drag) { o.x += nx * overlap; o.y += ny * overlap; }
          const dvx = b.vx - o.vx, dvy = b.vy - o.vy;
          const dotP = dvx * nx + dvy * ny;
          if (dotP > 0) {
            if (!b.drag) { b.vx -= dotP * nx * 0.5; b.vy -= dotP * ny * 0.5; }
            if (!o.drag) { o.vx += dotP * nx * 0.5; o.vy += dotP * ny * 0.5; }
          }
        }
      }
      b.el.style.transform = `translate(${b.x - b.r}px, ${b.y - b.r}px)`;
    }
    requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

let physicsStarted = false;
const stackObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !physicsStarted) {
    physicsStarted = true;
    initPhysics();
  }
}, { threshold: 0.25 });
stackObserver.observe(document.getElementById('stack'));

document.querySelectorAll('.s-filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.s-filter').forEach(f => f.classList.remove('active'));
    btn.classList.add('active');
    const cat = btn.dataset.cat;
    document.querySelectorAll('.stack-bubble').forEach(b => {
      b.classList.toggle('dimmed', cat !== 'all' && b.dataset.cat !== cat);
    });
  });
});

// 8. Orbital Journey Timeline
const JOURNEY = [
  {
    year: '2024—', idx: '01 / 04', type: 'EXPERIENCE',
    org: 'GD Dadia & Company', role: 'Partner, Business Operations & Product Development · 2024–Present',
    bullets: [
      'Supported new product-line development and B2B outreach, contributing to 10+ new client relationships.',
      'Coordinate customers and vendors; maintain purchase/sales documentation, invoicing, expense records, and GST workflows in Tally.',
      'Identify recurring coordination and documentation tasks that can be standardized through trackers and templates.'
    ]
  },
  {
    year: '2023—24', idx: '02 / 04', type: 'EXPERIENCE',
    org: 'IPG Mediabrands — Reprise', role: 'Paid Media Executive · 2023–2024',
    bullets: [
      'Supported campaign operations across 54+ accounts in 9+ international markets; monitored pacing and recommended adjustments.',
      'Produced Search Query Reports for 33+ accounts and recurring post-buy analyses.',
      'Performed account hygiene checks and supported Amazon WFS pacing plus Sizmek/Microsoft Bing reporting in Looker Studio.'
    ]
  },
  {
    year: '2022—23', idx: '03 / 04', type: 'EXPERIENCE',
    org: 'Publicis Groupe — Starcom', role: 'Branded Content Intern · 2022–2023',
    bullets: [
      'Coordinated branded-content deliverables with TVF, JioSaavn, and Disney+ Hotstar.',
      'Conducted competitor research and prepared campaign decks and weekly industry emailers for Taco Bell, Ensure, and Hajmola.'
    ]
  },
  {
    year: '2019—22', idx: '04 / 04', type: 'EDUCATION',
    org: 'Atlas SkillTech University', role: 'B.Com, Business of Management & Entrepreneurship · GPA 7.25 · BME Fellowship',
    bullets: [
      'Completed undergraduate degree in Business of Management & Entrepreneurship.',
      'Awarded the BME Fellowship.'
    ]
  }
];

document.querySelectorAll('.dial-node').forEach(node => {
  node.addEventListener('click', () => {
    document.querySelectorAll('.dial-node').forEach(n => n.classList.remove('active'));
    node.classList.add('active');
    const j = JOURNEY[Number(node.dataset.j)];
    document.getElementById('dialYear').textContent = j.year;
    document.getElementById('dialIdx').textContent = j.idx;
    document.getElementById('jType').textContent = j.type;
    document.getElementById('jOrg').textContent = j.org;
    document.getElementById('jRole').textContent = j.role;
    document.getElementById('jBullets').innerHTML = j.bullets.map(b => `<li>${b}</li>`).join('');
  });
});

// 9. Copy Email Button
const copyBtn = document.getElementById('copyEmailBtn');
copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText('shrineeldadia@gmail.com');
  copyBtn.textContent = 'Copied shrineeldadia@gmail.com ✓';
  setTimeout(() => { copyBtn.textContent = 'Copy shrineeldadia@gmail.com'; }, 2200);
});

// 1. Scroll Progress Bar & Reveal Observer
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${(window.scrollY / max) * 100}%`;
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// 2. Hero Mouse Parallax on Floating Cards
document.getElementById('hero').addEventListener('mousemove', (e) => {
  const x = (e.clientX / window.innerWidth - 0.5);
  const y = (e.clientY / window.innerHeight - 0.5);
  document.querySelectorAll('.float-card').forEach(card => {
    const speed = Number(card.dataset.speed);
    card.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
  });
});

// 3. 3D Perspective Work Carousel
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

// 4. Interactive Project Output Previews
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

// 5. Draggable Stack Bubble Arena
const STACK = [
  { name: 'Claude', cat: 'ai', label: 'AI & LLMs', style: 'ember', desc: 'Primary thinking and prototyping partner for scoping workflows and testing prompt reliability.' },
  { name: 'Claude Code', cat: 'ai', label: 'AI & LLMs', style: 'ink', desc: 'Agentic coding workflow for iterating on prototypes, scripts, and web builds rapidly.' },
  { name: 'Claude Cowork', cat: 'ai', label: 'AI & LLMs', style: '', desc: 'Collaborative AI workspace for structured analysis, documentation, and operations.' },
  { name: 'NVIDIA NIM', cat: 'ai', label: 'AI & LLMs', style: 'ember', desc: 'Explored API-backed model inference for the Indian Equities Research Terminal prototype.' },
  { name: 'ChatGPT', cat: 'ai', label: 'AI & LLMs', style: '', desc: 'Prompt engineering and comparative model testing across research workflows.' },
  { name: 'Cursor', cat: 'ai', label: 'AI & LLMs', style: 'ink', desc: 'AI-assisted IDE for writing, refactoring, and debugging Python and web builds.' },
  { name: 'OpenAI Codex', cat: 'ai', label: 'AI & LLMs', style: '', desc: 'Code generation and API integration experimentation across prototypes.' },
  { name: 'Python', cat: 'ml', label: 'Python & ML', style: 'ink', desc: 'Core language for research scripts, model experiments, and API prototypes.' },
  { name: 'PyTorch', cat: 'ml', label: 'Python & ML', style: 'ember', desc: 'Used in independent research exploring counterfactual self-interpretation.' },
  { name: 'Transformers', cat: 'ml', label: 'Python & ML', style: '', desc: 'Hugging Face library for loading, probing, and evaluating language models.' },
  { name: 'pandas', cat: 'ml', label: 'Python & ML', style: '', desc: 'Structured data cleaning, transformation, and quality checks before analysis.' },
  { name: 'NumPy', cat: 'ml', label: 'Python & ML', style: '', desc: 'Numerical computation supporting Python ML experiments.' },
  { name: 'scikit-learn', cat: 'ml', label: 'Python & ML', style: '', desc: 'Evaluation metrics and analysis pipelines in the counterfactual repo.' },
  { name: 'Google Colab', cat: 'ml', label: 'Python & ML', style: '', desc: 'Notebook environment used to prototype the Indian Equities Research Terminal.' },
  { name: 'Looker Studio', cat: 'ops', label: 'Operations & BI', style: 'ink', desc: 'Sizmek and Microsoft Bing campaign reporting across 54+ accounts at Reprise.' },
  { name: 'Excel', cat: 'ops', label: 'Operations & BI', style: '', desc: 'Pacing trackers, 33+ Search Query Reports, and post-buy analyses.' },
  { name: 'Google Sheets', cat: 'ops', label: 'Operations & BI', style: '', desc: 'Standardized trackers and templates for recurring coordination tasks.' },
  { name: 'Tally', cat: 'ops', label: 'Operations & BI', style: 'ember', desc: 'Invoicing, purchase/sales records, expenses, and GST workflows at GD Dadia & Co.' }
];

const arena = document.getElementById('bubbleArena');
function buildBubbles() {
  arena.innerHTML = '';
  const w = arena.clientWidth || 900;
  const cols = 6;
  STACK.forEach((item, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `stack-bubble ${item.style}`;
    b.dataset.cat = item.cat;
    b.textContent = item.name;

    const col = i % cols;
    const row = Math.floor(i / cols);
    const left = Math.min(w - 150, Math.max(16, (col * (w / cols)) + (row % 2 ? 22 : 8)));
    const top = 28 + row * 102 + (col % 2 ? 18 : 0);
    b.style.left = `${left}px`;
    b.style.top = `${top}px`;

    let dragging = false, startX, startY, origX, origY, moved = false;
    b.addEventListener('pointerdown', (e) => {
      dragging = true; moved = false;
      startX = e.clientX; startY = e.clientY;
      origX = parseFloat(b.style.left); origY = parseFloat(b.style.top);
      b.setPointerCapture(e.pointerId);
    });
    b.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      b.style.left = `${Math.max(8, Math.min(arena.clientWidth - b.offsetWidth - 8, origX + dx))}px`;
      b.style.top = `${Math.max(8, Math.min(arena.clientHeight - b.offsetHeight - 8, origY + dy))}px`;
    });
    b.addEventListener('pointerup', () => {
      dragging = false;
      document.getElementById('rCat').textContent = item.label;
      document.getElementById('rName').textContent = item.name;
      document.getElementById('rDesc').textContent = item.desc;
    });
    arena.appendChild(b);
  });
}
buildBubbles();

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

// 6. Orbital Journey Timeline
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

// 7. Copy Email Button
const copyBtn = document.getElementById('copyEmailBtn');
copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText('shrineeldadia@gmail.com');
  copyBtn.textContent = 'Copied shrineeldadia@gmail.com ✓';
  setTimeout(() => { copyBtn.textContent = 'Copy shrineeldadia@gmail.com'; }, 2200);
});

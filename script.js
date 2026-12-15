// 1. Periodic Table of Stack Data (from Shrineel's Resume)
const STACK = [
  { num: '01', sym: 'Cl', name: 'Claude', cat: 'ai', label: 'AI & LLMs', desc: 'Primary thinking and prototyping partner for scoping workflows, drafting structured specs, and testing prompt reliability.', use: 'AI Prototyping & Workflow Design' },
  { num: '02', sym: 'Cc', name: 'Claude Code', cat: 'ai', label: 'AI & LLMs', desc: 'Agentic coding workflow for iterating on prototypes, scripts, and web builds rapidly.', use: 'Technical Prototyping' },
  { num: '03', sym: 'Cw', name: 'Claude Cowork', cat: 'ai', label: 'AI & LLMs', desc: 'Collaborative AI workspace used for structured analysis, documentation, and operational tasks.', use: 'Operations & Enablement' },
  { num: '04', sym: 'Gp', name: 'ChatGPT', cat: 'ai', label: 'AI & LLMs', desc: 'Prompt engineering and comparative model testing across research and drafting workflows.', use: 'Prompt Engineering' },
  { num: '05', sym: 'Nv', name: 'NVIDIA NIM', cat: 'ai', label: 'AI & LLMs', desc: 'Explored API-backed model inference for the AI-Enabled Indian Equities Research Terminal prototype.', use: 'Equities Research Terminal' },
  { num: '06', sym: 'Cu', name: 'Cursor', cat: 'dev', label: 'Dev & Notebooks', desc: 'AI-assisted IDE for writing, refactoring, and debugging Python and web prototypes.', use: 'Prototype Development' },
  { num: '07', sym: 'Cx', name: 'OpenAI Codex', cat: 'ai', label: 'AI & LLMs', desc: 'Code generation and API integration experimentation across prototype builds.', use: 'API Prototyping' },
  { num: '08', sym: 'Py', name: 'Python', cat: 'ml', label: 'Python & ML', desc: 'Core language for research scripts, model experiments, and API-backed prototypes.', use: 'Counterfactual Self-Interpretation' },
  { num: '09', sym: 'Pt', name: 'PyTorch', cat: 'ml', label: 'Python & ML', desc: 'Used in independent research exploring counterfactual self-interpretation in language models.', use: 'Language Model Experiments' },
  { num: '10', sym: 'Hf', name: 'Transformers', cat: 'ml', label: 'Python & ML', desc: 'Hugging Face library for loading, probing, and evaluating language models.', use: 'Counterfactual Self-Interpretation' },
  { num: '11', sym: 'Pd', name: 'pandas', cat: 'ml', label: 'Python & ML', desc: 'Structured data cleaning, transformation, and quality verification before analysis.', use: 'Data QA & Analysis' },
  { num: '12', sym: 'Np', name: 'NumPy', cat: 'ml', label: 'Python & ML', desc: 'Numerical computation supporting Python ML experiments and data pipelines.', use: 'ML Prototyping' },
  { num: '13', sym: 'Sk', name: 'scikit-learn', cat: 'ml', label: 'Python & ML', desc: 'Evaluation metrics and analytical modeling in the counterfactual interpretation repo.', use: 'Model Evaluation' },
  { num: '14', sym: 'Gc', name: 'Google Colab', cat: 'dev', label: 'Dev & Notebooks', desc: 'Notebook environment used to prototype the Bloomberg-style Indian Equities Research Terminal.', use: 'Interactive Notebooks' },
  { num: '15', sym: 'Ls', name: 'Looker Studio', cat: 'ops', label: 'Operations & BI', desc: 'Built and supported Sizmek and Microsoft Bing campaign reporting at IPG Mediabrands - Reprise.', use: '54+ Accounts Reporting' },
  { num: '16', sym: 'Ex', name: 'Excel', cat: 'ops', label: 'Operations & BI', desc: 'Pacing trackers, Search Query Reports (33+ accounts), and post-buy campaign analyses.', use: 'Media & Business Ops' },
  { num: '17', sym: 'Gs', name: 'Google Sheets', cat: 'ops', label: 'Operations & BI', desc: 'Standardized trackers and operational templates for recurring coordination tasks.', use: 'Workflow Standardization' },
  { num: '18', sym: 'Tl', name: 'Tally', cat: 'ops', label: 'Operations & BI', desc: 'Maintained invoicing, purchase/sales records, expenses, and GST workflows at GD Dadia & Co.', use: 'Business Operations' }
];

const periodicGrid = document.getElementById('periodicGrid');
const inspectorCat = document.getElementById('inspectorCat');
const inspectorSym = document.getElementById('inspectorSym');
const inspectorName = document.getElementById('inspectorName');
const inspectorDesc = document.getElementById('inspectorDesc');
const inspectorUse = document.getElementById('inspectorUse');

function renderStack(filter = 'all') {
  periodicGrid.innerHTML = '';
  STACK.forEach((item, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'element-tile';
    if (idx === 0) btn.classList.add('active');
    if (filter !== 'all' && item.cat !== filter) btn.classList.add('dimmed');

    btn.innerHTML = `
      <span class="el-num">${item.num}</span>
      <span class="el-sym">${item.sym}</span>
      <span class="el-name">${item.name}</span>
    `;

    btn.addEventListener('click', () => {
      document.querySelectorAll('.element-tile').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      inspectorCat.textContent = item.label;
      inspectorSym.textContent = item.sym;
      inspectorName.textContent = item.name;
      inspectorDesc.textContent = item.desc;
      inspectorUse.textContent = `Used across: ${item.use}`;
    });

    periodicGrid.appendChild(btn);
  });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderStack(btn.dataset.filter);
  });
});

renderStack();

// 2. Horizontal Work Deck Switcher
document.querySelectorAll('.work-spine').forEach(spine => {
  spine.addEventListener('click', () => {
    document.querySelectorAll('.work-card').forEach(c => c.classList.remove('active'));
    spine.closest('.work-card').classList.add('active');
  });
});

// 3. Credentials Active Highlight
document.querySelectorAll('.cred-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.cred-item').forEach(c => c.classList.remove('active'));
    item.classList.add('active');
  });
});

// 4. Interactive Experience & Education Timeline
const EXPERIENCES = [
  {
    badge: 'EXPERIENCE',
    year: '2024—',
    company: 'GD Dadia & Company',
    role: 'Partner, Business Operations & Product Development · 2024–Present',
    bullets: [
      'Supported new product-line development and B2B outreach, contributing to 10+ new client relationships.',
      'Coordinate customers and vendors; maintain purchase/sales documentation, invoicing, expense records, and GST workflows in Tally.',
      'Identify recurring coordination and documentation tasks that can be standardized through trackers, templates, and digital workflows.'
    ]
  },
  {
    badge: 'EXPERIENCE',
    year: '2023—24',
    company: 'IPG Mediabrands — Reprise',
    role: 'Paid Media Executive · 2023–2024',
    bullets: [
      'Supported campaign operations across 54+ accounts in 9+ international markets; monitored pacing against targets and investigated variances.',
      'Produced Search Query Reports for 33+ accounts and recurring post-buy analyses.',
      'Performed account hygiene checks and supported Amazon WFS pacing plus Sizmek/Microsoft Bing reporting in Looker Studio.'
    ]
  },
  {
    badge: 'EXPERIENCE',
    year: '2022—23',
    company: 'Publicis Groupe — Starcom',
    role: 'Branded Content Intern · 2022–2023',
    bullets: [
      'Coordinated branded-content deliverables with TVF, JioSaavn, and Disney+ Hotstar.',
      'Conducted competitor research and prepared campaign decks and weekly industry emailers for Taco Bell, Ensure, and Hajmola.'
    ]
  },
  {
    badge: 'EDUCATION',
    year: '2019—22',
    company: 'Atlas SkillTech University',
    role: 'B.Com, Business of Management & Entrepreneurship · GPA: 7.25 · BME Fellowship',
    bullets: [
      'Completed undergraduate degree in Business of Management & Entrepreneurship.',
      'Awarded the BME Fellowship.'
    ]
  }
];

document.querySelectorAll('.exp-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.exp-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const data = EXPERIENCES[Number(tab.dataset.exp)];
    document.getElementById('expBadge').textContent = data.badge;
    document.getElementById('expBigYear').textContent = data.year;
    document.getElementById('expCompany').textContent = data.company;
    document.getElementById('expRole').textContent = data.role;
    document.getElementById('expBullets').innerHTML = data.bullets.map(b => `<li>${b}</li>`).join('');
  });
});

// 5. Highlight Top Nav Link on Scroll
const navLinks = document.querySelectorAll('.nav-links a');
const observedSections = document.querySelectorAll('main section[id]');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.35 });

observedSections.forEach(sec => navObserver.observe(sec));

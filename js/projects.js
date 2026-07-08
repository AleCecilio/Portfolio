/* ══════════════════════════════════════════════════════════
   PROJECTS DATA
   Estrutura preparada para crescer: cada projeto tem um
   "status" — 'published' (com página própria completa) ou
   'locked' (aparece apenas como "Projeto em desenvolvimento").
   Para publicar um novo projeto no futuro, basta trocar seu
   status para 'published' e preencher os campos de conteúdo
   (subtitle, intro, highlights, tech, value, github...).
══════════════════════════════════════════════════════════ */
const PROJECTS = [
  {
    id: 'entertainment-industry-performance-analysis',
    status: 'published',
    area: 'Cinema & Literatura · Ciência de Dados',
    title: 'Entertainment Industry Performance Analysis',
    subtitle: 'Cinema vs. Literatura: volume, qualidade e rentabilidade na indústria do entretenimento',
    desc: 'Catálogo unificado de cinema (TMDB) e literatura (Goodreads) para comparar volume de produção, qualidade percebida e retorno financeiro entre as duas indústrias, do dado bruto ao dashboard.',
    tags: ['Python', 'Pandas & NumPy', 'SciPy', 'Matplotlib & Seaborn', 'Plotly', 'SQLAlchemy / SQLite', 'Power BI'],
    github: 'https://github.com/AleCecilio/entertainment_industry_performance_analysis',
    intro: 'O projeto parte de uma pergunta central: produzir mais conteúdo significa produzir conteúdo melhor? Para investigar isso, uni em um catálogo único dois universos de dados raramente comparados diretamente — filmes (TMDB Movies Dataset) e livros (Goodreads) — harmonizando esquemas heterogêneos em um modelo canônico comum. A partir daí, construí uma pipeline analítica completa: da engenharia de dados bruta a um dashboard interativo de negócio, passando por um processo estruturado de análise exploratória em três camadas — univariada, bivariada e multivariada — com tratamento estatístico de outliers e testes de significância.',
    highlights: [
      {
        title: 'Cinema: economia mais volátil com a escala',
        text: 'O volume de blockbusters cresceu de forma explosiva a partir dos anos 1990, mas o ROI mediano seguiu o caminho oposto: a década de 1910 teve o maior retorno mediano (3.500%), contra apenas 75% nos anos 2000 — o auge em volume de produção.'
      },
      {
        title: 'O quadrante mágico dos gêneros',
        text: 'Cruzando nota mediana do público com ROI mediano por gênero, quatro perfis se destacam: Horror une nota baixa a ROI alto, o gênero mais eficiente financeiramente; Animation e Documentary conseguem o raro equilíbrio entre boa crítica e boa rentabilidade; Drama e History são bem avaliados, mas historicamente menos lucrativos.'
      },
      {
        title: 'Cinema é mais polarizado que a literatura',
        text: 'No cinema, a distância entre o gênero mais bem avaliado (Documentary) e o pior avaliado (Horror) passa de 11 pontos. Na literatura, a diferença entre os extremos do top 10 é inferior a 2 pontos — o público de livros avalia os gêneros de forma bem mais homogênea.'
      },
      {
        title: 'O "efeito bolha" de qualidade',
        text: 'Mais volume de obras não reduz a nota média dos livros, que se mantém estável entre 73 e 75 pontos independentemente do gênero. Já os filmes operam historicamente em um patamar mais baixo (60–62 pontos) e com maior variância nos extremos de volume.'
      },
      {
        title: 'Livros geram uma cauda de engajamento mais longa',
        text: 'Apesar de medianas de avaliação parecidas, a dispersão do volume de votos em livros é muito mais extrema: best-sellers literários atingem picos de engajamento absoluto que superam os maiores blockbusters do cinema.'
      },
    ],
    value: [
      'Engenharia de dados ponta a ponta: harmonização de dois esquemas heterogêneos em um catálogo unificado, com persistência em Parquet e SQLite.',
      'Análise exploratória estruturada em três camadas (univariada, bivariada, multivariada), incluindo testes estatísticos e tratamento de outliers via IQR.',
      'Criação de features de negócio (score global, engajamento, quadrante de popularidade) a partir de dados brutos.',
      'Storytelling analítico orientado a decisão, consolidado em notebooks de analytics de negócio e um dashboard interativo de 4 páginas em Power BI.',
      'Organização do projeto em módulos Python reutilizáveis, pensados para atender tanto o pipeline de livros quanto o de filmes.',
    ],
    ctaText: 'Quer ver a pipeline completa, os 20 notebooks e o dashboard interativo? O repositório reúne todo o código, os gráficos e o relatório completo da análise.',
  },
  { id: 'books', status: 'locked' },
  { id: 'economia', status: 'locked' },
  { id: 'f1', status: 'locked' },
];

/* ══════════════════════════════════════════════════════════
   ÍCONES (inline SVG — sem emojis)
══════════════════════════════════════════════════════════ */
const ICON_LOCK = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>`;
const ICON_ARROW = `<svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`;
const ICON_EXTERNAL = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14L21 3"/></svg>`;
const ICON_GITHUB = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/></svg>`;

/* ══════════════════════════════════════════════════════════
   RENDER — cards
══════════════════════════════════════════════════════════ */
function renderCard(p) {
  if (p.status === 'locked') {
    return `
      <div class="project-card project-card-locked" aria-disabled="true">
        <div class="locked-inner">
          <span class="locked-icon">${ICON_LOCK}</span>
          <span class="locked-label">Projeto em desenvolvimento</span>
        </div>
      </div>
    `;
  }

  return `
    <div class="project-card" onclick="openProject('${p.id}')" role="button" tabindex="0">
      <div class="card-area">${p.area}</div>
      <h3 class="card-title">${p.title}</h3>
      <p class="card-desc">${p.desc}</p>
      <div class="card-tags">
        ${p.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}
      </div>
      <span class="card-cta">Ver projeto ${ICON_ARROW}</span>
    </div>
  `;
}

function renderProjects() {
  const home = document.getElementById('homeProjectsGrid');
  const all  = document.getElementById('allProjectsGrid');
  if (home) home.innerHTML = PROJECTS.slice(0, 3).map(renderCard).join('');
  if (all)  all.innerHTML  = PROJECTS.map(renderCard).join('');
}

/* ══════════════════════════════════════════════════════════
   RENDER — página individual do projeto
══════════════════════════════════════════════════════════ */
function openProject(id) {
  const p = PROJECTS.find(x => x.id === id && x.status === 'published');
  if (!p) return;

  document.getElementById('detailContent').innerHTML = `
    <div class="detail-hero">
      <div class="detail-area">${p.area}</div>
      <h1 class="detail-title">${p.title}</h1>
      <p class="detail-subtitle">${p.subtitle}</p>
      <div class="detail-hero-actions">
        <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-green">
          Ver projeto no GitHub ${ICON_EXTERNAL}
        </a>
        <button class="btn btn-outline" onclick="go('projects')">Voltar para projetos</button>
      </div>
    </div>

    <div class="detail-body">
      <div class="detail-content">
        <div class="detail-block">
          <h3>Sobre o projeto</h3>
          <p>${p.intro}</p>
        </div>

        <div class="detail-block">
          <h3>Principais análises e achados</h3>
          <div class="highlight-list">
            ${p.highlights.map(h => `
              <div class="insight-item">
                <strong>${h.title}</strong>
                <span>${h.text}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="detail-block">
          <h3>O que este projeto evidencia</h3>
          <ul>${p.value.map(v => `<li>${v}</li>`).join('')}</ul>
        </div>

        <div class="detail-cta-block">
          <h3>Explore o projeto completo</h3>
          <p>${p.ctaText}</p>
          <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-green">
            ${ICON_GITHUB} Acessar repositório no GitHub
          </a>
        </div>
      </div>

      <div class="detail-sidebar">
        <div class="sidebar-block">
          <h4>Tecnologias &amp; Ferramentas</h4>
          <div class="sidebar-tags">${p.tags.map(t => `<span class="card-tag">${t}</span>`).join('')}</div>
        </div>
        <div class="sidebar-block">
          <h4>Repositório</h4>
          <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-green" style="width:100%;justify-content:center;display:flex">
            Ver no GitHub
          </a>
        </div>
        <div class="sidebar-block">
          <h4>Status</h4>
          <div class="status-badge"><span class="status-dot"></span>Projeto concluído</div>
        </div>
      </div>
    </div>
  `;
  go('detail');
}

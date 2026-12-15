/* ══════════════════════════════════════════════════════════
   PROJECTS DATA
   Cada projeto tem um "status": 'published' (com página própria
   completa) ou 'locked' (aparece como "Projeto em desenvolvimento").
   Campos opcionais: powerbi (link do dashboard publicado),
   context (origem do projeto) e gallery (prints e GIFs).
   As mídias ficam em assets/images/projects/<id>/
══════════════════════════════════════════════════════════ */
const IMG_BASE = 'assets/images/projects/';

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
    gallery: [
      {
        title: 'Dashboard interativo (Power BI)',
        layout: 'wide',
        items: [
          { src: 'dashboard-analise-financeira-cinema.gif', alt: 'Dashboard: máquina do tempo financeira do cinema', caption: 'A máquina do tempo financeira do cinema: investimento, faturamento e ROI ajustados pela inflação (base 2023), navegáveis por década.' },
          { src: 'dashboard-dinamica-generos.gif', alt: 'Dashboard: dinâmica de gêneros', caption: 'Dinâmica de gêneros: volume produtivo vs. percepção de qualidade, com o "efeito bolha" navegável por mídia.' },
          { src: 'dashboard-distribuicao-engajamento.gif', alt: 'Dashboard: distribuição e engajamento', caption: 'Panorama do mercado: volume de catálogo, total de votos e distribuição da qualidade — literatura vs. cinema.' },
          { src: 'dashboard-quadrante-magico.gif', alt: 'Dashboard: quadrante mágico do cinema', caption: 'Rentabilidade vs. qualidade: o quadrante mágico do cinema, filtrável por gênero.' },
        ]
      },
      {
        title: 'Gráficos da análise (Python)',
        layout: 'grid',
        items: [
          { src: 'cinema_blockbuster_decada_vs_impacto_economico.png', alt: 'Blockbusters por década vs. impacto econômico', caption: 'Blockbusters por década vs. impacto econômico.' },
          { src: 'cinema_rentabilidade_decada.png', alt: 'Rentabilidade do cinema por década', caption: 'Rentabilidade (ROI mediano) do cinema por década.' },
          { src: 'cinema_quadrante_magico.png', alt: 'Quadrante mágico dos gêneros do cinema', caption: 'O quadrante mágico: nota mediana vs. ROI mediano por gênero.' },
          { src: 'efeito_bolha_vol_obras_vs_publico.png', alt: 'Efeito bolha: volume de obras vs. nota do público', caption: 'Efeito bolha: volume de obras vs. nota do público.' },
          { src: 'cinema_notas_10_generos_mais_produzidos.png', alt: 'Notas dos 10 gêneros mais produzidos no cinema', caption: 'Notas dos 10 gêneros mais produzidos no cinema.' },
          { src: 'literatura_notas_10_generos_mais_produzidos.png', alt: 'Notas dos 10 gêneros mais produzidos na literatura', caption: 'Notas dos 10 gêneros mais produzidos na literatura.' },
          { src: 'teto_engajamento_cine_vs_lit.png', alt: 'Teto de engajamento: cinema vs. literatura', caption: 'Teto de engajamento: cinema vs. literatura.' },
        ]
      },
    ],
    ctaText: 'Quer ver a pipeline completa, os 20 notebooks e o dashboard interativo? O repositório reúne todo o código, os gráficos e o relatório completo da análise.',
  },

  {
    id: 'analise-cyclistic',
    status: 'published',
    area: 'Mobilidade Urbana · Análise de Dados',
    title: 'Análise Cyclistic',
    subtitle: 'Members vs. Casuals: como membros anuais e usuários ocasionais utilizam o sistema de bicicletas compartilhadas Divvy',
    desc: 'Análise de 5,95 milhões de viagens do sistema Divvy (Chicago) para entender como membros anuais e usuários ocasionais pedalam de forma diferente, de Python e PostgreSQL ao dashboard no Power BI.',
    tags: ['Python', 'Pandas & NumPy', 'SciPy', 'Matplotlib & Seaborn', 'PostgreSQL / SQL', 'Power BI'],
    github: 'https://github.com/AleCecilio/Analise_Cyclistic',
    powerbi: 'https://app.powerbi.com/view?r=eyJrIjoiMTkyMTQ1MDQtNDZmMS00MDAwLTk4OTQtNGQ0ZDBmZjA3NmE5IiwidCI6IjU1ZWRkMDA3LTY2ZTItNDllOS1iZWM3LWU1YWIxYzFiYWMyNiJ9',
    context: 'Estudo de caso do curso Google Data Analytics',
    intro: 'Este projeto analisa 12 meses de viagens (de setembro de 2025 a agosto de 2026) do sistema de bicicletas compartilhadas Divvy, em Chicago, com base no estudo de caso Cyclistic do curso Google Data Analytics. A pergunta central é: como os membros anuais (member) e os usuários ocasionais (casual) utilizam as bicicletas de maneira diferente? Percorri o ciclo completo de análise: consolidação e limpeza de mais de 6 milhões de registros em Python, modelagem e consultas em PostgreSQL (fato e dimensão de calendário) e um dashboard interativo de duas páginas no Power BI. Após o tratamento, a análise considerou 5.951.477 viagens.',
    highlights: [
      {
        title: 'O calendário de uso é diferente',
        text: 'Member concentra 76,68% das viagens em dias úteis, com pico na quarta-feira. Casual tem 62,85% em dias úteis, pico no sábado e participação proporcionalmente maior nos fins de semana.'
      },
      {
        title: 'Membros fazem viagens curtas; ocasionais, viagens longas',
        text: '57,03% das viagens de member duram até 10 minutos, contra 44,28% de casual. Acima de 30 minutos, a participação de casual é de 13,62% e a de member, 5,45%. Casual tem duração média maior em todos os dias e períodos analisados.'
      },
      {
        title: 'A localização separa os dois grupos',
        text: 'Entre as viagens que começam em Navy Pier, 75,93% são de casual; em Canal St & Adams St, 77,25% são de member. As estações de maior volume são, em geral, dominadas por um dos grupos.'
      },
      {
        title: 'A bicicleta elétrica predomina nos dois grupos',
        text: 'As elétricas respondem por 72,81% das viagens de casual e por 67,39% das de member.'
      },
      {
        title: 'Horários de pico',
        text: 'As 17h são o horário de maior uso nos dois grupos, mas member também tem pico pela manhã, enquanto casual tem participação relativa maior à noite e na madrugada.'
      },
    ],
    value: [
      'Tratamento de dados em escala: consolidação de 12 arquivos mensais (6,1 milhões de registros), com regras de limpeza documentadas e justificadas para ausências, duplicatas, inconsistências temporais e outliers.',
      'Recuperação de estações ausentes pela estação de referência mais próxima (cKDTree), com validação da chave de estação (99,85% de concordância).',
      'Modelagem relacional e SQL analítico: tabela de viagens e dimensão de calendário no PostgreSQL, com CTEs, funções de janela, FILTER e PERCENTILE_CONT.',
      'Dashboard interativo de duas páginas no Power BI, com painel de filtros e visuais recalculados conforme a seleção.',
      'Rigor na interpretação: os resultados são apresentados como padrões de uso, sem atribuir motivação às viagens, e as limitações do projeto são explicitadas.',
    ],
    gallery: [
      {
        title: 'Dashboard interativo (Power BI)',
        layout: 'wide',
        items: [
          { src: 'dashboard-temporal.gif', alt: 'Dashboard Cyclistic: perfil temporal e comportamental', caption: 'Página 1 — Perfil temporal e comportamental, com painel de filtros.' },
          { src: 'dashboard-deslocamento.gif', alt: 'Dashboard Cyclistic: perfil de deslocamento físico', caption: 'Página 2 — Perfil de deslocamento físico, com filtros por tipo de usuário, tipo de bicicleta e estação.' },
        ]
      },
      {
        title: 'Capturas de tela',
        layout: 'wide',
        items: [
          { src: 'print-temporal.png', alt: 'Dashboard Cyclistic: duração média por mês, proporção de usuários, viagens por dia da semana e por hora', caption: 'Perfil temporal e comportamental: duração média por mês, proporção de usuários e viagens por dia da semana e por hora.' },
          { src: 'print-deslocamento-origem.png', alt: 'Dashboard Cyclistic: deslocamento físico com mapa em modo Origem', caption: 'Perfil de deslocamento físico: tipo de bicicleta, rotas mais utilizadas e estações com mais viagens (modo Origem).' },
          { src: 'print-deslocamento-destino.png', alt: 'Dashboard Cyclistic: deslocamento físico com mapa em modo Destino', caption: 'Estações com mais viagens, modo Destino.' },
        ]
      },
    ],
    ctaText: 'Quer ver os notebooks, as consultas SQL e o código completo? O repositório reúne o tratamento dos dados, as consultas analíticas, o arquivo-fonte do dashboard e o relatório completo da análise.',
  },

  {
    id: 'bellabeat-data-analysis',
    status: 'published',
    area: 'Wearables & Bem-estar · Análise de Dados',
    title: 'Bellabeat Data Analysis',
    subtitle: 'Onde os usuários abandonam o produto: uso passivo, sono e registro manual de peso',
    desc: 'Estudo de caso Bellabeat com dados de dispositivos vestíveis de 35 usuários em 62 dias, para entender onde o produto retém e onde perde o usuário, com dashboard em Power BI projetado no Figma.',
    tags: ['Python', 'SQL', 'Power BI', 'Figma'],
    github: 'https://github.com/AleCecilio/bellabeat_data_analysis',
    powerbi: 'https://app.powerbi.com/view?r=eyJrIjoiMGQ0YWU4MWMtYmQyMi00MzNlLTg2YzYtZTVlYmYxOTYwMzJlIiwidCI6IjU1ZWRkMDA3LTY2ZTItNDllOS1iZWM3LWU1YWIxYzFiYWMyNiJ9',
    context: 'Estudo de Caso II do curso Google Data Analytics',
    intro: 'Este projeto é o Estudo de Caso II da certificação Google Data Analytics. O cenário é o da Bellabeat, fabricante de dispositivos vestíveis e de um aplicativo de bem-estar, e a pergunta central é: em que pontos os usuários deixam de usar o produto e o que isso revela sobre engajamento e retenção? A análise parte de dados de dispositivos vestíveis de 35 usuários ao longo de 62 dias (dataset FitBit Fitness Tracker Data, do Kaggle, que não é da Bellabeat) e percorre o ciclo completo: preparação e tratamento com Python e SQL, segmentação dos usuários e um dashboard interativo de três páginas no Power BI, com identidade visual e navegação projetadas no Figma.',
    highlights: [
      {
        title: 'O uso passivo é retido; o que exige ação é abandonado',
        text: '85,71% dos usuários (30 de 35) usam o aparelho 16 horas por dia ou mais, mas só 34,29% registram o peso e apenas 2 o fazem com frequência.'
      },
      {
        title: 'O funil de adesão mostra onde o produto perde o usuário',
        text: 'Atividade diária e passos por hora cobrem 97,14% da base; o sono cai para 68,57% e o registro de peso para 34,29%.'
      },
      {
        title: 'O registro manual de peso gera atrito',
        text: 'A maior parte dos registros fica na linha de IMC 25 ou acima dela: em geral, só quem tem um problema específico, como sobrepeso, se dá ao trabalho de registrar. Isso também enviesa qualquer leitura feita apenas com esses dados.'
      },
      {
        title: 'O sono é a maior oportunidade de retenção',
        text: '68,57% dos usuários (24 de 35) dormem menos que o ideal ou não registram o sono. O sono médio de 6h 59m fica abaixo da faixa de 7 a 9 horas geralmente recomendada para adultos.'
      },
      {
        title: 'A rotina predominante é leve e previsível',
        text: 'O perfil Rotineiro é o maior da base (cerca de 17 usuários). O movimento sobe por volta das 5h, tem picos no meio do dia e no fim da tarde e cai de forma acentuada depois das 20h.'
      },
    ],
    value: [
      'Ciclo completo do framework do curso (perguntar, preparar, processar, analisar, compartilhar e agir), da pergunta de negócio às recomendações.',
      'Segmentação própria dos usuários por horas de uso, consistência de sono, consistência de peso e perfil de atividade.',
      'Dashboard de três páginas no Power BI (Perfil de Uso, Perfil Físico e Perfil de Sono), com menu lateral e painel de filtros, e identidade visual projetada no Figma.',
      'Tradução dos achados em recomendações de produto, como reduzir o atrito do registro de peso e usar o sono como porta de entrada para a retenção.',
      'Transparência sobre os limites da análise: amostra de 35 usuários, dados de outra marca e de 2016, sem informações demográficas e sem testes estatísticos.',
    ],
    gallery: [
      {
        title: 'Dashboard interativo (Power BI + Figma)',
        layout: 'wide',
        items: [
          { src: 'dashboard-capa-menu.gif', alt: 'Capa do dashboard Bellabeat com menu de páginas', caption: 'Capa do dashboard e menu de navegação entre as páginas analíticas.' },
          { src: 'dashboard-navegacao.gif', alt: 'Navegação entre as páginas do dashboard Bellabeat', caption: 'Navegação entre as páginas analíticas pelo menu lateral.' },
          { src: 'dashboard-filtros.gif', alt: 'Painel de filtros do dashboard Bellabeat', caption: 'Painel de filtros por usuário, data e padrão de uso diário.' },
        ]
      },
    ],
    ctaText: 'Quer ver o tratamento dos dados, as consultas SQL e as conclusões completas? O repositório reúne os notebooks, o código reutilizável, as recomendações para a Bellabeat e as limitações da análise.',
  },

  {
    id: 'digital-entertainment-layoffs',
    status: 'published',
    area: 'Mercado de Tecnologia · Análise de Dados',
    title: 'Digital Entertainment Layoffs',
    subtitle: 'Layoffs no Entretenimento Digital (2020–2026): reestruturação da força de trabalho em Consumer e Media versus as demais indústrias de tecnologia',
    desc: 'Trabalho acadêmico em grupo (PBL) sobre 486 eventos e 113.822 desligamentos no Entretenimento Digital entre 2020 e 2026, comparados ao restante do mercado de tecnologia, com análise estatística, camada SQL e dashboard executivo.',
    tags: ['Python', 'Pandas & NumPy', 'SciPy & Statsmodels', 'Matplotlib & Seaborn', 'PostgreSQL', 'Power BI', 'Figma'],
    github: 'https://github.com/AleCecilio/digital_entertainment_layoffs',
    powerbi: 'https://app.powerbi.com/view?r=eyJrIjoiMGFjNjhhYzItZjk2MC00MzFmLTlkYWQtZTNmZjdlNDcyY2M0IiwidCI6IjU1ZWRkMDA3LTY2ZTItNDllOS1iZWM3LWU1YWIxYzFiYWMyNiJ9',
    context: 'Trabalho acadêmico em grupo (PBL) · Análise de Dados · UEMG Passos',
    intro: 'Este projeto é um trabalho acadêmico em grupo, desenvolvido na disciplina de Análise de Dados do curso de Sistemas de Informação da UEMG – Unidade Passos, com a abordagem PBL (Problem-Based Learning). O estudo investiga a reestruturação e a contração da força de trabalho no Entretenimento Digital — recorte formado pelas categorias Consumer e Media da base pública Layoffs.fyi — e a compara diretamente com as demais indústrias de tecnologia. O recorte reúne 486 eventos e 113.822 desligamentos entre março de 2020 e novembro de 2026. A análise percorre auditoria e limpeza dos dados em Python, uma camada SQL com views analíticas no PostgreSQL, inferência estatística e um dashboard executivo de quatro páginas no Power BI, com layout desenhado no Figma.',
    highlights: [
      {
        title: 'Ciclos compartilhados, amplitude maior',
        text: 'O Entretenimento Digital segue o mesmo calendário das demais indústrias (correlação de Spearman de 0,752), com pico em 2023-Q1 (29.242 desligados), mas com maior amplitude de oscilação: coeficiente de variação de 151,10% contra 94,29%.'
      },
      {
        title: 'Oligopolização do impacto',
        text: 'As 15 empresas mais afetadas concentram 70,53% dos desligamentos do setor (contra 35,83% nas demais indústrias), lideradas por Meta (35,7 mil) e Google (13,7 mil), que somam 43,44%.'
      },
      {
        title: 'Severidade mediana semelhante',
        text: 'O corte mediano do setor é de 16,0%. Consumer (88,41% do volume) faz eventos maiores que Media em volume absoluto, mas com severidade percentual equivalente. Frente às outras indústrias, o corte típico também não difere estatisticamente.'
      },
      {
        title: 'A maturidade da empresa determina a severidade',
        text: 'Post-IPO lidera o volume com corte mediano de 10,5%, enquanto Seed (100%) e Series A (90%) enfrentam cortes quase totais; 13 dos 36 encerramentos ocorrem nesses dois estágios. A taxa de encerramento do setor (7,41%) não difere da das demais indústrias (8,28%).'
      },
      {
        title: 'Polarização geográfica',
        text: 'Os Estados Unidos concentram 77,71% dos desligamentos e a SF Bay Area, sozinha, 60,80% — mais que o dobro do peso do principal polo das demais indústrias (29,32%).'
      },
    ],
    value: [
      'Pipeline de dados completo: auditoria de qualidade, deduplicação, padronização e engenharia de atributos em Python, de 4.675 registros brutos a uma base tratada de 4.655 eventos.',
      'Tratamento estatístico da assimetria: outliers mantidos por representarem reestruturações reais, com medianas, testes não paramétricos (Mann-Whitney, Kruskal-Wallis) e escalas logarítmicas.',
      'Camada SQL no PostgreSQL com 5 views analíticas, consumidas tanto pelo Python quanto pelo Power BI.',
      'Dashboard executivo de 4 páginas no Power BI, com layout, navegação e painel de filtros desenhados no Figma e KPIs baseados na mediana.',
      'Rigor interpretativo: limitações explicitadas (viés de cobertura midiática, nulos estruturais, recorte como proxy de Entretenimento Digital) e ressalva de que os resultados descrevem associações, não causas.',
      'Trabalho colaborativo com abordagem PBL, do problema de negócio às recomendações estratégicas por público.',
    ],
    gallery: [
      {
        title: 'Dashboard interativo (Power BI + Figma)',
        layout: 'wide',
        items: [
          { src: 'dashboard-comparativo-setorial.gif', alt: 'Dashboard: comparativo setorial', caption: 'Comparativo setorial: alternância entre Entretenimento Digital e Outras Indústrias.' },
          { src: 'dashboard-subsegmentos.gif', alt: 'Dashboard: subsegmentos Consumer e Media', caption: 'Subsegmentos: Consumer vs. Media.' },
          { src: 'dashboard-estrutura-geo.gif', alt: 'Dashboard: estrutura corporativa e geografia', caption: 'Estrutura corporativa e geografia: estágios, capital, países e polos.' },
        ]
      },
      {
        title: 'Páginas do dashboard',
        layout: 'wide',
        items: [
          { src: 'print-home.png', alt: 'Dashboard: página Home', caption: 'Home: capa do projeto, descrição e barra de navegação.' },
          { src: 'print-visao-executiva.png', alt: 'Dashboard: visão executiva e dinâmica temporal', caption: 'Visão Executiva & Dinâmica Temporal: KPIs, evolução trimestral, Top 15 empresas e participação por subsegmento.' },
          { src: 'print-estrutura-geografia.png', alt: 'Dashboard: estrutura corporativa e concentração geográfica', caption: 'Estrutura Corporativa & Concentração Geográfica: estágios, dispersão capital × demitidos, Top 10 países e polos.' },
          { src: 'print-sobre-o-case.png', alt: 'Dashboard: sobre o case e metodologia', caption: 'Sobre o Case & Metodologia: contexto, perguntas de negócio, pipeline técnico e principais achados.' },
        ]
      },
      {
        title: 'Análise exploratória (Python)',
        layout: 'wide',
        items: [
          { src: 'eda-concentracao-geografica.png', alt: 'Top 10 países e polos urbanos por volume de desligamentos', caption: 'Concentração geográfica: Top 10 países e Top 10 polos urbanos por volume de desligamentos.' },
          { src: 'eda-severidade-estagio.png', alt: 'Severidade percentual dos cortes por estágio corporativo', caption: 'Severidade percentual dos cortes por estágio corporativo (base inteira, com testes de Kruskal-Wallis e ANOVA).' },
        ]
      },
    ],
    ctaText: 'Quer ver os notebooks, as consultas SQL, as views analíticas e o relatório completo? O repositório reúne todo o pipeline, as figuras da análise exploratória e o arquivo-fonte do dashboard.',
  },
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
  const even = PROJECTS.length === 4; // 4 cards ficam em 2x2, sem card órfão
  if (home) {
    home.innerHTML = PROJECTS.map(renderCard).join('');
    home.classList.toggle('projects-grid-even', even);
  }
  if (all) {
    all.innerHTML = PROJECTS.map(renderCard).join('');
    all.classList.toggle('projects-grid-even', even);
  }
}

/* ══════════════════════════════════════════════════════════
   RENDER — galeria de prints e GIFs
══════════════════════════════════════════════════════════ */
function renderGallery(p) {
  if (!p.gallery || !p.gallery.length) return '';
  return `
    <div class="detail-block">
      <h3>Dashboard e visualizações</h3>
      ${p.gallery.map(g => `
        <div class="media-group">
          <h4 class="media-group-title">${g.title}</h4>
          <div class="media-grid ${g.layout === 'grid' ? 'media-grid-2' : ''}">
            ${g.items.map(it => {
              const src = IMG_BASE + p.id + '/' + it.src;
              return `
              <figure class="media-item">
                <a href="${src}" target="_blank" rel="noopener" class="media-link" title="Abrir em tamanho original">
                  <img src="${src}" alt="${it.alt}" loading="lazy" decoding="async">
                </a>
                <figcaption>${it.caption}</figcaption>
              </figure>`;
            }).join('')}
          </div>
        </div>
      `).join('')}
    </div>
  `;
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
        ${p.powerbi ? `
        <a href="${p.powerbi}" target="_blank" rel="noopener" class="btn btn-outline">
          Abrir dashboard no Power BI ${ICON_EXTERNAL}
        </a>` : ''}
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

        ${renderGallery(p)}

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
        ${p.context ? `
        <div class="sidebar-block">
          <h4>Contexto</h4>
          <p class="sidebar-text">${p.context}</p>
        </div>` : ''}
        <div class="sidebar-block">
          <h4>Repositório</h4>
          <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-green" style="width:100%;justify-content:center;display:flex">
            Ver no GitHub
          </a>
        </div>
        ${p.powerbi ? `
        <div class="sidebar-block">
          <h4>Dashboard</h4>
          <a href="${p.powerbi}" target="_blank" rel="noopener" class="btn btn-outline" style="width:100%;justify-content:center;display:flex">
            Abrir no Power BI
          </a>
        </div>` : ''}
        <div class="sidebar-block">
          <h4>Status</h4>
          <div class="status-badge"><span class="status-dot"></span>Projeto concluído</div>
        </div>
      </div>
    </div>
  `;
  go('detail');
}

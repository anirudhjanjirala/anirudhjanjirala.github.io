import { LabDiscipline, ProcessPhase, ProjectWork } from '../types/portfolio';

export const VOID_PROFILE = {
  name: 'Anirudh Janjirala',
  shortName: 'ANIRUDH',
  location: 'Hyderabad, India',
  availability: 'OPEN FOR FREELANCE PROJECTS · AI SYSTEMS & ENGINEERING ROLES',
  email: 'anirudhjanjirala@gmail.com',
  github: 'https://github.com/anirudhjanjirala',
  linkedin: 'https://www.linkedin.com/in/janjirala-anirudh/',
  education: 'B.Tech in Computer Science & Engineering (2021–2025) · Vaagdevi College of Engineering (JNTUH)',
};

export const WORKS_DATA: ProjectWork[] = [
  {
    id: 'agam-paper-trading',
    num: '01',
    category: 'Full-Stack',
    visualTheme: 'void',
    statusTag: 'FLAGSHIP · AI + FULL-STACK SYSTEM',
    codename: 'Agam-Paper-Trading',
    tagline: 'AI-Assisted Multi-Asset Paper Trading Terminal',
    shortDescription:
      'Open-source paper trading platform covering 40,800+ Equities, 24/7 Crypto, Global Forex, Strategy Backtester, Statutory Tax Engine, and LLM market sentiment workflows.',
    problemStatement:
      'Retail & algorithmic builders lack a zero-lock-in, local-PC multi-asset simulator combining equities, crypto, tax logic, and LLM sentiment reasoning.',
    architectureNote:
      'Next.js 16 + React 19 terminal frontend backed by FastAPI async execution routes, Polars dataframes, SQLAlchemy persistence, and modular LLM agents.',
    highlights: [
      'Next.js 16 + React 19 + Tailwind v4 frontend wired to a high-throughput FastAPI, SQLAlchemy, and Polars engine',
      'Automated LLM-assisted market sentiment reasoning and portfolio risk checks for strategy testing',
      '100% open-source local-PC architecture built cleanly without paid API lock-in',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'FastAPI', 'Polars', 'SQLAlchemy', 'LLM Agents'],
    githubUrl: 'https://github.com/anirudhjanjirala/Agam-Paper-Trading',
    githubLabel: 'View Repository',
  },
  {
    id: 'openvino-keras-prs',
    num: '02',
    category: 'Open Source',
    visualTheme: 'orange',
    statusTag: 'UPSTREAM AI CORE · PR #5081 · #24409',
    codename: 'OpenVINO GenAI & Keras PRs',
    tagline: 'Upstream Fixes for Intel OpenVINO & Keras',
    shortDescription:
      'Targeted upstream Pull Requests solving LLM single-token prompt benchmarking failures in Intel OpenVINO GenAI and dynamic tensor shape validation in Keras.',
    problemStatement:
      'Edge-case tensor shape assertions and single-token prompt arrays caused runtime crashes during LLM benchmarking and graph rearrangement.',
    architectureNote:
      'Diagnosed C++/Python boundary conditions in OpenVINO GenAI benchmark loops and corrected symbolic dimension handling inside Keras ops.rearrange.',
    highlights: [
      'openvinotoolkit/openvino.genai #5081: Resolved single-token prompt IndexError during LLM inference benchmarking',
      'keras-team/keras #24409: Fixed ops.rearrange dynamic tensor shape validation across deep learning graphs',
    ],
    stack: ['Python', 'C++', 'OpenVINO GenAI', 'Keras', 'LLM Inference', 'Deep Learning Ops'],
    githubUrl: 'https://github.com/openvinotoolkit/openvino.genai/pull/5081',
    liveUrl: 'https://github.com/keras-team/keras/pull/24409',
    githubLabel: 'OpenVINO PR #5081',
  },
  {
    id: 'commodity-forecasting',
    num: '03',
    category: 'AI / ML',
    visualTheme: 'graphite',
    statusTag: 'TIME-SERIES & 7-FAMILY AUTOML',
    codename: 'food-commodity-price-forecasting',
    tagline: 'Reproducible Baselines vs. 7 AutoML Families',
    shortDescription:
      '1-week & 4-week commodity price forecasting suite benchmarking classical statistical models against 7 AutoML model families under strict chronological holdout evaluation.',
    problemStatement:
      'Time-series ML benchmarks frequently suffer from lookahead data leakage and irreproducible preprocessing across random splits.',
    architectureNote:
      'Strict 26-week chronological walk-forward holdouts enforced via pytest leakage guards and SHA-256 dataset hashing.',
    highlights: [
      '26-week leak-free chronological holdout evaluation across MAE, RMSE, MAPE, and MASE metrics',
      'SHA-256 dataset hashing and automated pytest temporal-leakage guards for reproducible AI experiments',
    ],
    stack: ['Python', 'AutoML', 'Statsmodels', 'Scikit-learn', 'Pandas', 'pytest'],
    githubUrl: 'https://github.com/anirudhjanjirala/food-commodity-price-forecasting',
    githubLabel: 'View Repository',
  },
  {
    id: 'redhat-aap-demo',
    num: '04',
    category: 'Open Source',
    visualTheme: 'ivory',
    statusTag: '3 MERGED UPSTREAM PRs · RED HAT',
    codename: 'RedHatOfficial / aap-demo',
    tagline: 'Merged Fixes for Ansible Automation Platform Tooling',
    shortDescription:
      'Three merged upstream Pull Requests strengthening diagnostic reporting and configuration precedence in Red Hat AAP automation tooling.',
    problemStatement:
      'Signature failures masked offending catalog sources, and legacy environment variables silently overrode canonical modern configuration keys.',
    architectureNote:
      'Propagated catalog_name context through error reporters and enforced deterministic canonical > legacy precedence with schema default protection.',
    highlights: [
      'PR #390: Forwarded catalog_name in has_signature_failure() for accurate CatalogSource error detection',
      'PR #391: Fixed canonical x-env precedence over legacy x-env-legacy environment variables',
      'PR #392: Protected schema defaults by skipping empty legacy values during config migration',
    ],
    stack: ['Python', 'pytest', 'Config Migration', 'Open Source Maintainer PRs'],
    githubUrl: 'https://github.com/RedHatOfficial/aap-demo/pulls?q=is%3Apr+author%3Aanirudhjanjirala+is%3Amerged',
    githubLabel: 'View Merged PRs',
  },
  {
    id: 'commodity-market-analysis',
    num: '05',
    category: 'Full-Stack',
    visualTheme: 'acid',
    statusTag: 'AI-VERIFIED SQL ANALYTICS',
    codename: 'food-commodity-market-analysis',
    tagline: '5-Table SQLite Pipeline & USDA/MLA Fact-Checked Reporting',
    shortDescription:
      'End-to-end agricultural commodity research pipeline fusing World Bank Open Data, FX normalization, SQLite aggregations, and AI-assisted source verification.',
    problemStatement:
      'Raw global commodity series mix currencies and units while LLM-written market summaries often drift from primary USDA records.',
    architectureNote:
      'Normalized 5-table SQLite analytical warehouse driving FX attribution SQL queries, IQR/Z-score outlier detection, and cross-checked AI narratives.',
    highlights: [
      'Quarterly FX Impact Attribution queries structured across a normalized 5-table SQLite schema',
      'IQR & Z-score statistical anomaly checks plus automated AI summary cross-verification against USDA WASDE & MLA',
    ],
    stack: ['Python', 'SQLite / SQL', 'World Bank API', 'AI Fact Verification', 'pytest'],
    githubUrl: 'https://github.com/anirudhjanjirala/food-commodity-market-analysis',
    githubLabel: 'View Repository',
  },
];

export const LAB_DISCIPLINES: LabDiscipline[] = [
  {
    id: 'genai',
    num: '01',
    category: 'Generative AI & Agents',
    essence: 'Designing reliable LLM workflows, agent tool routing, structured outputs, and strict factual verification.',
    tokens: ['OpenAI / Gemini APIs', 'LangChain', 'LLM Tool Calling', 'OpenVINO GenAI', 'RAG & Eval Loops', 'Output Verification'],
    proofNote: 'Upstream OpenVINO GenAI PR #5081 fixing single-token LLM benchmarking + AI-assisted SQL/research pipelines.',
    proofUrl: 'https://github.com/openvinotoolkit/openvino.genai/pull/5081',
  },
  {
    id: 'ai-ml',
    num: '02',
    category: 'Deep Learning & Predictive ML',
    essence: 'Chronological forecasting, model benchmarking, tensor debugging, and leak-free evaluation harnesses.',
    tokens: ['Keras Tensor Ops', 'Scikit-learn', 'Statsmodels', 'AutoML (7 Families)', 'Holdout Validation', 'Outlier Detection'],
    proofNote: 'Upstream Keras ops.rearrange PR #24409 + 26-week holdout forecasting suite.',
    proofUrl: 'https://github.com/anirudhjanjirala/food-commodity-price-forecasting',
  },
  {
    id: 'programming',
    num: '03',
    category: 'Systems & Languages',
    essence: 'Clean, deterministic logic across modern TypeScript frontends, SQL engines, and Python backends.',
    tokens: ['Python', 'TypeScript', 'JavaScript', 'SQL (SQLite / MySQL)', 'C++ (OpenVINO PR)', 'Git / GitHub'],
    proofNote: '3 merged upstream PRs in RedHatOfficial/aap-demo (#390, #391, #392) validated with pytest.',
    proofUrl: 'https://github.com/RedHatOfficial/aap-demo/pulls?q=is%3Apr+author%3Aanirudhjanjirala+is%3Amerged',
  },
  {
    id: 'backend',
    num: '04',
    category: 'Backend & High-Speed APIs',
    essence: 'Typed REST/WebSocket backends and fast dataframe engines for real-time interfaces.',
    tokens: ['FastAPI', 'Node.js / Express', 'WebSockets', 'SQLAlchemy', 'Polars Engine', 'Config Migration'],
    proofNote: 'Powers Agam-Paper-Trading multi-asset local execution & streaming architecture.',
    proofUrl: 'https://github.com/anirudhjanjirala/Agam-Paper-Trading',
  },
  {
    id: 'data',
    num: '05',
    category: 'Data Engineering & SQL QA',
    essence: 'Relational modeling, unit/FX standardization, statistical anomaly sweeps, and analytical clarity.',
    tokens: ['Polars', 'Pandas & NumPy', 'SQLite / MySQL', 'MongoDB', 'World Bank / USDA APIs', 'IQR & Z-Score QA'],
    proofNote: 'End-to-end 5-table commodity analytics pipeline verified against primary market records.',
    proofUrl: 'https://github.com/anirudhjanjirala/food-commodity-market-analysis',
  },
  {
    id: 'devtools',
    num: '06',
    category: 'Freelance Delivery & Frontend',
    essence: 'Shipping fast React / Next.js websites and custom AI tools ready for real users.',
    tokens: ['Next.js 16', 'React 19', 'Tailwind CSS v4', 'Three.js & GSAP', 'GitHub Actions CI', 'pytest Automation'],
    proofNote: 'Open for freelance AI integrations, custom web apps, and end-to-end product builds.',
  },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01',
    title: 'IDEA',
    verb: 'SIGNAL EXTRACTION',
    description: 'Isolate the core manual bottleneck or AI automation edge before choosing any stack.',
  },
  {
    step: '02',
    title: 'RESEARCH',
    verb: 'PRIMARY AUDIT',
    description: 'Inspect primary datasets, model failure modes, API contracts, and real runtime constraints.',
  },
  {
    step: '03',
    title: 'ARCHITECTURE',
    verb: 'SYSTEM TOPOLOGY',
    description: 'Design typed schemas, deterministic AI tool routing, WebGL/motion budgets, and state boundaries.',
  },
  {
    step: '04',
    title: 'BUILD',
    verb: 'KINETIC EXECUTION',
    description: 'Craft responsive Next.js/React frontends wired cleanly to FastAPI backends, ML pipelines, or LLMs.',
  },
  {
    step: '05',
    title: 'TEST',
    verb: 'EDGE VERIFICATION',
    description: 'Enforce pytest temporal-leakage checks, strict TypeScript builds, and cross-device browser QA.',
  },
  {
    step: '06',
    title: 'REFINE',
    verb: 'PRECISION POLISH',
    description: 'Tune motion curves, eliminate layout shifts, tighten contrast, and strip unnecessary complexity.',
  },
  {
    step: '07',
    title: 'DEPLOY',
    verb: 'LIVE DELIVERY',
    description: 'Ship resilient production builds on GitHub Pages or client infrastructure ready for real users.',
  },
];

import { LabDiscipline, ProcessPhase, ProjectWork } from '../types/portfolio';

export const VOID_PROFILE = {
  name: 'Anirudh Janjirala',
  shortName: 'ANIRUDH',
  location: 'Hyderabad, India',
  availability: 'OPEN FOR ENGINEERING ROLES & CREATIVE BUILDS',
  email: 'anirudhjanjirala@gmail.com',
  github: 'https://github.com/anirudhjanjirala',
  education: 'B.Tech in Computer Science & Engineering (2021–2025) · Vaagdevi College of Engineering (JNTUH)',
};

export const WORKS_DATA: ProjectWork[] = [
  {
    id: 'kalachakra',
    num: '01',
    codename: 'KALACHAKRA',
    tagline: 'Vedic Astrology Computation & Temporal Mapping Software',
    environmentType: 'celestial',
    shortDescription:
      'A Vedic astrology-focused software exploration modeling planetary longitudes, dashas, and chart geometry systematically.',
    problem:
      'Classical Jyotish chart calculations often live behind cluttered legacy utilities that obscure how time cycles and planetary positions relate.',
    approach:
      'Structured time-indexed computational logic around planetary house divisions, chart projection, and deterministic astronomical inputs in a clean interface.',
    challenges:
      'Designing deterministic temporal transformations across time zones, coordinate systems, and clean visual chart abstractions.',
    honestStatus:
      'Core concept & software domain overview — detailed source repository and public benchmark metrics are not published on GitHub yet.',
    stack: ['Python', 'Computational Geometry', 'Time-Series Indexing', 'Algorithmic Logic'],
  },
  {
    id: 'cryptoquantai',
    num: '02',
    codename: 'CRYPTOQUANTAI',
    tagline: 'Autonomous AI Quant Research & Paper-Trading Lab',
    environmentType: 'market',
    shortDescription:
      'An autonomous AI quantitative research and simulated paper-trading environment inspired by real-time multi-asset architecture.',
    problem:
      'Testing algorithmic ideas and LLM-assisted sentiment heuristics safely requires an isolated research sandbox free from live execution risk.',
    approach:
      'Built a paper-trading architecture combining multi-market streaming simulation, historical strategy backtesting, and automated LLM market research — closely related to the published Agam-Paper-Trading repository.',
    challenges:
      'Keeping simulated execution state consistent, separating research assumptions cleanly from live price feeds, and preventing look-ahead bias during backtests.',
    honestStatus:
      'Public paper-trading architecture verified in Agam-Paper-Trading (Next.js 16, React 19, FastAPI, SQLAlchemy, Polars); no fabricated profit metrics or live ROI claims.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'FastAPI', 'Polars', 'SQLAlchemy', 'LLM Agents'],
    githubUrl: 'https://github.com/anirudhjanjirala/Agam-Paper-Trading',
    liveUrl: 'https://agam-paper-trading.vercel.app',
    githubLabel: 'Agam-Paper-Trading Repo',
  },
  {
    id: 'ravan-voice-bot',
    num: '03',
    codename: 'RAVAN VOICE BOT',
    tagline: 'Voice-Controlled Assistant for Local PC Interaction',
    environmentType: 'acoustic',
    shortDescription:
      'A desktop-focused voice-controlled assistant designed to translate spoken commands into local system actions and workflows.',
    problem:
      'Repetitive desktop navigation and tool launching interrupt flow when switching rapidly between coding, research, and system tasks.',
    approach:
      'Designed an acoustic command pipeline capturing speech input, resolving command intents, and dispatching structured OS/application actions hands-free.',
    challenges:
      'Handling background noise sensitivity, unambiguous command intent routing, and safe boundaries around desktop execution actions.',
    honestStatus:
      'Local desktop interaction prototype — public repository link and acoustic latency numbers are omitted until benchmarked publicly.',
    stack: ['Python', 'Speech Recognition', 'Command Intent Routing', 'OS Automation'],
  },
  {
    id: 'predictive-medical-equipment',
    num: '04',
    codename: 'PREDICTIVE MEDICAL EQUIPMENT',
    tagline: 'Machine Learning Failure-Risk Exploration for Clinical Hardware',
    environmentType: 'diagnostic',
    shortDescription:
      'Machine learning exploration focused on preprocessing operational telemetry and modeling predictive maintenance signals for medical equipment.',
    problem:
      'Unexpected failures in hospital and diagnostic equipment disrupt critical schedules when maintenance relies only on fixed calendar intervals.',
    approach:
      'Implemented structured data cleaning, feature preprocessing, outlier inspection, and supervised failure-prediction experiments using Scikit-learn workflows.',
    challenges:
      'Managing skewed failure distributions, cleaning noisy operational telemetry, and selecting conservative validation splits without leakage.',
    honestStatus:
      'Documented from academic ML coursework in Python/Scikit-learn — classification accuracy figures are intentionally omitted where external holdout validation logs are unavailable.',
    stack: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Data Preprocessing', 'Failure Modeling'],
  },
];

export const LAB_DISCIPLINES: LabDiscipline[] = [
  {
    id: 'programming',
    num: '01',
    category: 'Programming',
    essence: 'Readable abstractions engineered across typed frontends and Python runtimes.',
    tokens: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C++ (OpenVINO PR)', 'Java Fundamentals'],
    proofNote: 'Merged upstream PRs in RedHatOfficial/aap-demo (#390, #391, #392) with pytest suites.',
    proofUrl: 'https://github.com/RedHatOfficial/aap-demo/pulls?q=is%3Apr+author%3Aanirudhjanjirala+is%3Amerged',
  },
  {
    id: 'ai-ml',
    num: '02',
    category: 'AI & Machine Learning',
    essence: 'Time-series baselines, holdout discipline, and reproducible evaluation pipelines.',
    tokens: ['Scikit-learn', 'Statsmodels', 'AutoML Benchmarking', 'Keras', 'Forecast Evaluation (MAE/RMSE/MASE)'],
    proofNote: 'Chronological holdout forecasting framework & upstream Keras tensor fix (#24409).',
    proofUrl: 'https://github.com/anirudhjanjirala/food-commodity-price-forecasting',
  },
  {
    id: 'genai',
    num: '03',
    category: 'Generative AI',
    essence: 'Grounded LLM tooling, verification workflows, and inference edge debugging.',
    tokens: ['OpenAI / Gemini APIs', 'OpenVINO GenAI', 'LangChain', 'Prompt Engineering', 'AI Output Verification'],
    proofNote: 'Upstream OpenVINO GenAI PR #5081 fixing single-token prompt handling in LLM benchmarking.',
    proofUrl: 'https://github.com/openvinotoolkit/openvino.genai/pull/5081',
  },
  {
    id: 'backend',
    num: '04',
    category: 'Backend Development',
    essence: 'Fast API contracts, WebSocket streams, and reliable migration tooling.',
    tokens: ['FastAPI', 'Node.js / Express', 'REST & WebSockets', 'SQLAlchemy', 'Config Migration'],
    proofNote: 'Powers Agam Paper Trading local PC server & configuration precedence safeguards.',
    proofUrl: 'https://github.com/anirudhjanjirala/Agam-Paper-Trading',
  },
  {
    id: 'data',
    num: '05',
    category: 'Data & Databases',
    essence: 'Clean ingestion, outlier validation, and structured SQL aggregations.',
    tokens: ['Polars', 'Pandas & NumPy', 'MySQL & SQLite', 'MongoDB', 'USDA/World Bank Data QA'],
    proofNote: 'End-to-end food commodity SQL market pipeline cross-checked against primary sources.',
    proofUrl: 'https://github.com/anirudhjanjirala/food-commodity-market-analysis',
  },
  {
    id: 'creative',
    num: '06',
    category: 'Creative Development',
    essence: 'WebGL environments, GLSL organic shaders, sculptural 3D topology, and kinetic typography.',
    tokens: ['Three.js', 'GLSL Fragment Shaders', 'GSAP ScrollTrigger', 'Lenis', 'Framer Motion', 'SVG Masking'],
    proofNote: 'Powers Living Void fluid simulation and the custom Neural-Depth 3D Face Wireframe engine.',
  },
  {
    id: 'devtools',
    num: '07',
    category: 'Developer Tools',
    essence: 'Reproducible environments, Git workflows, testing harnesses, and clean CI deploys.',
    tokens: ['Git & GitHub Actions', 'pytest', 'Vite 6', 'Tailwind CSS v4', 'Postman', 'VS Code'],
    proofNote: 'Automated GitHub Pages builds and strict upstream PR test validation.',
  },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01',
    title: 'IDEA',
    verb: 'SIGNAL EXTRACTION',
    description: 'Isolate the core tension or manual bottleneck worth eliminating before touching code.',
  },
  {
    step: '02',
    title: 'RESEARCH',
    verb: 'SOURCE VERIFICATION',
    description: 'Audit datasets, failure modes, upstream behavior, and real constraints without guesswork.',
  },
  {
    step: '03',
    title: 'ARCHITECTURE',
    verb: 'STRUCTURAL SPINE',
    description: 'Define clear data schemas, state boundaries, motion choreography, and typed contracts.',
  },
  {
    step: '04',
    title: 'BUILD',
    verb: 'LIVING EXECUTION',
    description: 'Write clean modular components, backend APIs, or ML pipelines with zero dead controls.',
  },
  {
    step: '05',
    title: 'EXPERIMENT',
    verb: 'STRESS & MUTATE',
    description: 'Push interactions, test holdout splits, and challenge edge assumptions until cracks appear.',
  },
  {
    step: '06',
    title: 'REFINE',
    verb: 'REMOVE EXCESS',
    description: 'Cut unnecessary noise, tighten timing curves, verify responsive breakpoints, and sharpen contrast.',
  },
  {
    step: '07',
    title: 'DEPLOY',
    verb: 'LIVE RELEASE',
    description: 'Verify build artifacts, zero console errors, keyboard accessibility, and clean production routing.',
  },
];

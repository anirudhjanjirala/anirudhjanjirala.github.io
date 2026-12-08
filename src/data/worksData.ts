import { LabDiscipline, ProcessPhase, ProjectWork } from '../types/portfolio';

export const VOID_PROFILE = {
  name: 'Anirudh Janjirala',
  shortName: 'ANIRUDH',
  location: 'Hyderabad, India',
  availability: 'OPEN FOR ENGINEERING ROLES & COLLABORATIONS',
  email: 'anirudhjanjirala@gmail.com',
  github: 'https://github.com/anirudhjanjirala',
  education: 'B.Tech in Computer Science & Engineering (2021–2025) · Vaagdevi College of Engineering (JNTUH)',
};

export const WORKS_DATA: ProjectWork[] = [
  {
    id: 'agam-paper-trading',
    num: '01',
    category: 'Full-Stack',
    statusTag: 'FLAGSHIP · LIVE ON VERCEL',
    codename: 'Agam-Paper-Trading',
    tagline: 'Institutional Multi-Asset Paper Trading Terminal',
    shortDescription:
      'Open-source multi-asset paper trading platform supporting 40,800+ Equities, 24/7 Crypto, Global Forex, Strategy Backtester, and Statutory Tax Engine.',
    highlights: [
      'Next.js 16 + React 19 + Tailwind v4 frontend paired with FastAPI, SQLAlchemy, and Polars engine',
      'Automated LLM-assisted market sentiment insights and portfolio risk evaluation',
      'Live deployment at agam-paper-trading.vercel.app with zero paid API key dependencies',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'FastAPI', 'Polars', 'SQLAlchemy'],
    githubUrl: 'https://github.com/anirudhjanjirala/Agam-Paper-Trading',
    liveUrl: 'https://agam-paper-trading.vercel.app',
    githubLabel: 'View Repository',
  },
  {
    id: 'redhat-aap-demo',
    num: '02',
    category: 'Open Source',
    statusTag: '3 MERGED UPSTREAM PRs',
    codename: 'RedHatOfficial / aap-demo',
    tagline: 'Upstream Fixes for Ansible Automation Platform Tooling',
    shortDescription:
      'Three merged upstream Pull Requests improving signature failure diagnostics and configuration migration safeguards in Red Hat AAP demo infrastructure.',
    highlights: [
      'PR #390: Forwarded catalog_name in has_signature_failure() for accurate custom CatalogSource reporting',
      'PR #391: Fixed environment variable precedence so canonical x-env overrides legacy aliases',
      'PR #392: Skipped empty legacy config values during migration so fields preserve schema defaults',
    ],
    stack: ['Python', 'pytest', 'Config Migration', 'Upstream Open Source'],
    githubUrl: 'https://github.com/RedHatOfficial/aap-demo/pulls?q=is%3Apr+author%3Aanirudhjanjirala+is%3Amerged',
    githubLabel: 'View Merged PRs',
  },
  {
    id: 'commodity-forecasting',
    num: '03',
    category: 'AI / ML',
    statusTag: 'TIME-SERIES & AUTOML',
    codename: 'food-commodity-price-forecasting',
    tagline: 'Reproducible Baselines vs. 7 AutoML Families',
    shortDescription:
      '1-week & 4-week commodity price forecasting benchmark comparing statistical baselines against AutoML architectures under strict chronological holdout tests.',
    highlights: [
      'Evaluated on a 26-week strict chronological holdout period with MAE, RMSE, MAPE, and MASE metrics',
      'Enforced SHA-256 dataset versioning and automated pytest zero-leakage test suites',
    ],
    stack: ['Python', 'Pandas', 'Statsmodels', 'Scikit-learn', 'AutoML', 'pytest'],
    githubUrl: 'https://github.com/anirudhjanjirala/food-commodity-price-forecasting',
    githubLabel: 'View Repository',
  },
  {
    id: 'commodity-market-analysis',
    num: '04',
    category: 'Full-Stack',
    statusTag: 'SQL & DATA PIPELINE',
    codename: 'food-commodity-market-analysis',
    tagline: '5-Table SQLite Pipeline & USDA/MLA Verified Analytics',
    shortDescription:
      'End-to-end food commodity research pipeline combining futures pricing, FX conversion, World Bank Open Data, SQL aggregations, and automated QA checks.',
    highlights: [
      'Quarterly FX Impact Attribution queries structured across a 5-table relational SQLite schema',
      'Automated IQR & Z-score data validation verified against USDA WASDE & MLA reports',
    ],
    stack: ['Python', 'SQLite / SQL', 'World Bank API', 'Pandas', 'pytest'],
    githubUrl: 'https://github.com/anirudhjanjirala/food-commodity-market-analysis',
    githubLabel: 'View Repository',
  },
  {
    id: 'openvino-keras-prs',
    num: '05',
    category: 'Open Source',
    statusTag: 'PR #5081 · #24409',
    codename: 'OpenVINO GenAI & Keras PRs',
    tagline: 'Upstream Contributions to Intel OpenVINO & Keras',
    shortDescription:
      'Targeted upstream Pull Requests resolving single-token LLM benchmarking edge cases in OpenVINO GenAI and dynamic tensor shape validation in Keras.',
    highlights: [
      'openvinotoolkit/openvino.genai #5081: Fixed single-token prompt IndexError during LLM benchmarking',
      'keras-team/keras #24409: Fixed ops.rearrange dynamic tensor shape validation behavior',
    ],
    stack: ['Python', 'C++', 'OpenVINO GenAI', 'Keras', 'pytest'],
    githubUrl: 'https://github.com/openvinotoolkit/openvino.genai/pull/5081',
    liveUrl: 'https://github.com/keras-team/keras/pull/24409',
    githubLabel: 'OpenVINO PR #5081',
  },
];

export const LAB_DISCIPLINES: LabDiscipline[] = [
  {
    id: 'programming',
    num: '01',
    category: 'Programming',
    essence: 'Readable abstractions across typed TypeScript interfaces, SQL queries, and Python pipelines.',
    tokens: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C++ (OpenVINO PR)', 'Java Fundamentals'],
    proofNote: 'Verified via merged PRs in RedHatOfficial/aap-demo (#390, #391, #392) and production TypeScript apps.',
    proofUrl: 'https://github.com/RedHatOfficial/aap-demo/pulls?q=is%3Apr+author%3Aanirudhjanjirala+is%3Amerged',
  },
  {
    id: 'ai-ml',
    num: '02',
    category: 'AI & Machine Learning',
    essence: 'Time-series forecasting baselines, chronological holdout evaluation, and tensor debugging.',
    tokens: ['Scikit-learn', 'Statsmodels', 'AutoML Benchmarking', 'Keras', 'MAE / RMSE / MAPE / MASE'],
    proofNote: 'Chronological holdout forecasting framework & upstream Keras #24409 PR.',
    proofUrl: 'https://github.com/anirudhjanjirala/food-commodity-price-forecasting',
  },
  {
    id: 'genai',
    num: '03',
    category: 'Generative AI',
    essence: 'LLM API integration, structured output verification, and inference benchmarking fixes.',
    tokens: ['OpenAI / Gemini APIs', 'OpenVINO GenAI', 'LangChain', 'Prompt Engineering', 'Source Verification'],
    proofNote: 'Upstream OpenVINO GenAI PR #5081 resolving single-token prompt handling.',
    proofUrl: 'https://github.com/openvinotoolkit/openvino.genai/pull/5081',
  },
  {
    id: 'backend',
    num: '04',
    category: 'Backend & APIs',
    essence: 'Fast data APIs, WebSocket price streaming, and reliable configuration migration.',
    tokens: ['FastAPI', 'Node.js / Express', 'REST & WebSockets', 'SQLAlchemy', 'Config Migration'],
    proofNote: 'Powers Agam-Paper-Trading local server engine with multi-market streaming.',
    proofUrl: 'https://github.com/anirudhjanjirala/Agam-Paper-Trading',
  },
  {
    id: 'data',
    num: '05',
    category: 'Data & Databases',
    essence: 'Relational schema design, outlier validation, and high-speed dataframe processing.',
    tokens: ['Polars', 'Pandas & NumPy', 'MySQL & SQLite', 'MongoDB', 'USDA / World Bank QA'],
    proofNote: 'End-to-end 5-table SQLite commodity analysis verified against USDA WASDE & MLA.',
    proofUrl: 'https://github.com/anirudhjanjirala/food-commodity-market-analysis',
  },
  {
    id: 'devtools',
    num: '06',
    category: 'Testing & Tooling',
    essence: 'Reproducible builds, Git workflows, leak-free pytest suites, and automated CI deploys.',
    tokens: ['Git & GitHub Actions', 'pytest', 'Vite', 'Tailwind CSS', 'Postman', 'VS Code'],
    proofNote: 'Strict test verification across forecasting holdouts and upstream Red Hat PRs.',
  },
];

export const PROCESS_PHASES: ProcessPhase[] = [
  {
    step: '01',
    title: 'IDEA',
    verb: 'PROBLEM FRAMING',
    description: 'Isolate the core manual bottleneck or analytical question worth solving before writing code.',
  },
  {
    step: '02',
    title: 'RESEARCH',
    verb: 'SOURCE VERIFICATION',
    description: 'Audit primary datasets, upstream codebases, failure cases, and constraints without guesswork.',
  },
  {
    step: '03',
    title: 'ARCHITECTURE',
    verb: 'TYPED STRUCTURE',
    description: 'Design clean relational schemas, state boundaries, and modular component contracts.',
  },
  {
    step: '04',
    title: 'BUILD',
    verb: 'CLEAN EXECUTION',
    description: 'Implement maintainable Python backends, ML pipelines, or React / Next.js interfaces.',
  },
  {
    step: '05',
    title: 'TEST & VERIFY',
    verb: 'LEAKAGE & EDGE QA',
    description: 'Write pytest edge-case suites, check chronological splits, and validate real output values.',
  },
  {
    step: '06',
    title: 'SHIP',
    verb: 'PRODUCTION DEPLOY',
    description: 'Publish clean builds on GitHub Pages with responsive desktop, tablet, and mobile polish.',
  },
];

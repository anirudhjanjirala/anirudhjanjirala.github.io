export interface VerifiedWork {
  id: string;
  num: string;
  tag: string;
  title: string;
  subtitle: string;
  metric: string;
  summary: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
}

export const PROFILE = {
  name: 'Anirudh Janjirala',
  handle: 'anirudhjanjirala',
  location: 'Hyderabad, India',
  email: 'anirudhjanjirala@gmail.com',
  github: 'https://github.com/anirudhjanjirala',
};

export const VERIFIED_WORKS: VerifiedWork[] = [
  {
    id: 'agam',
    num: '01',
    tag: 'Full-Stack Web App',
    title: 'Agam-Paper-Trading',
    subtitle: 'Multi-Asset Terminal · Live on Vercel',
    metric: '40,800+ Assets',
    summary:
      'Institutional-style multi-asset paper trading platform with Equities, 24/7 Crypto, Global FX, Strategy Backtester, and Statutory Tax Engine.',
    highlights: [
      'Next.js 16 + React 19 + Tailwind v4 frontend',
      'FastAPI + SQLAlchemy + Polars data engine',
      'Deployed live at agam-paper-trading.vercel.app',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'FastAPI', 'Polars'],
    repoUrl: 'https://github.com/anirudhjanjirala/Agam-Paper-Trading',
    liveUrl: 'https://agam-paper-trading.vercel.app',
  },
  {
    id: 'redhat',
    num: '02',
    tag: 'Open Source',
    title: 'RedHatOfficial / aap-demo',
    subtitle: '3 Merged Upstream Pull Requests',
    metric: 'PR #390 · #391 · #392',
    summary:
      'Upstream diagnostic and configuration migration bug fixes merged into Red Hat Ansible Automation Platform demo tooling.',
    highlights: [
      '#390 Forwarded catalog_name in has_signature_failure()',
      '#391 Enforced canonical x-env precedence over legacy aliases',
      '#392 Protected schema defaults during empty config migration',
    ],
    stack: ['Python', 'pytest', 'Config Migration'],
    repoUrl: 'https://github.com/RedHatOfficial/aap-demo/pulls?q=is%3Apr+author%3Aanirudhjanjirala+is%3Amerged',
  },
  {
    id: 'forecast',
    num: '03',
    tag: 'ML & Forecasting',
    title: 'food-commodity-price-forecasting',
    subtitle: 'Time-Series Baselines vs. AutoML',
    metric: '26-Week Holdout',
    summary:
      'Reproducible 1-week & 4-week commodity forecasting framework benchmarking statistical baselines against 7 AutoML families with pytest leakage suites.',
    highlights: [
      'Strict chronological holdout evaluation (MAE, RMSE, MAPE, MASE)',
      'SHA-256 dataset hashing & zero-leakage pytest verification',
    ],
    stack: ['Python', 'statsmodels', 'AutoML', 'pytest'],
    repoUrl: 'https://github.com/anirudhjanjirala/food-commodity-price-forecasting',
  },
  {
    id: 'market',
    num: '04',
    tag: 'Data & SQL',
    title: 'food-commodity-market-analysis',
    subtitle: 'SQLite Analytics & Reporting Pipeline',
    metric: '5-Table SQLite',
    summary:
      'End-to-end market analysis combining futures, FX rates, World Bank Open Data, SQL aggregations, and automated QA tests.',
    highlights: [
      'Quarterly FX Impact Attribution in SQLite',
      'IQR & Z-score QA checks verified against USDA WASDE & MLA',
    ],
    stack: ['Python', 'SQL / SQLite', 'World Bank API', 'pytest'],
    repoUrl: 'https://github.com/anirudhjanjirala/food-commodity-market-analysis',
  },
  {
    id: 'ai-prs',
    num: '05',
    tag: 'AI & Tensor Ops',
    title: 'OpenVINO GenAI & Keras PRs',
    subtitle: 'Active Upstream Contributions',
    metric: 'PR #5081 · #24409',
    summary:
      'Upstream fixes for Intel OpenVINO GenAI LLM benchmarking single-token prompts and Keras dynamic tensor rearrangement.',
    highlights: [
      'openvinotoolkit/openvino.genai #5081: Fix single-token IndexError',
      'keras-team/keras #24409: Fix ops.rearrange dynamic shape validation',
    ],
    stack: ['Python', 'OpenVINO GenAI', 'Keras'],
    repoUrl: 'https://github.com/openvinotoolkit/openvino.genai/pull/5081',
  },
];

export const CAPABILITIES = [
  {
    id: 'websites',
    label: 'Websites',
    headline: 'Custom websites designed to turn visitors into inquiries.',
    timeline: '5–7 Days',
    points: ['Mobile-first responsive layout', 'Smooth WebGL & UI animations', 'Fast GitHub Pages / Edge deploy'],
  },
  {
    id: 'ai',
    label: 'AI Integration',
    headline: 'Smart AI assistants & workflows built directly into your product.',
    timeline: '7–10 Days',
    points: ['24/7 customer chat & lead routing', 'Document Q&A & structured extraction', 'Gemini & OpenAI APIs'],
  },
  {
    id: 'apps',
    label: 'Web Applications',
    headline: 'Full-stack dashboards, portals, and SaaS MVPs built to scale.',
    timeline: '2–3 Weeks',
    points: ['React / Next.js + TypeScript', 'Python FastAPI or Node backends', 'Auth, databases & payments'],
  },
];

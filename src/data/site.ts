export const site = {
  name: 'Sudeep Sigdel',
  title: 'Sudeep Sigdel — Backend Engineer',
  description:
    'Sudeep Sigdel is a backend engineer in Nepal building APIs, ML-backed systems and safety-first browser agents.',
  url: 'https://sudeepsigdel.com.np',
  email: 'sudeepsigdel123@gmail.com',
  github: 'https://github.com/SudeepSigdel',
  linkedin: 'https://www.linkedin.com/in/sudeepsigdel/',
  cv: '/Sudeep_Sigdel_CV.pdf',
};

export type Link = { label: string; href: string };

/** The large themed panels. `theme` picks the panel's colours, type and animation in Work.astro. */
export type Flagship = {
  theme: 'janus' | 'printbee' | 'thinair' | 'nepse';
  title: string;
  kind: string;
  headline: string;
  summary: string;
  facts: { value: string; label: string }[];
  stack: string[];
  primary: Link;
  secondary?: Link;
};

// Numbers come from each repository's own README or committed reports (checked 28 December 2026).
export const flagships: Flagship[] = [
  {
    theme: 'janus',
    title: 'Janus',
    kind: 'Research · web-agent safety',
    headline: 'A browser agent that the page cannot talk into anything else.',
    summary:
      'A local model plans from the structure of a page, never its body text; deterministic code checks every step, and consequential actions wait for approval. Built for Nepali, Hindi and English portals, with its own benchmark.',
    facts: [
      { value: '0 / 72', label: 'injection attacks succeeded (WASP)' },
      { value: '33 / 45', label: 'held-out task runs completed' },
      { value: '8 GB', label: 'one consumer GPU, fully local' },
    ],
    stack: ['Python', 'Playwright', 'Ollama', 'Qwen3', 'FastAPI'],
    primary: { label: 'Read the research page', href: '/projects/janus' },
    secondary: { label: 'Code', href: 'https://github.com/SudeepSigdel/Janus' },
  },
  {
    theme: 'printbee',
    title: 'Printbee',
    kind: 'Product · Android and web SDK',
    headline: 'Your point of sale says print. Your phone does.',
    summary:
      'An Android app that takes receipts and kitchen tickets from a POS and prints them on network or USB thermal printers, with a small JavaScript SDK and a server relay for other devices. In testing, not yet on Google Play.',
    facts: [
      { value: '3', label: 'ways to print: same device, other devices, by hand' },
      { value: '1 call', label: 'Printbee.print(order) from a web POS' },
      { value: 'MIT', label: 'licensed SDK and server module' },
    ],
    stack: ['Kotlin', 'Jetpack Compose', 'JavaScript SDK', 'ESC/POS'],
    primary: { label: 'Visit printbee', href: 'https://printbee.sudeepsigdel.com.np' },
  },
  {
    theme: 'thinair',
    title: 'Thinair',
    kind: 'Open source · self-hosted developer tool',
    headline: 'Work on your code from your phone.',
    summary:
      'A small server that runs a coding agent (Claude Code, Codex or Gemini CLI) on your repository inside a locked-down Docker sandbox, runs your tests on the change, then shows you the diff. It can also find the smallest CPU and memory your tests still pass on.',
    facts: [
      { value: '~82 MiB', label: 'memory when idle' },
      { value: '3', label: 'coding agents supported' },
      { value: '1 command', label: 'to install, then scan a QR code' },
    ],
    stack: ['Python', 'FastAPI', 'Docker', 'PWA'],
    primary: { label: 'See how it works', href: '/projects/thinair' },
    secondary: { label: 'Code', href: 'https://github.com/SudeepSigdel/ThinAir' },
  },
  {
    theme: 'nepse',
    title: 'Kitta',
    kind: 'Machine learning · final-year project',
    headline: 'Stock signals for Nepal, tested without flattering itself.',
    summary:
      'Daily-scraped prices, BUY and SELL classifiers validated walk-forward, a backtester with real NEPSE fees and tax, paper trading, and a React dashboard over FastAPI. The result it reports: a small edge in prediction, not enough to beat buy-and-hold.',
    facts: [
      { value: '9', label: 'walk-forward folds with a 20-day embargo' },
      { value: '0.53', label: 'mean out-of-sample AUC' },
      { value: 'Live', label: 'retrained by a daily pipeline' },
    ],
    stack: ['scikit-learn', 'XGBoost', 'FastAPI', 'PostgreSQL', 'React', 'Docker'],
    primary: { label: 'Open the research desk', href: '/projects/nepse' },
    secondary: { label: 'Live app', href: 'https://kitta.sudeepsigdel.com.np' },
  },
];

export type Project = {
  title: string;
  kicker: string;
  summary: string;
  stack: string[];
  href?: string;
  hrefLabel?: string;
};

export const more: Project[] = [
  {
    title: 'AegisWeb',
    kicker: 'Team hackathon · Codefest Chitwan 2026',
    summary:
      'A browser agent that runs locally in Chrome and validates and authorizes each action before it runs. My part: the local model adapter and Qwen3-4B WebLLM setup, DOM snapshot extraction, the browser controller and the shared action contracts.',
    stack: ['TypeScript', 'React', 'WebLLM', 'Chrome MV3'],
    href: 'https://github.com/Codefest-chitwan-2026/Alpha-Intellects',
    hrefLabel: 'Code',
  },
  {
    title: 'HumanSign',
    kicker: 'Team project · Hult Prize 2026',
    summary:
      'A Chrome extension records typing rhythm while you write and seals the document with a signed proof. A FastAPI decoder verifies the signature, that the document is unchanged, and whether the typing looks human.',
    stack: ['Python', 'FastAPI', 'Chrome MV3', 'JWS'],
    href: 'https://github.com/b0sc/humanSign',
    hrefLabel: 'Code',
  },
  {
    title: 'CrisisCare',
    kicker: 'Solo · 36-hour CSITAN hackathon',
    summary:
      'Backend for disaster relief: requests and offers carry locations, the nearest available offer is matched, and a volunteer confirms by email.',
    stack: ['FastAPI', 'SQLModel', 'PostgreSQL', 'JWT'],
    href: 'https://crisis-care-vxqw.vercel.app',
    hrefLabel: 'Live',
  },
  {
    title: 'WebGuard',
    kicker: 'Security tool',
    summary:
      'An educational web vulnerability scanner that crawls a site, tests for SQL injection and reflected XSS, and flags POST forms with no CSRF token.',
    stack: ['FastAPI', 'SQLModel', 'PostgreSQL'],
    href: 'https://github.com/SudeepSigdel/web-vulnerability-scanner',
    hrefLabel: 'Code',
  },
];

export const stack: { label: string; items: string[] }[] = [
  { label: 'Backend', items: ['Django / DRF', 'FastAPI', 'Django Channels', 'REST', 'WebSockets', 'JWT / OAuth2', 'RBAC'] },
  { label: 'Data', items: ['PostgreSQL', 'Redis', 'SQLAlchemy', 'Alembic', 'MySQL'] },
  { label: 'ML and agents', items: ['XGBoost', 'scikit-learn', 'pandas', 'NumPy', 'Ollama', 'Playwright'] },
  { label: 'Delivery', items: ['Docker', 'GitHub Actions', 'Linux', 'Git', 'pytest'] },
  { label: 'Languages', items: ['Python', 'TypeScript', 'Kotlin', 'C', 'C++', 'C#', 'Java'] },
];

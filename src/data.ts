import { studies } from './data/studies'

export const profile = {
  name: 'Mahesh Reddy',
  role: 'AI Researcher & Engineer',
  location: 'Hyderabad, Telangana, India',
  email: 'maheshreddygit@gmail.com',
  phone: '+91 91773 19640',
  links: {
    github: 'https://github.com/MaheshReddy-ML',
    linkedin: 'https://linkedin.com/in/maheshreddy04',
    blog: 'https://throughmyeyesaiml.blogspot.com',
    site: 'https://maheshreddyml.netlify.app',
    resume: '/Mahesh_Reddy_Resume.pdf',
  },
}

export const experience = [
  {
    role: 'AI Research Intern',
    org: 'GYT Workz',
    period: 'Nov 2026 — Present',
    tags: ['Semantic layers', 'Ontology generation', 'LLM orchestration', 'Agentic AI', 'ETL'],
    points: [
      'Applied research and comparative evaluations of emerging AI frameworks — AutoOntology, Harness² and semantic intelligence solutions — assessing architecture, capability and production fit.',
      'Contribute to AI systems across semantic layer engineering, ontology generation, LLM orchestration and agentic architectures.',
      'Build and optimise ETL pipelines, data orchestration workflows and AI-powered analytics integrations over enterprise databases, LLM APIs and dashboards.',
    ],
  },
  {
    role: 'Open Source Contributor',
    org: "GSSoC'26 · GirlScript Foundation",
    period: 'May 2026 — Aug 2026',
    tags: ['Preprocessing', 'Training pipelines', 'Classification', 'Code review'],
    points: [
      'Merged pull requests across 3+ production ML repositories — preprocessing modules, training pipelines and classification systems. Earned GitHub Pull Shark.',
    ],
  },
  {
    role: 'B.Tech, CSE (AI & Data Science)',
    org: 'Parul University, Gujarat',
    period: 'Expected May 2027',
    tags: ['ML', 'Deep Learning', 'NLP', 'Computer Vision'],
    points: [
      'Machine Learning, Deep Learning, NLP, Computer Vision, Neural Networks, Data Structures & Algorithms, DBMS.',
    ],
  },
]

export type Publication = {
  id: string
  title: string
  venue: string
  doi: string | null
  pdf?: string
  project: string
  year: string
  note: string
}

export const publications: Publication[] = [
  {
    id: 'trace-paper',
    project: 'traceai',
    title: 'TraceAI: A Reproducible Framework for Behavioral Analysis of Local Language Models',
    venue: 'Preprint · Zenodo',
    doi: '10.5281/zenodo.23242215',
    year: '2026',
    note: 'Versioned probes, deterministic rubrics and bootstrap intervals for tracking how a model’s behaviour shifts across checkpoints.',
  },
  {
    id: 'emora-paper',
    project: 'emora',
    pdf: '/papers/AI_Companion_Research_paper.pdf',
    title: 'Emora — A Local-First, Emotion-Aware AI Companion',
    venue: 'Research Paper · Zenodo',
    doi: '10.5281/zenodo.22267180',
    year: '2026',
    note: 'A private companion architecture: on-device LLM, selective memory and a non-clinical emotion engine, with no external API keys.',
  },
  {
    id: 'scaling-paper',
    project: 'logistic-regression',
    pdf: '/papers/logisticregression_for_breastCancer.pdf',
    title: 'Feature Scaling and Gradient Descent in Logistic Regression: A Breast Cancer Detection Case Study',
    venue: 'Case Study',
    doi: null,
    year: '2025',
    note: 'Gradient descent from scratch in NumPy, comparing min-max normalisation against standardisation on Wisconsin data (92%+ accuracy).',
  },
]

export type Fact = { value?: number; decimals?: number; suffix?: string; text?: string; label: string }

export type Category = 'Agents & Voice' | 'Evaluation' | 'Deep Learning' | 'Applied ML'

export type Project = {
  slug: string
  name: string
  tag: string
  category: Category
  year: string
  subtitle: string
  blurb: string
  overview: [string, string]
  stack: string[]
  /** exactly five stages — rendered as a signal path */
  pipeline: string[]
  highlights: string[]
  facts: Fact[]
  repo: string
  doi?: string
  live?: string
  /** real commands from the project README */
  quickstart?: { cmd: string; out?: string[] }[]
  /** example prompts from the README: [you say, what happens] */
  prompts?: [string, string][]
  featured?: boolean
}

const gh = (r: string) => `https://github.com/MaheshReddy-ML/${r}`
const scaling = studies.find((study) => study.slug === 'logistic-regression')!
const harness = studies.find((study) => study.slug === 'tensor-harness-lab')!

export const projects: Project[] = [
  {
    slug: harness.slug,
    name: harness.name,
    tag: 'Model evaluation',
    category: 'Evaluation',
    year: harness.year,
    subtitle: harness.subtitle,
    blurb: 'Can a model read less and still answer correctly? Compare context policies and experimental weight edits on the same tasks, then inspect each regression.',
    overview: [
      harness.approach,
      'In one study, the model read 29% fewer input tokens but got fewer answers right. The paired reports let you open a failed case and see which supporting passage went missing.',
    ],
    stack: harness.tech,
    pipeline: ['Cases', 'Baseline', 'Proposal', 'Replay', 'Decision'],
    highlights: [
      'Compare instructions and context selection while keeping model weights fixed.',
      'Test a proposed weight edit against the original model and two matched random edits.',
      'Inspect the evidence for each answer and roll back to a previous checkpoint.',
      'Try the offline demo without downloading a model or setting up an API key.',
    ],
    facts: [
      { value: 192, label: 'held-out questions in the context study' },
      { value: 2, label: 'Qwen models tested on each question' },
      { value: 4, label: 'context budgets' },
    ],
    repo: gh('tensor-harness-lab'),
    quickstart: [
      { cmd: "python -m pip install -e '.[test]'" },
      { cmd: 'thlab doctor' },
      { cmd: 'run_dir="$(mktemp -d)/trial"' },
      { cmd: 'thlab demo --mode joint --weak-edit --out "$run_dir" --format text' },
      { cmd: 'thlab report "$run_dir" --format markdown' },
    ],
    featured: true,
  },
  {
    slug: 'nova',
    name: 'Nova',
    tag: 'Voice Agent',
    category: 'Agents & Voice',
    year: '2026',
    subtitle: 'A personal AI agent for research, websites and outreach',
    blurb:
      'Say “Hey Nova”. A voice-first, tool-calling agent that researches with receipts, builds pitch-ready website concepts and sends outreach — only after you say “send it”.',
    overview: [
      'Nova is a voice-first personal agent. An offline “Hey Nova” wake word opens a spoken briefing of everything that changed while you were away — and from there it researches with real sources, finds prospective clients, designs website concepts and drafts outreach.',
      'Every network call inside a tool is written to a provenance ledger — URL, HTTP status, bytes and a content hash — and any answer that names a site Nova never fetched is flagged. Email leaves only after an explicit “send it”.',
    ],
    stack: ['Python 3.12', 'NVIDIA Nemotron', 'Deepgram Aura-2', 'Moonshine wake word', 'Playwright · Chromium', 'SQLite', 'uv'],
    pipeline: ['“Hey Nova” wake word', 'Tool-calling agent', 'Research · missions · outbox', 'Provenance ledger', 'Spoken briefing'],
    highlights: [
      'Offline wake word — audio is sent for transcription only after “Hey Nova”.',
      'Research with receipts: every fetch logged with its status and a SHA-256 prefix.',
      'Website concepts in four art-directed themes, scored by Chromium, axe-core and a vision critic.',
      'Outreach drafted personally and sent through Gmail only on explicit confirmation.',
      'Model routing benchmarked per job, with automatic fallback when a model disappears.',
    ],
    facts: [
      { value: 54, label: 'pinned, license-checked skill playbooks' },
      { value: 0.5, decimals: 1, suffix: 's', label: 'to first spoken audio, streamed' },
      { value: 4, label: 'art-directed website themes' },
    ],
    repo: gh('Nova'),
    quickstart: [
      { cmd: 'uv sync --locked --python 3.12' },
      { cmd: 'uv run playwright install chromium' },
      { cmd: 'uv run nova serve', out: ['serving on http://127.0.0.1:8000', 'wake word armed — say “Hey Nova”'] },
    ],
    prompts: [
      ['“Hey Nova”', 'A chime, then a spoken briefing: finished missions, emails sent, leads and anything waiting on you.'],
      ['“Find cafés in Gachibowli without a website, best rated first”', 'A ranked list with ratings, review counts, website status and phone numbers.'],
      ['“Build a website concept for the top one”', 'Audit → design kit → two themes scored → verified concept and proposal in about 90 s.'],
      ['“Email them about a redesign”', 'Finds a verified address and drafts a personal email. Say “send it” to send.'],
    ],
    featured: true,
  },
  {
    slug: 'emora',
    name: 'Emora',
    tag: 'AI Companion',
    category: 'Agents & Voice',
    year: '2026',
    subtitle: 'A local-first, emotion-aware AI companion',
    blurb:
      'Local Qwen3-4B on MLX, selective memory and a non-clinical emotion engine — a companion that remembers the person, not just the prompt.',
    overview: [
      'Emora is a private companion web app that runs its language model on the user’s own machine. Chat is powered by Qwen3-4B through MLX, memory is selective rather than total, and a non-clinical emotion engine shapes how it responds — all without a single external API key.',
      'A “Companion Brain” orchestrates streaming voice and a VRM avatar with lip sync, gaze and gestures, so the conversation feels present rather than typed.',
    ],
    stack: ['Python', 'FastAPI', 'MongoDB', 'Qwen3-4B · MLX', 'Qwen2-VL', 'Qwen3-TTS / Kokoro', 'VRM · Three.js'],
    pipeline: ['Voice & text in', 'Qwen3-4B on MLX', 'Selective memory', 'Emotion engine', 'Streaming voice + avatar'],
    highlights: [
      'Local Qwen3-4B chat via MLX with selective MongoDB memory.',
      'Non-clinical emotion engine that informs tone, not diagnosis.',
      'Companion Brain driving streaming TTS and a VRM avatar — lip sync, gaze, gestures.',
      'JWT auth, rate limiting and a pytest suite running in CI.',
    ],
    facts: [
      { value: 0, label: 'external API keys required' },
      { value: 4, suffix: 'B', label: 'parameter chat model, running locally' },
      { text: 'CI', label: 'pytest suite with JWT auth & rate limits' },
    ],
    repo: gh('AI-Companion'),
    doi: '10.5281/zenodo.22267180',
    featured: true,
  },
  {
    slug: 'traceai',
    name: 'TraceAI',
    tag: 'Model Behaviour',
    category: 'Evaluation',
    year: '2026',
    subtitle: 'Behavioural analysis for local language model checkpoints',
    blurb:
      'Versioned probes across local checkpoints, deterministic rubrics and failure-rate trajectories — every raw response kept as inspectable evidence.',
    overview: [
      'Models change between checkpoints in ways benchmarks rarely show. TraceAI is a local-first CLI that runs versioned probes across checkpoints, scores responses with deterministic rubrics, and reports failure-rate trajectories with bootstrap confidence intervals.',
      'Nothing is summarised away: every raw response and rationale is saved as inspectable evidence in SQLite and JSONL, with a local dashboard, checkpoint watchers and progression gates.',
    ],
    stack: ['Python', 'SQLite', 'MLX', 'Transformers', 'llama.cpp', 'Ollama', 'CLI'],
    pipeline: ['Versioned probes', 'Run across checkpoints', 'Deterministic rubrics', 'Bootstrap intervals', 'Dashboard & gates'],
    highlights: [
      'Runtime-agnostic: MLX, Transformers, llama.cpp and Ollama.',
      'Deterministic rubric scoring — reproducible, not vibes.',
      'Failure-rate trajectories with bootstrap intervals across checkpoints.',
      'Raw responses and rationales stored as evidence; checkpoint watchers and progression gates.',
    ],
    facts: [
      { value: 4, label: 'inference runtimes supported' },
      { value: 100, suffix: '%', label: 'of raw responses kept as evidence' },
      { text: 'SQLite · JSONL', label: 'inspectable evidence store' },
    ],
    repo: gh('TraceAI'),
    doi: '10.5281/zenodo.23242215',
    featured: true,
  },
  {
    slug: 'jarvis',
    name: 'Jarvis',
    tag: 'Local Assistant',
    category: 'Agents & Voice',
    year: '2026',
    subtitle: 'A local-first voice assistant with live tools and a terminal presence',
    blurb:
      'Wake word, local inference on Ollama, live web and weather tools, real project generation — and a terminal aura that follows listening, transcribing, working, speaking.',
    overview: [
      'Jarvis is a local AI companion built for daily use. It listens for a wake word, thinks on a local Ollama model, reaches for live tools when a question needs fresh facts, and can turn an idea into a real project folder with code and a README.',
      'The terminal carries presence rather than logs: an animated aura moves through listening, transcribing, working and speaking, and speech starts with the first finished sentence while the rest is still being generated.',
    ],
    stack: ['Python 3.12', 'Ollama · Qwen3-4B', 'faster-whisper', 'SQLite memory', 'macOS tools', 'uv'],
    pipeline: ['Wake word + STT', 'Provider-neutral brain', 'Live tool router', 'Project builder', 'Streaming speech'],
    highlights: [
      'Wake word with follow-up turn-taking and faster-whisper recognition.',
      'Local inference through Ollama when privacy and latency matter.',
      'Live weather and web search answered with source links.',
      'Builds runnable projects into fresh folders, with validation output.',
      'Mail drafts and replies — sent only on a separate “send it”.',
    ],
    facts: [
      { value: 4, label: 'states: listen · transcribe · work · speak' },
      { value: 4, suffix: 'B', label: 'parameter local model via Ollama' },
      { value: 0.7, decimals: 1, suffix: 's', label: 'of silence ends a turn (default)' },
    ],
    repo: gh('Jarvis'),
    quickstart: [
      { cmd: 'ollama pull qwen3:4b-instruct-2507-q4_K_M' },
      { cmd: 'uv run jarvis --doctor', out: ['environment ok · microphone ok · ollama ok'] },
      { cmd: 'uv run jarvis --voice', out: ['listening for “jarvis”…'] },
    ],
    prompts: [
      ['“Jarvis, what’s the current weather?”', 'Live conditions and today’s summary from your city or approximate location.'],
      ['“Search the web for Python pathlib documentation”', 'Searches live sources, summarises and links them.'],
      ['“Build a countdown timer website with start and reset buttons”', 'A fresh builds/ project with a README and validation output.'],
    ],
  },
  {
    slug: 'sentinelai',
    name: 'SentinelAI',
    tag: 'AI Governance',
    category: 'Evaluation',
    year: '2026',
    subtitle: 'Enterprise AI governance for financial AI systems',
    blurb:
      'A local model extracts the request; versioned rules across six expert domains make the call — approve, review or block, fully traceable.',
    overview: [
      'SentinelAI is a governance CLI built on one rule: the language model never makes the call. A local MLX model only extracts a structured request; every approve, review or block decision comes from deterministic, versioned JSON rules.',
      'Six expert domains — Policy, Fraud, Risk, Compliance, Spend and Audit — each weigh in, and every decision carries full traceability back to the rule that made it.',
    ],
    stack: ['Python', 'Pydantic', 'Local MLX LLM', 'Rule-based expert systems', 'Typer', 'Rich'],
    pipeline: ['Natural-language request', 'MLX extracts structure', 'Six expert domains', 'Versioned JSON rules', 'Approve · Review · Block'],
    highlights: [
      'Language understanding cleanly separated from decision-making.',
      'Deterministic, versioned rules across Policy, Fraud, Risk, Compliance, Spend and Audit.',
      'Every decision traceable to the rule that produced it.',
      'A considered CLI experience with Typer and Rich.',
    ],
    facts: [
      { value: 6, label: 'expert domains' },
      { value: 3, label: 'outcomes — approve, review, block' },
      { value: 100, suffix: '%', label: 'of decisions from versioned rules' },
    ],
    repo: gh('SentinelAI'),
  },
  {
    slug: 'minigpt',
    name: 'MiniGPT V2',
    tag: 'Transformers',
    category: 'Deep Learning',
    year: '2026',
    subtitle: 'A GPT-style transformer for emotional support, from scratch',
    blurb: 'RMSNorm, SwiGLU, weight tying and a custom 16k BPE tokenizer — trained on 52,137 support dialogues. Eval 4 → 7.5 / 10.',
    overview: [
      'MiniGPT-Emotional-Support V2 is a GPT-style transformer written from the ground up in PyTorch — RMSNorm, SwiGLU activations and weight tying — paired with a custom 16k-vocabulary BPE tokenizer.',
      'Trained on 52,137 emotional-support conversation pairs, V2 lifted internal evaluation from 4/10 in V1 to 7.5/10 and became a genuinely conversational support chatbot.',
    ],
    stack: ['Python', 'PyTorch', 'Transformer architecture', 'BPE tokenizer', 'NLP'],
    pipeline: ['52,137 support pairs', 'Custom 16k BPE', 'RMSNorm + SwiGLU blocks', 'Weight-tied head', 'Evaluate V1 → V2'],
    highlights: [
      'Every layer implemented by hand — no pretrained weights.',
      'RMSNorm, SwiGLU and weight tying for a leaner, more stable model.',
      'Custom byte-pair-encoding tokenizer with a 16k vocabulary.',
      'Internal evaluation improved from 4/10 to 7.5/10.',
    ],
    facts: [
      { value: 52137, label: 'emotional-support training pairs' },
      { value: 16, suffix: 'k', label: 'token BPE vocabulary' },
      { value: 7.5, decimals: 1, suffix: '/10', label: 'internal eval, up from 4/10' },
    ],
    repo: gh('MiniGPT-Emotional-Support'),
  },
  {
    slug: 'sign-language',
    name: 'SignFormer',
    tag: 'Computer Vision',
    category: 'Deep Learning',
    year: '2026',
    subtitle: 'Real-time sign-language letter recognition from a webcam',
    blurb: 'A baseline CNN extended into a transformer-style SignFormer, with live webcam inference through MediaPipe hand landmarks.',
    overview: [
      'A deep-learning pipeline that recognises sign-language letters from images and live video. A baseline CNN learns visual features; SignFormer reuses that backbone and adds transformer blocks to classify more accurately.',
      'For real-time use, MediaPipe finds the hand in each webcam frame, the crop is classified, and the predicted letter appears live — accessibility-focused, end to end.',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'Transformer blocks', 'MediaPipe'],
    pipeline: ['Sign Language MNIST', 'Baseline CNN', 'SignFormer blocks', 'MediaPipe hand crop', 'Live letter prediction'],
    highlights: [
      'End-to-end training pipeline for sign-language letter classification.',
      'Baseline CNN reused as the backbone for SignFormer.',
      'Transformer blocks layered on CNN features.',
      'Real-time webcam prediction from hand landmarks.',
    ],
    facts: [
      { value: 2, label: 'architectures compared — CNN and SignFormer' },
      { text: 'Live', label: 'webcam inference via MediaPipe' },
      { text: 'MNIST', label: 'Sign Language MNIST dataset' },
    ],
    repo: gh('Sign_language_detection'),
  },
  {
    slug: 'student-risk',
    name: 'Risk Portal',
    tag: 'Deployed ML',
    category: 'Applied ML',
    year: '2026',
    subtitle: 'Student performance risk prediction, live on Render',
    blurb: 'Ten habit and lifestyle signals in; a low / medium / high risk level, confidence, top factors and advice out.',
    overview: [
      'A production-style ML app that estimates a student’s academic risk from behaviour and support signals — study hours, attendance, sleep, social media, mental-health rating, exercise, diet, internet quality, part-time work and extracurriculars.',
      'A trained scikit-learn pipeline sits behind a Python backend and a single-page frontend, returning a risk level with its confidence, a probability for every class, the most influential signals and practical suggestions.',
    ],
    stack: ['Python', 'scikit-learn', 'Pandas', 'JSON API', 'Vanilla JS', 'Render'],
    pipeline: ['10 behavioural inputs', 'Normalisation', 'scikit-learn pipeline', 'Risk + confidence', 'Advice in the UI'],
    highlights: [
      'Trained pipeline with input normalisation and safe defaults.',
      'Probability bars across all risk classes and the top influencing signals.',
      'Local JSON API and a single-page dashboard — no build step.',
      'Deployed and live on Render.',
    ],
    facts: [
      { value: 10, label: 'behavioural input signals' },
      { value: 3, label: 'risk levels — low, medium, high' },
      { text: 'Live', label: 'deployed on Render' },
    ],
    repo: gh('Student-Performance-Risk-Portal'),
    live: 'https://student-performance-risk-portal-2.onrender.com',
  },
  {
    slug: 'customer-intelligence',
    name: 'Customer Intelligence',
    tag: 'Applied ML',
    category: 'Applied ML',
    year: '2026',
    subtitle: 'Segmentation and recommendations from raw retail transactions',
    blurb: 'RFM signals, K-Means chosen by silhouette score, neural embeddings and PCA / t-SNE views — served through FastAPI.',
    overview: [
      'A customer-intelligence system built on the UCI Online Retail dataset. Recency, frequency and monetary features are engineered from raw transactions, then clustered with K-Means and validated with silhouette scores.',
      'A neural embedding layer adds a learned representation of each customer, PCA and t-SNE make the segments visible, and evaluation-backed recommendations are served through FastAPI.',
    ],
    stack: ['Python', 'TensorFlow', 'Keras', 'scikit-learn', 'Pandas', 'FastAPI'],
    pipeline: ['UCI Online Retail', 'RFM features', 'K-Means clusters', 'Neural embeddings', 'Served via FastAPI'],
    highlights: [
      'RFM feature engineering from raw transaction logs.',
      'Cluster count chosen by silhouette score, not guesswork.',
      'Neural embeddings with PCA / t-SNE visualisation.',
      'Recommendations served through a FastAPI service.',
    ],
    facts: [
      { text: 'RFM', label: 'recency · frequency · monetary' },
      { text: 'K-Means', label: 'validated by silhouette scores' },
      { text: 'API', label: 'served via FastAPI' },
    ],
    repo: gh('customer-intelligence-system'),
  },
  {
    slug: 'lstm-chatbot-word2vec',
    name: 'LSTM Chatbot · Word2Vec',
    tag: 'Classical NLP',
    category: 'Deep Learning',
    year: '2026',
    subtitle: 'A conversational model built before transformer-style attention',
    blurb: 'Word2Vec learns word embeddings from dialogue and a two-layer LSTM predicts the next token.',
    overview: [
      'This experiment rebuilds a dialogue model with classical NLP. Word2Vec learns relationships between words from the dialogue corpus, then a two-layer LSTM learns to predict the next word in a sequence.',
      'At inference time, temperature controls sampling from the predicted distribution as the model builds a reply one token at a time.',
    ],
    stack: ['Python', 'Word2Vec', 'LSTM', 'Sequence Modeling'],
    pipeline: ['Dialogue corpus', 'Word2Vec', 'Sequence windows', 'Two-layer LSTM', 'Temperature sampling'],
    highlights: [
      'Trains Word2Vec embeddings on the dialogue corpus.',
      'Uses a stacked LSTM for next-token prediction.',
      'Generates replies by sampling successive tokens with a configurable temperature.',
    ],
    facts: [
      { value: 2, label: 'stacked LSTM layers' },
      { text: 'Word2Vec', label: 'learned word embeddings' },
      { text: 'Sampling', label: 'temperature-controlled replies' },
    ],
    repo: gh('lstm-chatbot-word2vec'),
  },
  {
    slug: scaling.slug,
    name: scaling.name,
    tag: 'Feature Scaling',
    category: 'Applied ML',
    year: scaling.year,
    subtitle: scaling.subtitle,
    blurb: scaling.approach,
    overview: [scaling.approach, scaling.limits],
    stack: scaling.tech,
    pipeline: scaling.steps.map((step) => step.name),
    highlights: scaling.observations,
    facts: scaling.evidence.map(({ value, label }) => ({ text: value, label })),
    repo: gh('Breast-Cancer-Detection'),
  },
]

export type Repo = {
  name: string
  desc: string
  lang: string | null
  /** last push, from GitHub */
  pushed: string
  stars?: number
  kind: 'case' | 'study' | 'fork' | 'wip'
  slug?: string
  topic?: string
}

/** Public repositories and past contributions, ordered by last push. */
export const repos: Repo[] = [
  { name: 'tensor-harness-lab', desc: 'Paired tests for context policies and experimental weight edits', lang: 'Python', pushed: '2026-12-12', kind: 'case', slug: 'tensor-harness-lab' },
  { name: 'Nova', desc: 'Voice-first personal agent for research, websites and outreach', lang: 'Python', pushed: '2026-12-12', kind: 'case', slug: 'nova' },
  { name: 'Maheshreddy-ML', desc: 'Source for this portfolio and GitHub profile', lang: 'TypeScript', pushed: '2026-12-12', kind: 'study', topic: 'Portfolio' },
  { name: 'TraceAI', desc: 'Behavioural analysis for local LLM checkpoints', lang: 'Python', pushed: '2026-12-08', kind: 'case', slug: 'traceai' },
  { name: 'myMLlib', desc: 'Regression and neural nets with manual backprop + Adam, on pure NumPy', lang: 'Python', pushed: '2026-12-08', kind: 'study', topic: 'From scratch' },
  { name: 'AI-Companion', desc: 'Emora — local-first, emotion-aware companion', lang: 'Python', pushed: '2026-12-08', stars: 2, kind: 'case', slug: 'emora' },
  { name: 'Hyderabad_House_Rent_Predictor', desc: 'Linear regression by manual gradient descent on messy local listings', lang: 'Python', pushed: '2026-12-08', kind: 'study', topic: 'From scratch' },
  { name: 'Jarvis', desc: 'Local-first voice assistant with live tools', lang: 'Python', pushed: '2026-09-13', kind: 'case', slug: 'jarvis' },
  { name: 'SentinelAI', desc: 'Enterprise AI governance for financial AI systems', lang: 'Python', pushed: '2026-07-26', kind: 'case', slug: 'sentinelai' },
  { name: 'PropertyShield-AI', desc: 'Work in progress', lang: null, pushed: '2026-06-23', kind: 'wip' },
  { name: 'AegisAI', desc: 'Fork — AI governance, risk & compliance platform (PR #338)', lang: 'Python', pushed: '2026-06-05', kind: 'fork' },
  { name: 'MiniGPT-Emotional-Support', desc: 'GPT-style transformer + 16k BPE, from scratch', lang: 'Python', pushed: '2026-06-03', kind: 'case', slug: 'minigpt' },
  { name: 'customer-intelligence-system', desc: 'RFM, K-Means and neural embeddings', lang: 'Python', pushed: '2026-05-20', kind: 'case', slug: 'customer-intelligence' },
  { name: 'Disease-prediction', desc: 'Fork — Bayes survival calculator (merged PR #246)', lang: 'HTML', pushed: '2026-05-17', kind: 'fork' },
  { name: 'F1-Pit', desc: 'Next-lap pit-stop prediction — CatBoost, GroupKFold by race, threshold tuning', lang: 'Python', pushed: '2026-05-12', kind: 'study', topic: 'Tabular ML' },
  { name: 'Student-Performance-Risk-Portal', desc: 'Academic risk prediction, live on Render', lang: 'HTML', pushed: '2026-03-31', kind: 'case', slug: 'student-risk' },
  { name: 'Sign_language_detection', desc: 'CNN + SignFormer, real-time webcam inference', lang: 'Python', pushed: '2026-03-24', kind: 'case', slug: 'sign-language' },
  { name: 'lstm-chatbot-word2vec', desc: 'Dialogue before transformers — Word2Vec semantics + two-layer LSTM, temperature sampling', lang: 'Python', pushed: '2026-03-14', kind: 'case', slug: 'lstm-chatbot-word2vec' },
  { name: 'shakespeare-text-generator-lstm', desc: 'Bidirectional LSTM language model trained on Shakespeare dialogue', lang: 'Python', pushed: '2026-03-10', kind: 'study', topic: 'NLP' },
  { name: 'EmailFilterAI', desc: 'TF-IDF + neural spam classifier — 98.65% test accuracy', lang: 'Python', pushed: '2025-08-28', kind: 'study', topic: 'NLP' },
  { name: 'Kaggle', desc: 'Competition notebooks — Titanic with feature engineering and XGBoost', lang: 'Python', pushed: '2025-08-25', kind: 'study', topic: 'Tabular ML' },
  { name: 'Breast-Cancer-Detection', desc: 'Logistic regression from scratch, no ML libraries — 92%+ accuracy', lang: 'Python', pushed: '2025-07-13', kind: 'case', slug: 'logistic-regression' },
]

export const publicRepos = repos.filter((repo) => repo.kind !== 'fork')

export const contributions = [
  { repo: 'aliviahossain/Disease-prediction', pr: '#246', status: 'Merged', what: 'Standardised preprocessing module under backend/preprocessing.' },
  { repo: 'SdSarthak/AegisAI', pr: '#338', status: 'Merged', what: 'Standardised ML training pipeline for Guard Safety Prediction.' },
]

// The original forks are gone, but the merged changes are still available upstream.
export function repoUrl(name: string) {
  const change = contributions.find((c) => c.repo.endsWith('/' + name))
  return change ? `https://github.com/${change.repo}/pull/${change.pr.slice(1)}` : gh(name)
}

/** his own words, from the GitHub profile README */
export const modes = [
  { k: 'Build mode', v: 'Turning ideas into working ML systems' },
  { k: 'Research mode', v: 'Testing, measuring, documenting, improving' },
  { k: 'Open-source mode', v: 'Shipping public work and learning in the open' },
]

export const skills = [
  { group: 'Languages & Tools', items: ['Python', 'C', 'SQL', 'FastAPI', 'REST APIs', 'Git', 'Render'] },
  {
    group: 'AI Systems',
    items: ['LLM Orchestration', 'Agentic Architectures', 'Semantic Layers', 'Ontology Generation', 'ETL Pipelines', 'MLX · Ollama · llama.cpp'],
  },
  { group: 'ML & Deep Learning', items: ['PyTorch', 'TensorFlow', 'Keras', 'scikit-learn', 'Transformers', 'CNN · RNN · LSTM'] },
  { group: 'NLP & Vision', items: ['BPE Tokenization', 'Language Modeling', 'Word2Vec', 'TF-IDF', 'Object Detection'] },
]

export const achievements = [
  { k: 'Top 50', v: 'Nothing Essential Lab S1 — globally, among students' },
  { k: 'Top 100', v: 'Vadodara Hackathon 6.0' },
  { k: 'CS50', v: 'Python · Harvard (edX), 2025' },
]

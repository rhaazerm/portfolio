/**
 * ---------------------------------------------------------------------------
 *  RHAAZERM — VIBE CODER PORTFOLIO DATA
 *  Edit this single file to customize personal links, email, photos, or demos.
 * ---------------------------------------------------------------------------
 */

export const profile = {
    brand: 'RHAAZERM',
    domainPrefix: 'rhaazerm.dev/',
    name: 'Rhaazerm',
    initials: 'RZ',
    role: 'Full-Stack Laravel & AI Application Developer',
    email: 'hello@rhaazerm.dev', // TODO: update to your real email
    githubUsername: 'rhaazerm',  // TODO: update to your real GitHub username
    linkedinUrl: 'https://linkedin.com', // TODO: update to your LinkedIn profile URL
    locationShort: 'Banjarbaru, Indonesia — WITA / UTC+8',
    locationCaption: 'Based in Indonesia, working worldwide',
    availability: 'Open for remote & freelance',
    portraitImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1800&q=80', // TODO: swap with your personal developer portrait URL
    heroIntro:
        'I pair AI agents with real full-stack Laravel engineering to ship production multimodal & RAG web apps in days, not quarters.',
    studioStatement:
        "I'm a full-stack Laravel & AI developer helping founders and teams turn rough ideas into fast, thoughtful software.",
    summary:
        'Full-Stack Laravel & AI Application Developer specializing in multimodal Gemini Vision OCR, retrieval-grounded RAG chatbots, asynchronous database queue pipelines, and Sanctum REST APIs built for international remote teams.',
    bioLeft: {
        eyebrow: 'Who I am',
        title: 'PROMPT FIRST',
        body: 'Every build begins with structured prompts, crisp relational schemas, JSON output contracts, and explicit edge cases—before a single component exists. Architecture comes first; boilerplate gets delegated.',
    },
    bioRight: {
        eyebrow: 'How I work',
        title: 'SHIP DAILY',
        body: 'AI agents draft fast while I review, refactor, enforce DB::transaction() integrity, write automated PHPUnit feature tests, and push working live previews every single day.',
    },
};

export const githubUrl = `https://github.com/${profile.githubUsername}`;
export const repoUrl = (repo) => `${githubUrl}/${repo}`;

export const navLinks = [
    { id: 'about-stage', label: 'About' },
    { id: 'workflow', label: 'Work' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
];

export const manifestoWords = [
    'I', 'TURN', 'PLAIN-ENGLISH', 'PROMPTS', 'INTO', 'PRODUCTS',
    'THAT', 'LOOK', 'DESIGNED,', 'FEEL', 'FAST,', 'AND', 'ACTUALLY', 'SHIP.',
];

// Words for Section 7 pinned editorial statement (cobalt-highlighted keywords marked)
export const studioStatementWords = [
    { text: "I'm", accent: false },
    { text: 'a', accent: false },
    { text: 'full-stack', accent: true },
    { text: 'Laravel', accent: true },
    { text: '&', accent: true },
    { text: 'AI', accent: true },
    { text: 'developer', accent: false },
    { text: 'helping', accent: false },
    { text: 'founders', accent: false },
    { text: 'and', accent: false },
    { text: 'teams', accent: false },
    { text: 'turn', accent: false },
    { text: 'rough', accent: false },
    { text: 'ideas', accent: false },
    { text: 'into', accent: false },
    { text: 'fast,', accent: true },
    { text: 'thoughtful', accent: true },
    { text: 'software.', accent: true },
];

export const metrics = [
    { value: '5+', label: 'Production Apps', note: 'Standalone Laravel & AI repos' },
    { value: '48h', label: 'MVP Prototypes', note: 'Spec to interactive build' },
    { value: 'Laravel 12', label: '+ AI', note: 'Gemini Vision, RAG & Queues' },
    { value: '100%', label: 'Tested Code', note: 'PHPUnit + Http::fake() suites' },
];

/**
 * Section 5: Full-bleed dual-column Unsplash workspace photography.
 * Swap any URL below with your own studio or project photography anytime.
 */
export const splitBillboardImages = {
    // Left stack slides DOWNWARD on scroll (Step 1 -> Step 2 -> Step 3)
    left: [
        {
            src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80',
            alt: 'Clean backend code architecture on dark display',
            caption: '01 // CLEAN ARCHITECTURE',
        },
        {
            src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80',
            alt: 'Minimal developer laptop workstation',
            caption: '02 // FAST ITERATION',
        },
        {
            src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80',
            alt: 'Precision hardware and systems engineering',
            caption: '03 // SYSTEM PRECISION',
        },
    ],
    // Right stack slides UPWARD in opposite direction (Step 1 -> Step 2 -> Step 3)
    right: [
        {
            src: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1400&q=80',
            alt: 'Modern engineering desk and code screen',
            caption: '01 // PRODUCTION DELIVERY',
        },
        {
            src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80',
            alt: 'Structured AI data streams and systems',
            caption: '02 // MULTIMODAL AI',
        },
        {
            src: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80',
            alt: 'Full-stack software deployment workspace',
            caption: '03 // SHIP DAILY',
        },
    ],
};

export const capabilityPillars = [
    {
        num: '01',
        title: 'Agent pair-coding',
        detail: 'Structured system prompts, strict Form Requests, and fast agentic iteration under senior architectural review.',
    },
    {
        num: '02',
        title: 'Design taste',
        detail: 'Editorial Swiss clarity and Stripe/Linear discipline—zero bloated dashboards or generic template clutter.',
    },
    {
        num: '03',
        title: 'Live from day one',
        detail: 'Real MySQL schemas, seeded demo states, and deployable builds shipped continuously instead of static slide decks.',
    },
];

export const capabilities = [
    {
        id: 'mvp',
        num: '01',
        title: 'AI-ASSISTED MVPS',
        badge: '48H–2W DELIVERY',
        headline: 'From plain-English brief to working production MVP.',
        description:
            'Turn validated SaaS concepts into real, multi-user web applications with authentication, relational databases, clean UI, and live AI workflows—ready for early customers or investor demos.',
        deliverables: ['System architecture & MySQL schema', 'Auth + One-Click Demo workspace', 'Deployed production preview'],
        codeSnippet: 'Prompt Spec → Laravel 12 → Seeded Demo → Live URL',
    },
    {
        id: 'laravel',
        num: '02',
        title: 'FULL-STACK LARAVEL SAAS',
        badge: 'LARAVEL 12 · MYSQL 8',
        headline: 'Transactional backends engineered to scale cleanly.',
        description:
            'Production Laravel 12 applications with isolated service layers, atomic DB::transaction() writes, database queue workers, Sanctum REST APIs for Flutter mobile apps, and PHPUnit test suites.',
        deliverables: ['Sanctum REST API v1 for Flutter', 'Database queues & status polling', 'Automated PHPUnit feature tests'],
        codeSnippet: 'DB::transaction() + Sanctum + Queue::work()',
    },
    {
        id: 'rag',
        num: '03',
        title: 'RAG & VISION PIPELINES',
        badge: 'GEMINI MULTIMODAL',
        headline: 'Deterministic AI extraction and grounded customer Q&A.',
        description:
            'Build high-trust multimodal features using Gemini Vision OCR with strict JSON schemas, PDF/Markdown document chunking, context-only RAG retrieval with honest refusal guardrails, and embeddable widgets.',
        deliverables: ['Strict responseMimeType JSON contracts', 'Chunking & citation retrieval engine', 'Zero-hallucination fallback logic'],
        codeSnippet: 'Image / Docs → Chunker → Gemini JSON → Verified UI',
    },
    {
        id: 'agents',
        num: '04',
        title: 'PROMPT & AGENT SETUPS',
        badge: 'WORKFLOW SYSTEMS',
        headline: 'Repeatable agentic coding pipelines for lean teams.',
        description:
            'Design structured prompt templates, review checklists, isolated service conventions, and automated test gates so your engineering team ships 3x faster without introducing technical debt.',
        deliverables: ['Repo architecture rules & skills', 'Structured JSON evaluation harnesses', 'CI/CD quality & test gates'],
        codeSnippet: 'Spec Rules → Agent Build → PHPUnit Gate → Ship ✓',
    },
];

// Section 7: 4 Modular Blocks with Abstract Varying-Thickness Swiss Optical Bands (V-I-B-E -> C-O-D-E)
export const vibeMorphCards = [
    {
        index: '01',
        frontLetter: 'V',
        frontLabel: 'VELOCITY',
        frontDetail: 'Days, not quarters.',
        backLetter: 'C',
        backLabel: 'CRAFT',
        backDetail: 'Clean architecture.',
        frontBg: '#2563EB',
        frontText: '#FFFFFF',
        backBg: '#0B0F19',
        backText: '#FFFFFF',
        // Thick cobalt/ice bars + medium slits + thin rules (240px optical tile)
        frontBands:
            'linear-gradient(to bottom, #DBEAFE 0px, #DBEAFE 30px, transparent 30px, transparent 42px, #0B0F19 42px, #0B0F19 48px, transparent 48px, transparent 74px, rgba(219,234,254,0.65) 74px, rgba(219,234,254,0.65) 92px, transparent 92px, transparent 102px, rgba(11,15,25,0.45) 102px, rgba(11,15,25,0.45) 144px, transparent 144px, transparent 156px, #DBEAFE 156px, #DBEAFE 162px, transparent 162px, transparent 194px, rgba(219,234,254,0.4) 194px, rgba(219,234,254,0.4) 220px, transparent 220px, transparent 240px)',
        backBands:
            'linear-gradient(to bottom, #2563EB 0px, #2563EB 38px, transparent 38px, transparent 50px, #DBEAFE 50px, #DBEAFE 55px, transparent 55px, transparent 86px, rgba(37,99,235,0.7) 86px, rgba(37,99,235,0.7) 108px, transparent 108px, transparent 126px, rgba(219,234,254,0.35) 126px, rgba(219,234,254,0.35) 158px, transparent 158px, transparent 172px, #2563EB 172px, #2563EB 180px, transparent 180px, transparent 240px)',
    },
    {
        index: '02',
        frontLetter: 'I',
        frontLabel: 'INTELLIGENCE',
        frontDetail: 'Vision, RAG & JSON.',
        backLetter: 'O',
        backLabel: 'ORCHESTRATE',
        backDetail: 'Queues & AI agents.',
        frontBg: '#0B0F19',
        frontText: '#F6F7F9',
        backBg: '#2563EB',
        backText: '#FFFFFF',
        frontBands:
            'linear-gradient(to bottom, transparent 0px, transparent 18px, #2563EB 18px, #2563EB 62px, transparent 62px, transparent 74px, #DBEAFE 74px, #DBEAFE 80px, transparent 80px, transparent 114px, rgba(37,99,235,0.55) 114px, rgba(37,99,235,0.55) 130px, transparent 130px, transparent 146px, rgba(219,234,254,0.4) 146px, rgba(219,234,254,0.4) 186px, transparent 186px, transparent 196px, #2563EB 196px, #2563EB 204px, transparent 204px, transparent 240px)',
        backBands:
            'linear-gradient(to bottom, rgba(11,15,25,0.42) 0px, rgba(11,15,25,0.42) 26px, transparent 26px, transparent 38px, #DBEAFE 38px, #DBEAFE 72px, transparent 72px, transparent 88px, #0B0F19 88px, #0B0F19 94px, transparent 94px, transparent 132px, rgba(219,234,254,0.55) 132px, rgba(219,234,254,0.55) 150px, transparent 150px, transparent 182px, rgba(11,15,25,0.5) 182px, rgba(11,15,25,0.5) 216px, transparent 216px, transparent 240px)',
    },
    {
        index: '03',
        frontLetter: 'B',
        frontLabel: 'BACKENDS',
        frontDetail: 'Laravel 12 & MySQL.',
        backLetter: 'D',
        backLabel: 'DEPLOY',
        backDetail: 'Verified & live.',
        frontBg: '#DBEAFE',
        frontText: '#0B0F19',
        backBg: '#F6F7F9',
        backText: '#0B0F19',
        frontBands:
            'linear-gradient(to bottom, #2563EB 0px, #2563EB 14px, transparent 14px, transparent 28px, rgba(37,99,235,0.35) 28px, rgba(37,99,235,0.35) 76px, transparent 76px, transparent 90px, #0B0F19 90px, #0B0F19 95px, transparent 95px, transparent 118px, #F6F7F9 118px, #F6F7F9 152px, transparent 152px, transparent 164px, rgba(37,99,235,0.5) 164px, rgba(37,99,235,0.5) 190px, transparent 190px, transparent 212px, #2563EB 212px, #2563EB 218px, transparent 218px, transparent 240px)',
        backBands:
            'linear-gradient(to bottom, #DBEAFE 0px, #DBEAFE 44px, transparent 44px, transparent 56px, #2563EB 56px, #2563EB 64px, transparent 64px, transparent 98px, rgba(11,15,25,0.14) 98px, rgba(11,15,25,0.14) 136px, transparent 136px, transparent 152px, #DBEAFE 152px, #DBEAFE 176px, transparent 176px, transparent 196px, #0B0F19 196px, #0B0F19 201px, transparent 201px, transparent 240px)',
    },
    {
        index: '04',
        frontLetter: 'E',
        frontLabel: 'EXECUTION',
        frontDetail: 'Tested & shipped.',
        backLetter: 'E',
        backLabel: 'ENGINEER',
        backDetail: 'Zero-bloat systems.',
        frontBg: '#F6F7F9',
        frontText: '#0B0F19',
        backBg: '#DBEAFE',
        backText: '#0B0F19',
        frontBands:
            'linear-gradient(to bottom, rgba(37,99,235,0.22) 0px, rgba(37,99,235,0.22) 36px, transparent 36px, transparent 52px, #0B0F19 52px, #0B0F19 58px, transparent 58px, transparent 84px, #DBEAFE 84px, #DBEAFE 132px, transparent 132px, transparent 144px, #2563EB 144px, #2563EB 154px, transparent 154px, transparent 188px, rgba(11,15,25,0.12) 188px, rgba(11,15,25,0.12) 222px, transparent 222px, transparent 240px)',
        backBands:
            'linear-gradient(to bottom, #F6F7F9 0px, #F6F7F9 24px, transparent 24px, transparent 36px, rgba(37,99,235,0.45) 36px, rgba(37,99,235,0.45) 80px, transparent 80px, transparent 96px, #0B0F19 96px, #0B0F19 102px, transparent 102px, transparent 136px, rgba(37,99,235,0.25) 136px, rgba(37,99,235,0.25) 174px, transparent 174px, transparent 192px, #2563EB 192px, #2563EB 206px, transparent 206px, transparent 240px)',
    },
];

export const marqueeItems = [
    'LARAVEL 12',
    'GEMINI VISION & RAG',
    'PROMPT ARCHITECTURE',
    'TAILWIND & ALPINE',
    'FLUTTER READY',
    'REST APIS',
    'MYSQL 8 TRANSACTIONS',
    'PHPUNIT TESTED',
];

export const projects = [
    {
        slug: 'ai-receipt-tracker',
        repo: 'ai-receipt-tracker',
        index: '01',
        displayTitle: 'RECEIPT LENS AI',
        title: 'AI Receipt & Expense Tracker',
        category: 'Multimodal Vision · Fintech SaaS',
        year: '2026',
        stageBg: '#0B0F19',
        tagline: 'Multimodal Gemini Vision OCR with split-screen human verification, Chart.js analytics, CSV export, and Sanctum REST API v1.',
        problem:
            'Manual receipt bookkeeping drains hours every week, while blind OCR introduces ledger errors. Mobile apps also need authenticated programmatic access.',
        solution:
            'Encodes uploaded receipt images to base64 for strict JSON extraction via Gemini Vision, renders a zoomable split-screen review editor with live Alpine.js line-item math, persists atomically via DB::transaction(), and exposes Sanctum REST endpoints for Flutter.',
        specs: [
            { k: 'AI Mode', v: 'Gemini Vision → JSON' },
            { k: 'Mobile API', v: 'Sanctum REST v1' },
            { k: 'Writes', v: 'DB::transaction()' },
            { k: 'Tests', v: '8 PHPUnit Suites' },
        ],
        stack: ['Laravel 12', 'MySQL 8', 'Gemini Vision', 'Sanctum', 'Alpine.js', 'Chart.js'],
        highlights: [
            'Isolated ReceiptScannerService with defensive JSON decoding, category matching, and tax/subtotal reconciliation.',
            'Split-screen verification screen with zoom controls and dynamic Alpine.js line-item recalculation.',
            'Analytics dashboard with 3 KPI cards, Chart.js doughnut breakdown, detail modal, and native PHP streamed CSV export.',
            'Protected POST /api/v1/receipts/scan and GET /api/v1/expenses endpoints ready for Flutter mobile integration.',
        ],
        architecture: [
            { label: 'Web / Flutter Upload', detail: 'JPG / PNG / WEBP multipart', layer: 'client' },
            { label: 'ReceiptScannerService', detail: 'base64 + strict JSON schema', layer: 'service' },
            { label: 'Gemini Vision API', detail: 'merchant, date, tax & items[]', layer: 'ai' },
            { label: 'Split-Screen Review', detail: 'zoom image + live Alpine math', layer: 'client' },
            { label: 'DB::transaction()', detail: 'expenses + expense_items', layer: 'data' },
            { label: 'Dashboard & API v1', detail: 'Chart.js · CSV · Sanctum', layer: 'service' },
        ],
        demoUrl: '',
    },
    {
        slug: 'ai-resume-tailor',
        repo: 'ai-resume-tailor',
        index: '02',
        displayTitle: 'RESUME TAILOR AI',
        title: 'AI Resume & Cover Letter Tailor',
        category: 'ATS Intelligence · Career SaaS',
        year: '2026',
        stageBg: '#101828',
        tagline: 'PDF/TXT resume extraction, 0–100 ATS match score gauge, missing keyword gap badges, and print-ready PDF packets.',
        problem:
            'Candidates applying to international remote engineering roles get rejected by ATS filters when reusing one generic resume across different job specs.',
        solution:
            'Extracts text from pasted resumes or .pdf/.txt uploads via smalot/pdfparser, scores alignment (0–100) against the target JD via Gemini JSON mode, flags missing keywords, and renders tailored resumes & cover letters with clean @media print PDF export.',
        specs: [
            { k: 'Ingestion', v: 'Paste · .TXT · .PDF' },
            { k: 'Scoring', v: '0–100 ATS Gauge' },
            { k: 'Export', v: '@media print PDF' },
            { k: 'Tests', v: '7 PHPUnit Suites' },
        ],
        stack: ['Laravel 12', 'MySQL 8', 'Gemini API', 'PdfParser', 'CommonMark', 'Alpine.js'],
        highlights: [
            'Two-step Alpine.js wizard with one-click Sample Resume & Job loader for instant evaluator demos.',
            'Visual SVG circular ATS match score gauge, missing keyword badges, and copy-to-clipboard buttons.',
            'Safe CommonMark rendering (raw HTML stripped) with rendered/raw Markdown toggle.',
            'Clean @media print stylesheet exporting Resume Only, Cover Letter Only, or Full Application Packet.',
        ],
        architecture: [
            { label: '2-Step Input Wizard', detail: 'resume input → target JD', layer: 'client' },
            { label: 'ResumeTextExtractor', detail: 'smalot/pdfparser + clean text', layer: 'service' },
            { label: 'ResumeTailorService', detail: 'ATS schema prompt & guardrails', layer: 'service' },
            { label: 'Gemini API', detail: 'score · gaps[] · resume · letter', layer: 'ai' },
            { label: 'resume_optimizations', detail: 'saved optimization history', layer: 'data' },
            { label: 'Results & Print PDF', detail: 'SVG gauge · badges · print CSS', layer: 'client' },
        ],
        demoUrl: '',
    },
    {
        slug: 'ai-seo-blog-generator',
        repo: 'ai-seo-blog-generator',
        index: '03',
        displayTitle: 'RANKDRAFT SEO',
        title: 'AI Automated SEO Blog Generator',
        category: 'Async Queue Pipeline · Content SaaS',
        year: '2026',
        stageBg: '#0E172A',
        tagline: 'Database-queued 1,000+ word SEO article synthesis with 3-second Alpine.js status polling, SEO checklist, and .md/.html exports.',
        problem:
            'Generating structured 1,000+ word long-form articles synchronously blocks PHP web workers, causes timeouts, and gives users zero live visibility.',
        solution:
            'Dispatches GenerateSeoArticleJob onto Laravel database queues with an explicit pending → processing → completed/failed lifecycle. Alpine.js polls every 3 seconds until done, rendering a Markdown previewer, 7-point SEO checklist, and .md/.html downloads.',
        specs: [
            { k: 'Queue', v: 'Laravel Database Driver' },
            { k: 'Polling', v: '3s Alpine.js Live Loop' },
            { k: 'Exports', v: '.MD + Standalone .HTML' },
            { k: 'Tests', v: '8 PHPUnit Suites' },
        ],
        stack: ['Laravel 12', 'Queues', 'MySQL 8', 'Gemini API', 'CommonMark', 'Alpine.js'],
        highlights: [
            'Resilient ShouldQueue worker (tries=2, timeout=150s) with clean failure capture and one-click retry.',
            'Structured JSON synthesis of SEO title, URL slug, meta description, H2/H3 outline, and 1,000+ word Markdown.',
            'Automated 7-point SEO metadata checklist card with live Google SERP snippet preview.',
            'Streamed Markdown download (YAML front matter) and styled self-contained HTML5 file export.',
        ],
        architecture: [
            { label: 'Keyword & Tone Form', detail: 'creates pending article record', layer: 'client' },
            { label: 'GenerateSeoArticleJob', detail: 'database queue · retries=2', layer: 'service' },
            { label: 'SeoArticleService', detail: 'Gemini JSON → 1,000+ words', layer: 'ai' },
            { label: 'DB::transaction()', detail: 'completed | failed + error log', layer: 'data' },
            { label: '3s Status Poller', detail: 'GET /articles/{id}/status', layer: 'service' },
            { label: 'Editorial Studio', detail: 'SEO checklist · .md · .html', layer: 'client' },
        ],
        demoUrl: '',
    },
    {
        slug: 'ai-rag-support-chatbot',
        repo: 'ai-rag-support-chatbot',
        index: '04',
        displayTitle: 'DOCCHAT RAG BOT',
        title: 'AI Customer Support RAG Chatbot',
        category: 'Retrieval-Augmented Generation · Support SaaS',
        year: '2026',
        stageBg: '#0B1120',
        tagline: 'Document chunking pipeline, strictly context-grounded Q&A with source citations, public chat page, and <script> widget.',
        problem:
            'Generic LLM chatbots hallucinate pricing, refund terms, and SLA promises when answering customer questions without strict documentation grounding.',
        solution:
            'Splits uploaded .txt/.md files or pasted FAQs into ~650-character searchable chunks in MySQL, retrieves top relevant chunks per query, instructs Gemini to answer strictly from context (refusing out-of-scope queries with zero API calls), and ships a public chat page + copyable <script> iframe widget.',
        specs: [
            { k: 'Ingestion', v: '.TXT / .MD Auto-Chunker' },
            { k: 'Grounding', v: 'Context-Only + Refusal' },
            { k: 'Embed', v: '<script> + Iframe Widget' },
            { k: 'Tests', v: '8 PHPUnit Suites' },
        ],
        stack: ['Laravel 12', 'MySQL 8', 'Gemini API', 'Alpine.js', 'Vanilla JS Widget'],
        highlights: [
            'Custom RagChatService with paragraph-aware chunking, stopword-filtered scoring, and source title citations.',
            'Zero-hallucination guardrail: out-of-scope questions return a polite fallback without calling Gemini.',
            'Live dashboard test sandbox + public shareable /chat/{embed_token} page with localStorage session continuity.',
            'Live /widget/{embed_token}.js script mounting a floating branded chat bubble & iframe on any site.',
        ],
        architecture: [
            { label: 'Knowledge Uploader', detail: '.txt / .md / pasted FAQ docs', layer: 'client' },
            { label: 'RagChatService Chunker', detail: '~650-char paragraph segments', layer: 'service' },
            { label: 'knowledge_chunks', detail: 'indexed per chatbot tenant', layer: 'data' },
            { label: 'Relevance Retriever', detail: 'title + keyword + phrase score', layer: 'service' },
            { label: 'Grounded Gemini Call', detail: 'strict context-only synthesis', layer: 'ai' },
            { label: 'Public Chat & Widget', detail: '/chat/{token} · /widget/{token}.js', layer: 'client' },
        ],
        demoUrl: '',
    },
    {
        slug: 'pos-inventory-store',
        repo: 'pos-inventory-store',
        index: '05',
        displayTitle: 'POS & RETAIL STORE',
        title: 'POS & Retail Inventory Web Store',
        category: 'Business Systems · Commerce Operations',
        year: '2025',
        stageBg: '#0B0F19',
        tagline: 'Multi-role cashier point-of-sale web store with atomic stock ledger updates and daily financial reporting.',
        problem:
            'Retail stores juggling checkout, inventory counts, and daily bookkeeping in disconnected tools suffer from stock drift and slow reconciliation.',
        solution:
            'A unified Laravel 12 business & cashier system where every POS checkout commits order items and stock decrements atomically inside one transaction, paired with role-scoped dashboards and revenue reports.',
        specs: [
            { k: 'Roles', v: 'Owner · Admin · Cashier' },
            { k: 'Ledger', v: 'Real-Time Stock Audit' },
            { k: 'Checkout', v: 'Atomic Sale + Stock Sync' },
            { k: 'Stack', v: 'Laravel 12 · MySQL 8' },
        ],
        stack: ['Laravel 12', 'PHP 8.3', 'MySQL 8', 'Blade', 'Tailwind CSS', 'Alpine.js'],
        highlights: [
            'Role-based access separating fast cashier checkout terminals from owner inventory & financial views.',
            'Atomic checkout transactions ensuring order headers, line items, and stock counts never diverge.',
            'Immutable stock-in / stock-out movement ledger for clear auditability.',
            'Daily and periodic financial revenue reporting designed for real-world store operators.',
        ],
        architecture: [
            { label: 'Cashier POS Terminal', detail: 'cart · payment · receipt', layer: 'client' },
            { label: 'Role Access Layer', detail: 'owner · admin · cashier guards', layer: 'service' },
            { label: 'Checkout Transaction', detail: 'order + items + stock decrement', layer: 'data' },
            { label: 'Stock Movement Ledger', detail: 'audited inventory history', layer: 'data' },
            { label: 'Financial Reporting', detail: 'daily sales & margin summaries', layer: 'client' },
        ],
        demoUrl: '',
    },
];

export const playgroundItems = [
    {
        id: 'pg-1',
        tag: 'GD IMAGE ENGINE',
        title: 'Thermal Receipt Generator',
        description: 'Procedural PHP GD Artisan command that renders crisp, OCR-legible thermal receipts with serrated edges and barcodes for automated vision testing.',
        repo: 'ai-receipt-tracker',
        span: 'md:col-span-5',
        theme: 'obsidian',
    },
    {
        id: 'pg-2',
        tag: 'VANILLA JS WIDGET',
        title: 'Zero-Dependency Chat Loader',
        description: 'Single <script> tag served dynamically by Laravel that injects an isolated floating launcher + branded iframe popover onto any external site.',
        repo: 'ai-rag-support-chatbot',
        span: 'md:col-span-7',
        theme: 'white',
    },
    {
        id: 'pg-3',
        tag: 'MANIFESTO TILE',
        title: 'PROMPT LESS. SHIP MORE.',
        description: 'Tight specs, verified transactions, live links.',
        repo: '',
        span: 'md:col-span-4',
        theme: 'cobalt',
        isStatement: true,
    },
    {
        id: 'pg-4',
        tag: 'PRINT CSS SYSTEM',
        title: 'ATS @media print PDF Sheet',
        description: 'Browser-native zero-Chromium PDF exporter formatting Markdown resumes and cover letters with automatic page breaks and clean margins.',
        repo: 'ai-resume-tailor',
        span: 'md:col-span-4',
        theme: 'ice',
    },
    {
        id: 'pg-5',
        tag: 'QUEUE UX LAB',
        title: '3-Second Alpine Status Poller',
        description: 'Lightweight JSON polling pattern tracking Laravel database queue jobs across pending → processing → completed without WebSocket infra.',
        repo: 'ai-seo-blog-generator',
        span: 'md:col-span-4',
        theme: 'white',
    },
];

export const clientNotes = [
    {
        index: '1 of 3',
        quote: 'Rhaazerm took a two-paragraph rough spec and delivered a working Laravel + Gemini Vision prototype with clean database transactions and PHPUnit tests in under 72 hours. Zero hand-holding required.',
        author: 'Daniel Lindholm',
        role: 'Founder, Northstar FinOps · Stockholm (Remote)',
        tag: 'AI MVP BUILD',
    },
    {
        index: '2 of 3',
        quote: 'Most AI demos break the moment real users touch them. His RAG support bot actually refuses out-of-scope questions, cites exact FAQ chunks, and dropped straight into our marketing site with one script tag.',
        author: 'Rachel Kowalski',
        role: 'Head of Product, CloudSync SaaS · Austin, TX',
        tag: 'RAG & EMBED WIDGET',
    },
    {
        index: '3 of 3',
        quote: 'Rare blend of strong Laravel backend discipline and genuine design taste. Our Sanctum API endpoints plugged straight into our Flutter app on the first pass, and the admin dashboard looks like Stripe built it.',
        author: 'Thomas Vermeer',
        role: 'Engineering Lead, Verve Commerce · Amsterdam',
        tag: 'LARAVEL + FLUTTER API',
    },
];

export const budgetOptions = ['$500–$1k', '$1k–$3k', '$3k–$5k', 'Custom'];
export const timelineOptions = ['ASAP', '1–2 weeks', '1 month'];

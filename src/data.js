/**
 * ---------------------------------------------------------------------------
 *  PORTFOLIO CONTENT & CONFIGURATION
 *  Edit this single file to update your personal branding, links, and demos.
 * ---------------------------------------------------------------------------
 */

export const profile = {
    brand: 'RHAAZERM',
    name: 'Rhaazerm',
    initials: 'RZ',
    role: 'Full-Stack Laravel & AI Application Developer',
    studioTag: 'VIBE CODER · PRODUCT ENGINEER',
    location: 'Remote · Worldwide (US / EU Overlap)',
    timezoneNote: 'Async-first workflow overlapping EU mornings and US evenings',
    email: 'hello@rhaazerm.dev', // TODO: replace with your email address
    githubUsername: 'rhaazerm',  // TODO: replace with your exact GitHub username
    availability: 'Open for remote & freelance',
    heroStatement:
        'I pair AI agents with real full-stack engineering to ship production Laravel & AI web apps in days, not quarters.',
    summary:
        'Full-Stack Laravel & AI Application Developer specializing in multimodal Gemini AI pipelines, retrieval-grounded RAG systems, queue-backed SaaS architectures, and Sanctum REST APIs built for web and Flutter clients.',
    bioLeft: {
        eyebrow: 'WHO I AM',
        title: 'PROMPT FIRST',
        body: 'I treat natural language specs as executable architecture. Before writing boilerplate, I design strict relational schemas, JSON output contracts, and failure boundaries—then orchestrate AI coding agents to accelerate delivery without sacrificing code ownership or maintainability.',
    },
    bioRight: {
        eyebrow: 'HOW I WORK',
        title: 'SHIP DAILY',
        body: 'Ideas stall when engineering drags on for months. I work in tight vertical slices: migrations, isolated service layers, atomic DB transactions, PHPUnit feature tests, and clean Swiss-grade interfaces—shipping verifiable production increments every single day.',
    },
};

export const githubUrl = `https://github.com/${profile.githubUsername}`;
export const repoUrl = (repo) => `${githubUrl}/${repo}`;

export const metrics = [
    { value: '5+', label: 'Production Apps', detail: 'Standalone Laravel & AI systems' },
    { value: '48h', label: 'MVP Prototypes', detail: 'Spec to working full-stack build' },
    { value: 'Laravel 12', label: '+ Gemini AI', detail: 'Vision, RAG & structured JSON' },
    { value: '100%', label: 'Tested Code', detail: 'PHPUnit + Http::fake() suites' },
];

export const workflowSteps = [
    {
        num: '01',
        tag: 'PROMPT',
        title: 'Prompt & Architecture',
        subtitle: 'System specs, schemas & edge cases',
        description:
            'Translate business goals into normalized MySQL schemas, strict JSON contracts, authorization rules, and failure states before generating a single line of application code.',
        artifacts: ['ERD & Migrations', 'JSON Schema Contract', 'Edge-Case Matrix'],
    },
    {
        num: '02',
        tag: 'BUILD',
        title: 'Agentic Build',
        subtitle: 'Laravel 12 + Multimodal & RAG AI APIs',
        description:
            'Isolate all Gemini Vision, RAG, and queue workflows inside dedicated app/Services classes paired with lean Form Requests, Sanctum APIs, and responsive Tailwind + Alpine.js interfaces.',
        artifacts: ['Service Isolation', 'Database Queues', 'Sanctum REST v1'],
    },
    {
        num: '03',
        tag: 'SHIP ✓',
        title: 'Refactor, Test & Ship',
        subtitle: 'Production-ready, audited & deployed',
        description:
            'Wrap multi-table writes in DB::transaction(), verify happy paths and API failure modes with PHPUnit feature tests, optimize assets via Vite, and ship cleanly to production.',
        artifacts: ['DB::transaction()', 'PHPUnit Feature Tests', 'Zero-Friction Deploy'],
    },
];

export const manifestoWords = [
    'I', 'TURN', 'PLAIN-ENGLISH', 'PROMPTS', 'INTO', 'PRODUCTS',
    'THAT', 'LOOK', 'DESIGNED,', 'FEEL', 'FAST,', 'AND', 'ACTUALLY', 'SHIP.',
];

export const vibeCards = [
    {
        letter: 'V',
        index: '01',
        title: 'Velocity with Rigor',
        summary: 'Ship complete vertical MVPs in 48 hours using agentic workflows anchored by strict architectural discipline.',
        surface: 'cobalt', // #2563EB
    },
    {
        letter: 'I',
        index: '02',
        title: 'Intelligent Pipelines',
        summary: 'Multimodal Gemini Vision OCR, ATS scoring engines, and zero-hallucination RAG knowledge retrieval.',
        surface: 'obsidian', // #0B0F19
    },
    {
        letter: 'B',
        index: '03',
        title: 'Bulletproof Backends',
        summary: 'Laravel 12, MySQL 8 atomic transactions, database queue workers, and automated PHPUnit verification.',
        surface: 'ice', // #DBEAFE
    },
    {
        letter: 'E',
        index: '04',
        title: 'Editorial Craft',
        summary: 'Interfaces inspired by Stripe, Linear, and Swiss typography—crisp, fast, and free of generic clutter.',
        surface: 'alabaster', // #F6F7F9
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
        displayTitle: 'AI RECEIPT TRACKER',
        title: 'AI Receipt & Expense Tracker',
        category: 'Multimodal Vision · Fintech SaaS',
        year: '2026',
        tagline: 'Multimodal Gemini Vision OCR with split-screen human verification and mobile-ready Sanctum REST API v1.',
        problem:
            'Manual receipt bookkeeping wastes hours every week, while blind OCR without verification introduces accounting errors. Mobile clients also require authenticated programmatic access.',
        solution:
            'Base64-encodes uploaded receipts for strict JSON extraction via Gemini Vision, presents a zoomable split-screen review editor with live Alpine.js line-item math, persists atomically via DB::transaction(), and exposes Sanctum REST endpoints for Flutter.',
        specs: [
            { k: 'AI Pipeline', v: 'Gemini Vision → JSON' },
            { k: 'Mobile API', v: 'Sanctum REST v1' },
            { k: 'Persistence', v: 'Atomic DB::transaction' },
            { k: 'Verification', v: '8 PHPUnit Feature Tests' },
        ],
        stack: ['Laravel 12', 'MySQL 8', 'Gemini Vision', 'Sanctum', 'Alpine.js', 'Chart.js'],
        highlights: [
            'Isolated ReceiptScannerService with defensive JSON decoding, category matching, and tax/subtotal reconciliation.',
            'Split-screen verification UI with zoom controls and dynamic Alpine.js line-item editing.',
            'Analytics dashboard with 3 KPI cards, Chart.js doughnut breakdown, detail modal, and streamed native PHP CSV export.',
            'Protected POST /api/v1/receipts/scan and GET /api/v1/expenses endpoints ready for Flutter integration.',
        ],
        architecture: [
            { label: 'Web / Flutter Upload', detail: 'JPG / PNG / WEBP multipart', layer: 'client' },
            { label: 'ReceiptScannerService', detail: 'base64 encode + strict JSON prompt', layer: 'service' },
            { label: 'Gemini Vision API', detail: 'merchant, tax, category & items[]', layer: 'ai' },
            { label: 'Split-Screen Editor', detail: 'zoom preview + Alpine.js line math', layer: 'client' },
            { label: 'DB::transaction()', detail: 'expenses + expense_items tables', layer: 'data' },
            { label: 'Dashboard & REST API', detail: 'Chart.js · CSV stream · /api/v1/*', layer: 'service' },
        ],
        demoUrl: '', // TODO: add deployed live demo URL
    },
    {
        slug: 'ai-resume-tailor',
        repo: 'ai-resume-tailor',
        index: '02',
        displayTitle: 'AI RESUME TAILOR',
        title: 'AI Resume & Cover Letter Tailor',
        category: 'ATS Intelligence · Career SaaS',
        year: '2026',
        tagline: 'PDF/TXT resume ingestion, ATS keyword gap analysis, match score gauge, and print-ready PDF packets.',
        problem:
            'Candidates targeting international US/EU remote roles get filtered out by ATS parsers when sending one static resume across distinct engineering job descriptions.',
        solution:
            'Extracts plain text from pasted resumes or uploaded .pdf/.txt files, scores alignment (0–100) against the target job description via Gemini JSON mode, highlights missing ATS keywords, and renders tailored resumes & cover letters with clean @media print PDF export.',
        specs: [
            { k: 'Ingestion', v: 'Paste · .TXT · .PDF' },
            { k: 'Scoring', v: '0–100 ATS Match Gauge' },
            { k: 'Export', v: '@media print PDF' },
            { k: 'Verification', v: '7 PHPUnit Feature Tests' },
        ],
        stack: ['Laravel 12', 'MySQL 8', 'Gemini API', 'PdfParser', 'CommonMark', 'Alpine.js'],
        highlights: [
            'Two-step Alpine.js wizard with one-click Sample Resume & Job loader for instant demos.',
            'SVG circular ATS score gauge, missing keyword gap badges, and copy-to-clipboard controls.',
            'Safe CommonMark rendering (raw HTML stripped) with rendered/raw Markdown toggle.',
            'Dedicated @media print layout exporting Resume Only, Cover Letter Only, or Full Packet PDF.',
        ],
        architecture: [
            { label: '2-Step Input Wizard', detail: 'resume input → target JD', layer: 'client' },
            { label: 'ResumeTextExtractor', detail: 'smalot/pdfparser + normalization', layer: 'service' },
            { label: 'ResumeTailorService', detail: 'ATS schema prompt & validation', layer: 'service' },
            { label: 'Gemini API', detail: 'score · gaps[] · resume · letter', layer: 'ai' },
            { label: 'resume_optimizations', detail: 'versioned optimization history', layer: 'data' },
            { label: 'Dashboard & Print PDF', detail: 'SVG gauge · badges · @media print', layer: 'client' },
        ],
        demoUrl: '',
    },
    {
        slug: 'ai-seo-blog-generator',
        repo: 'ai-seo-blog-generator',
        index: '03',
        displayTitle: 'RANKDRAFT SEO AI',
        title: 'AI Automated SEO Blog Generator',
        category: 'Async Queue Pipeline · Content SaaS',
        year: '2026',
        tagline: 'Database-queued 1,000+ word SEO article synthesis with 3-second Alpine.js polling and .md/.html exports.',
        problem:
            'Generating structured long-form 1,000+ word articles synchronously blocks PHP workers, causes HTTP timeouts, and leaves users staring at frozen loading spinners.',
        solution:
            'Dispatches GenerateSeoArticleJob onto Laravel database queues with an explicit pending → processing → completed/failed state machine. Alpine.js polls every 3 seconds until complete, then presents a rendered Markdown previewer, SEO checklist, and .md/.html downloads.',
        specs: [
            { k: 'Execution', v: 'Laravel Database Queue' },
            { k: 'Live UI', v: '3s Alpine.js Polling' },
            { k: 'Exports', v: '.MD + Standalone .HTML' },
            { k: 'Verification', v: '8 PHPUnit Feature Tests' },
        ],
        stack: ['Laravel 12', 'Queues', 'MySQL 8', 'Gemini API', 'CommonMark', 'Alpine.js'],
        highlights: [
            'Resilient ShouldQueue worker (tries=2, timeout=150s) with readable error capture and one-click retry.',
            'Generates SEO title, clean URL slug, meta description, H2/H3 outline JSON, and 1,000+ word Markdown.',
            'Automated 7-point SEO metadata checklist card with live SERP snippet preview.',
            'Streamed Markdown download (with YAML front matter) and styled standalone HTML5 export.',
        ],
        architecture: [
            { label: 'Keyword & Tone Form', detail: 'inserts pending article row', layer: 'client' },
            { label: 'GenerateSeoArticleJob', detail: 'database queue · retries=2', layer: 'service' },
            { label: 'SeoArticleService', detail: 'Gemini JSON → 1,000+ words', layer: 'ai' },
            { label: 'DB::transaction()', detail: 'completed | failed + error_message', layer: 'data' },
            { label: 'Status Poller (3s)', detail: 'GET /articles/{id}/status', layer: 'service' },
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
        tagline: 'Document chunking pipeline, strictly grounded Q&A with source citations, and embeddable <script> widget.',
        problem:
            'Off-the-shelf LLM chatbots hallucinate pricing, refund terms, and policies when answering customer support questions without strict documentation grounding.',
        solution:
            'Ingests uploaded .txt/.md docs or pasted FAQs into ~650-character searchable chunks in MySQL, retrieves top relevant chunks per query, instructs Gemini to answer strictly from context (refusing out-of-scope queries with zero API calls), and ships a public chat page + copyable <script> iframe widget.',
        specs: [
            { k: 'Ingestion', v: '.TXT / .MD Auto-Chunker' },
            { k: 'Grounding', v: 'Strict Context + Refusal' },
            { k: 'Widget', v: '<script> + Iframe Embed' },
            { k: 'Verification', v: '8 PHPUnit Feature Tests' },
        ],
        stack: ['Laravel 12', 'MySQL 8', 'Gemini API', 'Alpine.js', 'Vanilla JS Widget'],
        highlights: [
            'Custom RagChatService with paragraph-aware chunking, stopword-filtered scoring, and source title citations.',
            'Zero-hallucination guardrail: out-of-scope questions return a graceful fallback without invoking Gemini.',
            'Interactive dashboard test sandbox + public shareable /chat/{embed_token} page with localStorage sessions.',
            'Live /widget/{embed_token}.js script mounting a floating branded chat launcher on any external site.',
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
        tagline: 'Multi-role cashier point-of-sale system with atomic stock ledger updates and real-time financial reporting.',
        problem:
            'Retail stores running checkout, stock adjustments, and revenue tracking in disconnected spreadsheets suffer from stock drift and slow end-of-day reconciliation.',
        solution:
            'Unified Laravel 12 business and cashier platform where every POS transaction records itemized sales and decrements stock inside one atomic database transaction, backed by role-based dashboards and financial reporting.',
        specs: [
            { k: 'Access', v: 'Owner · Admin · Cashier' },
            { k: 'Inventory', v: 'Real-Time Stock Ledger' },
            { k: 'Checkout', v: 'Atomic Sale + Stock Sync' },
            { k: 'Platform', v: 'Laravel 12 · MySQL 8' },
        ],
        stack: ['Laravel 12', 'PHP 8.3', 'MySQL 8', 'Blade', 'Tailwind CSS', 'Alpine.js'],
        highlights: [
            'Role-based access separating fast cashier checkout terminals from owner inventory & financial analytics.',
            'Atomic checkout transactions ensuring order headers, line items, and product stock never diverge.',
            'Full stock-in / stock-out movement audit trail with low-stock visibility.',
            'Daily and period-based revenue reporting views built for non-technical store operators.',
        ],
        architecture: [
            { label: 'Cashier POS Terminal', detail: 'barcode/cart · payment · receipt', layer: 'client' },
            { label: 'Role Access Layer', detail: 'owner · admin · cashier guards', layer: 'service' },
            { label: 'Checkout Transaction', detail: 'order + items + stock decrement', layer: 'data' },
            { label: 'Stock Movement Ledger', detail: 'immutable inventory audit rows', layer: 'data' },
            { label: 'Financial Dashboard', detail: 'daily sales & margin summaries', layer: 'client' },
        ],
        demoUrl: '',
    },
];

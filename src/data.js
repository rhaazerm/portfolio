/**
 * ---------------------------------------------------------------------------
 *  RHAAZERM — VIBE CODER PORTFOLIO DATA
 *  Edit this single file to customize personal links, email, photos, or demos.
 * ---------------------------------------------------------------------------
 */

export const profile = {
    brand: 'RHAAZERM',
    domainPrefix: 'rhaazerm.dev/',
    fullName: 'Muhammad Rakha Azhar Ramadhani',
    name: 'Rhaazerm',
    initials: 'RZ',
    role: 'Full-Stack Laravel & AI Application Developer',
    educationBadge: '11th-Grade Software Engineering (RPL) Student · SMK Telkom Banjarbaru',
    email: 'rakha.azhar.ramadhani@gmail.com',
    whatsappDisplay: '+62 821-5854-6587',
    whatsappUrl: 'https://wa.me/6282158546587',
    githubUsername: 'rhaazerm',
    linkedinUrl: 'https://linkedin.com/in/rhaazerm',
    linkedinDisplay: 'linkedin.com/in/rhaazerm',
    instagramHandle: '@sirakhaa_',
    instagramUrl: 'https://instagram.com/sirakhaa_',
    locationShort: 'Banjarbaru, South Kalimantan, Indonesia (WITA / UTC+8)',
    locationCaption: 'Banjarbaru, Indonesia — working worldwide',
    manifestoAuthor: 'Rakha Azhar, Vibe Coder',
    availability: 'Available for Freelance & MVP Builds',
    portraitImage: './images/profile.png',
    heroIntro:
        "I'm Muhammad Rakha Azhar Ramadhani (Rakha) — a Software Engineering student at SMK Telkom Banjarbaru building fast, reliable Laravel & AI web applications for founders and businesses.",
    studioStatement:
        "I'm Muhammad Rakha — a Laravel & AI developer helping founders and businesses turn rough ideas into fast, thoughtful software.",
    summary:
        'Full-Stack Laravel & AI Application Developer and 11th-Grade Software Engineering (RPL) student at SMK Telkom Banjarbaru. Available for freelance projects and rapid MVP builds—specializing in multimodal Gemini Vision OCR, retrieval-grounded RAG chatbots, asynchronous Laravel queue pipelines, Sanctum REST APIs, and production MySQL schema design.',
    bioLeft: {
        eyebrow: 'Who I am',
        title: 'PROMPT FIRST',
        body: 'Rakha is a full-stack Laravel & AI developer who starts every build with clear system specs, relational MySQL schemas, and structured AI prompts — mapping out edge cases before a single view exists.',
    },
    bioRight: {
        eyebrow: 'How I work',
        title: 'SHIP DAILY',
        body: 'AI agents accelerate the boilerplate; I review, debug, and refine every line. Clients get clean, responsive interfaces, tested API integrations, and deployable builds shipped continuously.',
    },
    cv: {
        education: {
            school: 'SMK Telkom Banjarbaru',
            major: 'Software Engineering (Rekayasa Perangkat Lunak / RPL)',
            period: 'July 2025 – Expected Graduation May/June 2028',
            location: 'Banjarbaru, South Kalimantan, Indonesia',
        },
        extracurriculars: [
            {
                title: 'Paskibraka (School Flag-Hoisting Squad)',
                detail: 'Built strong discipline, execution precision, and high-trust team coordination.',
            },
            {
                title: 'Basketball Club — SMK Telkom Banjarbaru',
                detail: 'Active squad member focusing on communication, consistency, and competitive teamwork.',
            },
        ],
        skills: [
            'Laravel 11 & 12',
            'PHP 8.2/8.3',
            'MySQL',
            'Tailwind CSS',
            'Vanilla CSS & JS',
            'Alpine.js',
            'Google Gemini API (Vision, RAG, Queues)',
            'REST API (Sanctum)',
            'Git & GitHub',
            'Dart & Flutter (Learning)',
        ],
    },
};

export const githubUrl = `https://github.com/${profile.githubUsername}`;
export const repoUrl = (repo) => (repo && repo.startsWith('http') ? repo : `${githubUrl}/${repo}`);

export const navLinks = [
    { id: 'hero', label: 'About' },
    { id: 'work', label: 'Work' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
];

// 6-frame rapid-flip preloader sequence (Frame 6 automatically matches the Hero backdrop)
export const preloaderImages = [
    {
        src: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1400&q=80',
        alt: 'Full-stack code editor workspace',
    },
    {
        src: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1400&q=80',
        alt: 'Minimal developer laptop workstation',
    },
    {
        src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1400&q=80',
        alt: 'Systems engineering and hardware architecture',
    },
    {
        src: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1400&q=80',
        alt: 'Structured AI data streams and terminal UI',
    },
    {
        src: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1400&q=80',
        alt: 'Web application deployment workspace',
    },
    {
        src: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=1800&q=80',
        alt: 'Dark developer workspace matching hero backdrop',
    },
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
    { value: '5+', label: 'Shipped Web Apps', note: '4 AI Micro-SaaS + 1 Retail E-Commerce & POS' },
    { value: '100%', label: 'Hands-On Debugging', note: 'Audited PHP, JS & MySQL schemas' },
    { value: 'Laravel 12', label: '+ Gemini AI', note: 'Vision OCR, RAG & Queue Workers' },
    { value: 'Flutter', label: 'Mobile Ready', note: 'Sanctum REST APIs built for mobile' },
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
        title: 'Full-Stack Laravel & MySQL',
        detail: 'Clean MVC architecture, role-based authentication, Sanctum REST APIs, and normalized relational databases built for real business workflows.',
    },
    {
        num: '02',
        title: 'Practical AI Integration',
        detail: 'Connecting Google Gemini APIs for multimodal receipt vision, RAG document chatbots, and background queue workers without UI lag.',
    },
    {
        num: '03',
        title: 'Clean Frontend & UI Craft',
        detail: 'Responsive, accessible interfaces using Tailwind CSS, Alpine.js, and vanilla JS with fast load times across desktop and mobile.',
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

// Section 7: 4 Clean Modular Blocks with Minimal 2–3 Wide Geometric Bands (V-I-B-E -> C-O-D-E)
export const vibeMorphCards = [
    {
        index: '01',
        frontLetter: 'V',
        frontLabel: 'VELOCITY',
        frontDetail: 'Days, not quarters.',
        backLetter: 'C',
        backLabel: 'CRAFT',
        backDetail: 'Clean architecture.',
        frontBg: '#DBEAFE',
        frontText: '#0B0F19',
        backBg: '#0B0F19',
        backText: '#FFFFFF',
        // 340px calm geometric tile: broad top band + crisp 2px divider + wide bottom band
        frontBands:
            'linear-gradient(to bottom, rgba(37,99,235,0.12) 0px, rgba(37,99,235,0.12) 66px, rgba(37,99,235,0.42) 66px, rgba(37,99,235,0.42) 68px, transparent 68px, transparent 254px, rgba(246,247,249,0.58) 254px, rgba(246,247,249,0.58) 316px, transparent 316px, transparent 340px)',
        backBands:
            'linear-gradient(to bottom, rgba(37,99,235,0.22) 0px, rgba(37,99,235,0.22) 68px, #2563EB 68px, #2563EB 70px, transparent 70px, transparent 256px, rgba(219,234,254,0.08) 256px, rgba(219,234,254,0.08) 316px, transparent 316px, transparent 340px)',
    },
    {
        index: '02',
        frontLetter: 'I',
        frontLabel: 'INTELLIGENCE',
        frontDetail: 'Vision, RAG & JSON.',
        backLetter: 'O',
        backLabel: 'ORCHESTRATE',
        backDetail: 'Queues & AI agents.',
        frontBg: '#2563EB',
        frontText: '#FFFFFF',
        backBg: '#F6F7F9',
        backText: '#0B0F19',
        frontBands:
            'linear-gradient(to bottom, rgba(11,15,25,0.18) 0px, rgba(11,15,25,0.18) 64px, rgba(219,234,254,0.52) 64px, rgba(219,234,254,0.52) 66px, transparent 66px, transparent 250px, rgba(219,234,254,0.14) 250px, rgba(219,234,254,0.14) 312px, transparent 312px, transparent 340px)',
        backBands:
            'linear-gradient(to bottom, rgba(219,234,254,0.72) 0px, rgba(219,234,254,0.72) 66px, rgba(11,15,25,0.16) 66px, rgba(11,15,25,0.16) 68px, transparent 68px, transparent 256px, rgba(219,234,254,0.48) 256px, rgba(219,234,254,0.48) 314px, transparent 314px, transparent 340px)',
    },
    {
        index: '03',
        frontLetter: 'B',
        frontLabel: 'BACKENDS',
        frontDetail: 'Laravel 12 & MySQL.',
        backLetter: 'D',
        backLabel: 'DEPLOY',
        backDetail: 'Verified & live.',
        frontBg: '#F6F7F9',
        frontText: '#0B0F19',
        backBg: '#DBEAFE',
        backText: '#0B0F19',
        frontBands:
            'linear-gradient(to bottom, rgba(219,234,254,0.75) 0px, rgba(219,234,254,0.75) 70px, rgba(37,99,235,0.42) 70px, rgba(37,99,235,0.42) 72px, transparent 72px, transparent 258px, rgba(11,15,25,0.055) 258px, rgba(11,15,25,0.055) 318px, transparent 318px, transparent 340px)',
        backBands:
            'linear-gradient(to bottom, rgba(246,247,249,0.65) 0px, rgba(246,247,249,0.65) 66px, rgba(37,99,235,0.4) 66px, rgba(37,99,235,0.4) 68px, transparent 68px, transparent 252px, rgba(37,99,235,0.12) 252px, rgba(37,99,235,0.12) 314px, transparent 314px, transparent 340px)',
    },
    {
        index: '04',
        frontLetter: 'E',
        frontLabel: 'EXECUTION',
        frontDetail: 'Tested & shipped.',
        backLetter: 'E',
        backLabel: 'ENGINEER',
        backDetail: 'Zero-bloat systems.',
        frontBg: '#0B0F19',
        frontText: '#FFFFFF',
        backBg: '#2563EB',
        backText: '#FFFFFF',
        frontBands:
            'linear-gradient(to bottom, rgba(37,99,235,0.22) 0px, rgba(37,99,235,0.22) 68px, rgba(219,234,254,0.38) 68px, rgba(219,234,254,0.38) 70px, transparent 70px, transparent 256px, rgba(219,234,254,0.08) 256px, rgba(219,234,254,0.08) 316px, transparent 316px, transparent 340px)',
        backBands:
            'linear-gradient(to bottom, rgba(219,234,254,0.16) 0px, rgba(219,234,254,0.16) 66px, rgba(219,234,254,0.5) 66px, rgba(219,234,254,0.5) 68px, transparent 68px, transparent 250px, rgba(11,15,25,0.2) 250px, rgba(11,15,25,0.2) 312px, transparent 312px, transparent 340px)',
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
        slug: 'ica-frozen-food',
        repo: 'ica-frozen-food', // Update if hosted under a team repo slug (or paste full https://github.com/... URL)
        index: '05',
        displayTitle: 'ICA FROZEN FOOD',
        title: 'Ica Frozen Food — E-Commerce & Smart POS',
        subtitle: 'Retail E-Commerce Storefront & Smart POS System',
        role: 'Frontend UI/UX Architecture & Database Schema Optimization (Collaborative Team Build)',
        category: 'Retail E-Commerce Storefront & Smart POS System',
        year: '2025',
        stageBg: '#0B0F19',
        tagline: 'Collaborative retail storefront & merchant POS featuring live catalog filtering, smart bundles, QRIS/BCA checkout, thermal WhatsApp receipts, and real-time KPI stock alerts.',
        problem:
            'Local frozen food retailers often handle WhatsApp orders, shipping calculations, stock levels, and payment confirmations manually—leading to missed orders, pricing errors, and slow daily reporting.',
        solution:
            'Built a unified Laravel 11 customer storefront and merchant POS system. I led the Frontend UI/UX Architecture (pure Vanilla CSS & JS storefront, cart drawer, thermal digital receipt) and Database Schema Optimization (RoleMiddleware & version-controlled MySQL migrations).',
        specs: [
            { k: 'My Role', v: 'Frontend UI/UX & DB Schema' },
            { k: 'Storefront', v: 'Cart · QRIS/BCA · Thermal Receipt' },
            { k: 'Merchant POS', v: 'KPI · Stock (+/-) · Excel Export' },
            { k: 'Stack', v: 'Laravel 11 · Vanilla CSS/JS' },
        ],
        stack: ['Laravel 11', 'PHP 8.2', 'MySQL', 'Pure Vanilla CSS', 'Vanilla JS', 'Laravel Breeze'],
        highlights: [
            'Customer Storefront: Live search & category filtering, smart bundling packages, dynamic cart drawer with delivery/pickup shipping calculation, instant QRIS & BCA payment verification, and thermal digital receipt generator with WhatsApp order copy.',
            'Merchant POS & Admin Dashboard: Real-time KPI analytics, best-selling product rankings, one-click stock alerts (+/-), order & payment status tracking, and Excel/report exports.',
            'Database Engineering: Role-based access control (RoleMiddleware) and clean version-controlled MySQL schema migrations (shipping_fee & column length optimizations).',
            'Role: Frontend UI/UX Architecture & Database Schema Optimization (Collaborative Team Build).',
        ],
        architecture: [
            { label: 'Customer Storefront', detail: 'search · bundles · cart · QRIS/BCA', layer: 'client' },
            { label: 'RoleMiddleware & Breeze', detail: 'role-based storefront & admin auth', layer: 'service' },
            { label: 'Merchant POS & KPI', detail: 'stock alerts (+/-) · rankings · Excel', layer: 'client' },
            { label: 'MySQL Migrations', detail: 'shipping_fee & column tuning', layer: 'data' },
            { label: 'Digital Thermal Receipt', detail: 'print view + WhatsApp order copy', layer: 'client' },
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
        quote: 'During our Ica Frozen Food team build, Rakha owned the pure Vanilla CSS/JS storefront, cart drawer, and thermal WhatsApp receipt flow—and stepped in to clean up our MySQL shipping_fee and column-length migrations right before demo day.',
        author: 'Ica Frozen Food Project Teammate',
        role: 'Backend & POS Collaborator · SMK Telkom Banjarbaru',
        tag: 'TEAM COLLABORATION',
    },
    {
        index: '2 of 3',
        quote: 'What stands out in Rakha’s AI Micro-SaaS repos isn’t just speed—he isolates Gemini calls inside dedicated Laravel Services, wraps multi-table writes in DB::transaction(), and writes real PHPUnit tests instead of shipping fragile prototypes.',
        author: 'Peer Code Reviewer',
        role: 'Full-Stack Laravel Developer Community',
        tag: 'ARCHITECTURE & CODE AUDIT',
    },
    {
        index: '3 of 3',
        quote: 'Consistently turns rough product ideas into clean, demo-ready Laravel web apps ahead of schedule. Strong debugging discipline across PHP, JavaScript, and MySQL—ready to deliver real freelance MVPs.',
        author: 'RPL Project Mentor',
        role: 'Software Engineering (RPL) · SMK Telkom Banjarbaru',
        tag: 'MENTOR FEEDBACK',
    },
];

export const budgetOptions = ['$500–$1k', '$1k–$3k', '$3k–$5k', 'Custom'];
export const timelineOptions = ['ASAP', '1–2 weeks', '1 month'];

export const web3FormsConfig = {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: '1a485151-9c49-4c2d-8e32-47d0995dc506',
    subject: 'New Project Brief from Rhaazerm Portfolio',
    fromName: 'Rhaazerm Portfolio Contact',
};

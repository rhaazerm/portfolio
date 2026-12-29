/**
 * ---------------------------------------------------------------------------
 *  PORTFOLIO CONTENT — edit this file to personalise the site.
 *  Everything rendered on the page (name, links, projects, CV) comes from here.
 * ---------------------------------------------------------------------------
 */

// TODO: replace with your real details before deploying.
export const profile = {
    name: 'Your Name',
    initials: 'YN',
    role: 'Full-Stack Laravel & AI Application Developer',
    location: 'Remote · UTC+8',
    timezoneNote: 'Overlaps EU mornings and US evenings',
    email: 'hello@yourdomain.com',
    githubUsername: 'your-github-username',
    linkedinUrl: '', // optional, e.g. https://www.linkedin.com/in/your-handle
    availability: 'Available for remote roles & freelance MVP builds',
    summary:
        'I build production SaaS workflows end to end — queue-backed Laravel backends, multimodal and retrieval-grounded AI features, and REST APIs that mobile clients can depend on. I care about transactional correctness, predictable failure handling, and interfaces that stay out of the user’s way.',
};

export const githubUrl = `https://github.com/${profile.githubUsername}`;
export const repoUrl = (repo) => `${githubUrl}/${repo}`;

export const stack = [
    { name: 'Laravel 12', note: 'Core framework' },
    { name: 'PHP 8.3', note: 'Language' },
    { name: 'MySQL 8', note: 'Relational data' },
    { name: 'Tailwind CSS', note: 'UI system' },
    { name: 'Alpine.js / React', note: 'Interactivity' },
    { name: 'Gemini AI API', note: 'Vision · RAG · JSON' },
    { name: 'Flutter', note: 'Mobile clients' },
];

export const filters = [
    { id: 'all', label: 'All' },
    { id: 'ai', label: 'AI & Micro-SaaS' },
    { id: 'business', label: 'Business Systems' },
];

export const projects = [
    {
        slug: 'ai-receipt-tracker',
        repo: 'ai-receipt-tracker',
        index: '01',
        category: 'ai',
        categoryLabel: 'AI & Micro-SaaS',
        year: '2026',
        title: 'AI Receipt & Expense Tracker',
        tagline: 'Multimodal receipt parsing with human-in-the-loop verification and a mobile-ready REST API.',
        problem:
            'Manual expense entry is slow and error-prone. Fully automatic OCR is not trustworthy enough for accounting, and mobile clients need the same capability through an API.',
        solution:
            'Receipts are base64-encoded and sent to a vision model with a strict JSON schema. Output is normalised server-side, then reviewed on a split-screen editor before an atomic write of the expense and its line items.',
        specs: [
            { k: 'AI', v: 'Gemini vision → strict JSON' },
            { k: 'API', v: 'Sanctum REST v1' },
            { k: 'Writes', v: 'DB::transaction()' },
            { k: 'Tests', v: '8 feature tests' },
        ],
        stack: ['Laravel 12', 'MySQL', 'Gemini Vision', 'Sanctum', 'Alpine.js', 'Chart.js'],
        highlights: [
            'Defensive JSON decoding and numeric normalisation (subtotal/tax/total reconciliation) before anything reaches the database.',
            'Split-screen review with zoomable source image and live line-item recalculation in Alpine.js.',
            'Token-authenticated endpoints for scanning and listing expenses, designed for a Flutter client.',
            'Streamed, filter-aware CSV export using native PHP output buffers.',
        ],
        architecture: [
            { label: 'Upload', detail: 'JPG / PNG / WEBP · web or mobile', layer: 'client' },
            { label: 'ReceiptScannerService', detail: 'base64 encode · prompt with JSON schema', layer: 'service' },
            { label: 'Gemini Vision API', detail: 'merchant · date · tax · line items', layer: 'ai' },
            { label: 'Normalise & Review', detail: 'split-screen human verification', layer: 'client' },
            { label: 'DB::transaction()', detail: 'expenses + expense_items', layer: 'data' },
            { label: 'Analytics & API', detail: 'KPIs · doughnut chart · CSV · /api/v1', layer: 'service' },
        ],
        demoUrl: '', // TODO: add deployed demo URL
    },
    {
        slug: 'ai-resume-tailor',
        repo: 'ai-resume-tailor',
        index: '02',
        category: 'ai',
        categoryLabel: 'AI & Micro-SaaS',
        year: '2026',
        title: 'AI Resume & Cover Letter Tailor',
        tagline: 'ATS keyword gap analysis, match scoring, and print-ready application documents.',
        problem:
            'Candidates applying internationally send one generic resume everywhere and get filtered out by applicant tracking systems before a human reads it.',
        solution:
            'Resume text (pasted, .txt, or extracted from PDF) is compared against a job description. The model returns a bounded match score, missing keywords, a rewritten resume, and a cover letter — all as structured JSON rendered to safe Markdown.',
        specs: [
            { k: 'Input', v: 'Paste · .txt · .pdf' },
            { k: 'Output', v: 'Score 0–100 + keywords' },
            { k: 'Export', v: '@media print PDF' },
            { k: 'Tests', v: '7 feature tests' },
        ],
        stack: ['Laravel 12', 'MySQL', 'Gemini API', 'smalot/pdfparser', 'CommonMark', 'Alpine.js'],
        highlights: [
            'Two-step wizard with client-side validation and a one-click sample loader for demos.',
            'SVG score gauge and keyword gap badges with copy-to-clipboard for every artefact.',
            'Print stylesheet produces resume, cover letter, or a full application packet with page breaks.',
            'Markdown rendered with raw HTML stripped and unsafe links disabled.',
        ],
        architecture: [
            { label: 'Two-step Wizard', detail: 'resume input → target role & JD', layer: 'client' },
            { label: 'ResumeTextExtractor', detail: 'PDF / TXT → normalised text', layer: 'service' },
            { label: 'ResumeTailorService', detail: 'prompt · JSON response schema', layer: 'service' },
            { label: 'Gemini API', detail: 'score · gaps · resume · letter', layer: 'ai' },
            { label: 'resume_optimizations', detail: 'history persisted per user', layer: 'data' },
            { label: 'Results & Print', detail: 'gauge · badges · PDF export', layer: 'client' },
        ],
        demoUrl: '',
    },
    {
        slug: 'ai-seo-blog-generator',
        repo: 'ai-seo-blog-generator',
        index: '03',
        category: 'ai',
        categoryLabel: 'AI & Micro-SaaS',
        year: '2026',
        title: 'AI Automated SEO Blog Generator',
        tagline: 'Queue-backed long-form article generation with live status polling and SEO checks.',
        problem:
            'Generating a 1,000+ word article takes far longer than a web request should. Blocking the request ties up workers and gives users no feedback when the upstream API is slow or fails.',
        solution:
            'Submissions create a pending record and dispatch a database-queued job. The job walks an explicit state machine; the browser polls a lightweight status endpoint every three seconds until the article is completed or failed.',
        specs: [
            { k: 'Queue', v: 'database driver' },
            { k: 'States', v: 'pending → processing → done' },
            { k: 'Polling', v: 'Alpine.js · 3s' },
            { k: 'Tests', v: '8 feature tests' },
        ],
        stack: ['Laravel 12', 'Queues', 'MySQL', 'Gemini API', 'CommonMark', 'Alpine.js'],
        highlights: [
            'Job with bounded retries and timeout; failures stored as readable messages with a one-click retry.',
            'Structured output: title, slug, meta description, H2/H3 outline, and Markdown body.',
            'Automated SEO checklist (title length, keyword placement, depth, heading hierarchy, slug).',
            'Downloads as Markdown with YAML front matter or as a self-contained HTML document.',
        ],
        architecture: [
            { label: 'Keyword & Tone Form', detail: 'creates article · status=pending', layer: 'client' },
            { label: 'GenerateSeoArticleJob', detail: 'database queue · tries=2', layer: 'service' },
            { label: 'SeoArticleService', detail: 'Gemini · strict JSON article', layer: 'ai' },
            { label: 'DB::transaction()', detail: 'status=completed | failed', layer: 'data' },
            { label: 'Status Endpoint', detail: 'polled every 3 seconds', layer: 'service' },
            { label: 'Preview & Export', detail: 'checklist · .md · .html', layer: 'client' },
        ],
        demoUrl: '',
    },
    {
        slug: 'ai-rag-support-chatbot',
        repo: 'ai-rag-support-chatbot',
        index: '04',
        category: 'ai',
        categoryLabel: 'AI & Micro-SaaS',
        year: '2026',
        title: 'AI Customer Support RAG Chatbot',
        tagline: 'Document chunking, context-grounded answers, and an embeddable support widget.',
        problem:
            'General-purpose chatbots answer confidently about pricing and policies they have never seen. Support teams need answers that come only from their own documentation.',
        solution:
            'Docs are split into paragraph-aware chunks. Each question retrieves the highest-scoring chunks; the model is instructed to answer only from that context, and questions with no relevant context never reach the model at all.',
        specs: [
            { k: 'Ingest', v: '.txt · .md · pasted FAQ' },
            { k: 'Retrieval', v: 'Keyword + phrase scoring' },
            { k: 'Embed', v: '<script> + iframe widget' },
            { k: 'Tests', v: '8 feature tests' },
        ],
        stack: ['Laravel 12', 'MySQL', 'Gemini API', 'Alpine.js', 'Vanilla JS widget'],
        highlights: [
            'Out-of-scope questions return a graceful fallback without an API call — verified in tests.',
            'Source citations returned with every grounded answer and stored per session.',
            'Public chat page with localStorage session continuity and a rate-limited message endpoint.',
            'Single-line <script> embed that mounts a launcher button and iframe on any website.',
        ],
        architecture: [
            { label: 'Knowledge Uploader', detail: '.txt / .md / pasted docs', layer: 'client' },
            { label: 'Chunking Pipeline', detail: '~650 chars · paragraph-aware', layer: 'service' },
            { label: 'knowledge_chunks', detail: 'indexed per chatbot', layer: 'data' },
            { label: 'Retriever', detail: 'top-k by keyword coverage', layer: 'service' },
            { label: 'Grounded Gemini Call', detail: 'answer only from context', layer: 'ai' },
            { label: 'Widget & Public Chat', detail: '/chat/{token} · /widget/{token}.js', layer: 'client' },
        ],
        demoUrl: '',
    },
    {
        slug: 'pos-inventory-store',
        repo: 'pos-inventory-store',
        index: '05',
        category: 'business',
        categoryLabel: 'Business Systems',
        year: '2025',
        title: 'POS & Retail Inventory Web Store',
        tagline: 'Multi-role cashier point of sale with a real-time stock ledger and financial reporting.',
        problem:
            'Small retailers run sales, stock, and bookkeeping in separate tools, so inventory drifts from reality and end-of-day reconciliation is manual.',
        solution:
            'A single Laravel application where every sale is recorded through the cashier interface and decrements stock in the same transaction, giving owners accurate inventory and sales reports by role.',
        specs: [
            { k: 'Roles', v: 'Owner · Admin · Cashier' },
            { k: 'Ledger', v: 'Stock in / out history' },
            { k: 'Reports', v: 'Sales & revenue' },
            { k: 'Stack', v: 'Laravel 12 · MySQL' },
        ],
        stack: ['Laravel 12', 'MySQL', 'Blade', 'Tailwind CSS', 'Alpine.js'],
        highlights: [
            'Role-based access separating cashier operations from back-office management.',
            'Sale checkout and stock decrement committed atomically to keep inventory consistent.',
            'Stock movement ledger for auditing restocks, sales, and adjustments.',
            'Financial reporting views for daily and periodic revenue.',
        ],
        architecture: [
            { label: 'Cashier POS', detail: 'cart · payment · receipt', layer: 'client' },
            { label: 'Role Middleware', detail: 'owner · admin · cashier', layer: 'service' },
            { label: 'Checkout Transaction', detail: 'sale + items + stock decrement', layer: 'data' },
            { label: 'Stock Ledger', detail: 'movements per product', layer: 'data' },
            { label: 'Reporting', detail: 'sales & revenue summaries', layer: 'client' },
        ],
        demoUrl: '',
    },
];

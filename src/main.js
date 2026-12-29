import './style.css';
import Alpine from 'alpinejs';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    profile,
    githubUrl,
    repoUrl,
    navLinks,
    manifestoWords,
    studioStatementWords,
    metrics,
    splitBillboardImages,
    capabilityPillars,
    capabilities,
    vibeMorphCards,
    marqueeItems,
    projects,
    playgroundItems,
    clientNotes,
    budgetOptions,
    timelineOptions,
} from './data.js';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

function initScrollChoreography(alpineComponent) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        lenisInstance = new Lenis({
            lerp: 0.085,
            smoothWheel: true,
        });

        lenisInstance.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenisInstance.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    }

    // Smooth Lenis anchor scrolling
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            event.preventDefault();
            if (lenisInstance) {
                lenisInstance.scrollTo(targetEl, { offset: 0, duration: 1.05 });
            } else {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Active section tracker for centered pill-island navbar
    const trackedSections = ['about-stage', 'workflow', 'projects', 'contact'];
    trackedSections.forEach((secId) => {
        const el = document.getElementById(secId);
        if (!el) return;
        ScrollTrigger.create({
            trigger: el,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => {
                alpineComponent.activeNav = secId;
            },
            onEnterBack: () => {
                alpineComponent.activeNav = secId;
            },
        });
    });

    if (prefersReducedMotion) {
        document.querySelectorAll('.manifesto-word').forEach((el) => {
            el.style.color = '#FFFFFF';
            el.style.filter = 'none';
        });
        document.querySelectorAll('.studio-word').forEach((el) => {
            el.style.color = el.dataset.accent === 'true' ? '#2563EB' : '#0B0F19';
        });
        document.querySelectorAll('.hero-badge, .bio-flank-left, .bio-flank-right').forEach((el) => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        return;
    }

    const mm = gsap.matchMedia();

    mm.add(
        {
            isDesktop: '(min-width: 768px)',
            isMobile: '(max-width: 767px)',
        },
        (context) => {
            const { isDesktop } = context.conditions;

            // ---------------------------------------------------------------
            // SECTION 2: HERO & SCROLL-SCRUBBED 10-PETAL FLOWER ZOOM WIPE
            // ---------------------------------------------------------------
            const heroTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#hero',
                    start: 'top top',
                    end: isDesktop ? '+=200%' : '+=135%',
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });

            heroTl
                .to('.hero-brand-top', { y: -140, opacity: 0, duration: 0.25, ease: 'power2.in' }, 0)
                .to('.hero-bottom-meta', { y: 40, opacity: 0, duration: 0.22, ease: 'power2.in' }, 0.04)
                .to(
                    '.hero-flower-wrap',
                    {
                        y: isDesktop ? '-24vh' : '-20vh',
                        scale: isDesktop ? 1.2 : 1.08,
                        rotation: 32,
                        duration: 0.26,
                        ease: 'power2.out',
                    },
                    0
                )
                .fromTo(
                    '.hero-badge-prompt',
                    { scale: 0.45, opacity: 0, rotation: -22, y: 24 },
                    { scale: 1, opacity: 1, rotation: -10, y: 0, duration: 0.16, ease: 'back.out(1.7)' },
                    0.14
                )
                .fromTo(
                    '.hero-badge-build',
                    { scale: 0.45, opacity: 0, rotation: 20, y: 24 },
                    { scale: 1, opacity: 1, rotation: 8, y: 0, duration: 0.16, ease: 'back.out(1.7)' },
                    0.18
                )
                .fromTo(
                    '.hero-badge-ship',
                    { scale: 0.45, opacity: 0, rotation: -16, y: 24 },
                    { scale: 1, opacity: 1, rotation: -6, y: 0, duration: 0.16, ease: 'back.out(1.7)' },
                    0.22
                )
                .to('.hero-badge', { opacity: 0, scale: 0.7, duration: 0.14, ease: 'power2.in' }, 0.44)
                .to(
                    '.hero-flower-wrap',
                    {
                        rotation: 392,
                        scale: isDesktop ? 22 : 18,
                        duration: 0.56,
                        ease: 'power2.in',
                    },
                    0.42
                )
                .to('.hero-cobalt-wipe', { opacity: 1, duration: 0.24, ease: 'power1.inOut' }, 0.76);

            // ---------------------------------------------------------------
            // SECTION 3: 3-STAGE CONTRAST MANIFESTO SCRUB-REVEAL (PINNED 100VH)
            // 18% faint translucent + blur(1px) -> 55% active -> 100% crisp white
            // ---------------------------------------------------------------
            const manifestoWordsEls = gsap.utils.toArray('.manifesto-word');
            if (manifestoWordsEls.length) {
                ScrollTrigger.create({
                    trigger: '#manifesto',
                    start: 'top top',
                    end: isDesktop ? '+=130%' : '+=95%',
                    pin: true,
                    scrub: 0.5,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        const total = manifestoWordsEls.length;
                        // Cursor travels from -0.5 to total + 0.5 across scroll progress
                        const cursor = self.progress * (total + 1.5) - 0.5;

                        manifestoWordsEls.forEach((wordEl, idx) => {
                            if (idx <= cursor - 1.1) {
                                // Already scrolled: 100% pure crisp white, 0px blur
                                wordEl.style.color = '#FFFFFF';
                                wordEl.style.filter = 'blur(0px)';
                            } else if (idx <= cursor + 0.9) {
                                // Currently active / transitional wave: 55% white, subtle clearing blur
                                wordEl.style.color = 'rgba(255, 255, 255, 0.55)';
                                wordEl.style.filter = 'blur(0.35px)';
                            } else {
                                // Upcoming un-scrolled: 18% faint translucent white + blur(1px)
                                wordEl.style.color = 'rgba(255, 255, 255, 0.18)';
                                wordEl.style.filter = 'blur(1px)';
                            }
                        });
                    },
                });
            }

            // ---------------------------------------------------------------
            // SECTION 4: SCROLL-SHRINKING PORTRAIT TO 45° DIAMOND + SPLIT BIO
            // ---------------------------------------------------------------
            const diamondTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#about-stage',
                    start: 'top top',
                    end: isDesktop ? '+=155%' : '+=110%',
                    pin: true,
                    scrub: 0.9,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                },
            });

            diamondTl
                .fromTo(
                    '.diamond-portrait-frame',
                    {
                        scale: isDesktop ? 2.1 : 1.5,
                        rotation: 0,
                        borderRadius: '0px',
                    },
                    {
                        scale: 1,
                        rotation: 45,
                        borderRadius: '20px',
                        duration: 0.55,
                        ease: 'power2.inOut',
                    },
                    0
                )
                .fromTo(
                    '.diamond-portrait-inner',
                    { rotation: 0, scale: 1.04 },
                    { rotation: -45, scale: 1.28, duration: 0.55, ease: 'power2.inOut' },
                    0
                )
                .fromTo(
                    '.bio-flank-left',
                    { x: isDesktop ? -44 : 0, y: isDesktop ? 0 : 24, opacity: 0 },
                    { x: 0, y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' },
                    0.42
                )
                .fromTo(
                    '.bio-flank-right',
                    { x: isDesktop ? 44 : 0, y: isDesktop ? 0 : 24, opacity: 0 },
                    { x: 0, y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' },
                    0.46
                )
                .fromTo(
                    '.diamond-caption',
                    { opacity: 0, y: 12 },
                    { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
                    0.56
                );

            // ---------------------------------------------------------------
            // SECTION 5: STEPPED FULL-BLEED DUAL-COLUMN IMAGE SWITCHER (PINNED)
            // Left stack slides DOWNWARD (-66.666% -> -33.333% -> 0%)
            // Right stack slides UPWARD  (0% -> -33.333% -> -66.666%)
            // ---------------------------------------------------------------
            const splitTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#split-billboard',
                    start: 'top top',
                    end: isDesktop ? '+=230%' : '+=160%',
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        const step = self.progress < 0.34 ? 1 : self.progress < 0.68 ? 2 : 3;
                        alpineComponent.billboardStep = step;
                    },
                },
            });

            // Initialize starting positions
            gsap.set('.split-track-left', { yPercent: -66.6667 });
            gsap.set('.split-track-right', { yPercent: 0 });

            // Step 1 -> Step 2 (with deliberate visual dwell)
            splitTl
                .to('.split-track-left', { yPercent: -33.3333, duration: 0.34, ease: 'power2.inOut' }, 0.14)
                .to('.split-track-right', { yPercent: -33.3333, duration: 0.34, ease: 'power2.inOut' }, 0.14)
                // Step 2 -> Step 3
                .to('.split-track-left', { yPercent: 0, duration: 0.34, ease: 'power2.inOut' }, 0.56)
                .to('.split-track-right', { yPercent: -66.6667, duration: 0.34, ease: 'power2.inOut' }, 0.56);

            // ---------------------------------------------------------------
            // SECTION 7: PINNED EDITORIAL STATEMENT + VIBE -> CODE MORPH
            // 0% -> 50%: Studio statement illuminates muted gray -> Obsidian/Cobalt
            // 40% -> 100%: Stripes slide downward + 4 blocks flip VIBE -> CODE
            // ---------------------------------------------------------------
            const studioWordsEls = gsap.utils.toArray('.studio-word');
            const morphInners = gsap.utils.toArray('.vibe-morph-inner');
            const stripeLayers = gsap.utils.toArray('.vibe-stripe-layer');

            const vibeMorphTl = gsap.timeline({
                scrollTrigger: {
                    trigger: '#vibe-grid',
                    start: 'top top',
                    end: '+=220%',
                    pin: true,
                    scrub: 1,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    onUpdate: (self) => {
                        // Part 1 (0% -> 50%): Progressive studio statement illumination completes first
                        const textProgress = Math.min(1, Math.max(0, self.progress / 0.5));
                        const totalWords = studioWordsEls.length;
                        const activeCount = textProgress * (totalWords + 0.5);

                        studioWordsEls.forEach((wordEl, idx) => {
                            const isAccent = wordEl.dataset.accent === 'true';
                            if (idx < activeCount - 0.6) {
                                wordEl.style.color = isAccent ? '#2563EB' : '#0B0F19';
                            } else if (idx < activeCount + 0.5) {
                                wordEl.style.color = isAccent ? 'rgba(37, 99, 235, 0.55)' : '#475569';
                            } else {
                                wordEl.style.color = '#94A3B8';
                            }
                        });

                        alpineComponent.vibePhase = self.progress >= 0.66 ? 'CODE' : 'VIBE';
                    },
                },
            });

            // Part 2 (40% -> 100%): Horizontal stripes slide downward + staggered 3D flip V-I-B-E -> C-O-D-E
            vibeMorphTl.fromTo(
                stripeLayers,
                { backgroundPositionY: '0px' },
                { backgroundPositionY: '120px', duration: 0.6, ease: 'none' },
                0.4
            );

            vibeMorphTl.fromTo(
                morphInners,
                { rotateX: 0 },
                {
                    rotateX: 180,
                    duration: 0.38,
                    stagger: 0.065,
                    ease: 'power2.inOut',
                },
                0.44
            );
        }
    );

    // Subtle rotation on Contact flower
    const contactFlower = document.querySelector('.contact-flower-spin');
    if (contactFlower) {
        gsap.to(contactFlower, {
            rotation: 180,
            ease: 'none',
            scrollTrigger: {
                trigger: '#contact',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
            },
        });
    }

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 200);
    });
}

Alpine.data('vibePortfolio', () => ({
    profile,
    githubUrl,
    navLinks,
    manifestoWords,
    studioStatementWords,
    metrics,
    splitBillboardImages,
    capabilityPillars,
    capabilities,
    vibeMorphCards,
    marqueeItems,
    projects,
    playgroundItems,
    clientNotes,
    budgetOptions,
    timelineOptions,
    year: new Date().getFullYear(),

    // Active section & scrubbed step readouts
    activeNav: 'about-stage',
    billboardStep: 1,
    vibePhase: 'VIBE',

    // Section 6: Capabilities accordion
    activeCapabilityIdx: 0,

    // Section 8: Interactive Project Showcase Stage + 45° Diamond Wipe
    activeProjectIdx: 0,
    drawerProject: null,

    // Section 10: Client Notes Carousel
    activeNoteIdx: 0,

    // Section 11: Contact Brief Builder
    brief: {
        name: '',
        email: '',
        message: '',
        budget: '$1k–$3k',
        timeline: '1–2 weeks',
    },
    briefSubmitted: false,
    briefError: '',

    // Section 12: Live WITA Clock
    witaTime: '--:--:--',
    witaDate: '',

    // Modals, Mobile Nav & Toast
    cvOpen: false,
    mobileMenuOpen: false,
    toast: '',
    toastTimer: null,

    init() {
        this.updateWitaClock();
        setInterval(() => this.updateWitaClock(), 1000);

        window.addEventListener('afterprint', () => {
            document.documentElement.classList.remove('print-cv');
        });

        this.$nextTick(() => {
            initScrollChoreography(this);
        });
    },

    get activeCapability() {
        return this.capabilities[this.activeCapabilityIdx] || this.capabilities[0];
    },

    get activeProject() {
        return this.projects[this.activeProjectIdx] || this.projects[0];
    },

    get activeNote() {
        return this.clientNotes[this.activeNoteIdx] || this.clientNotes[0];
    },

    repo(repoName) {
        return repoUrl(repoName);
    },

    layerLabel(layer) {
        return { client: 'UI', service: 'SVC', ai: 'AI', data: 'DB' }[layer] ?? layer;
    },

    // 45° Diamond Wipe Transition when switching projects
    switchProject(index) {
        if (index === this.activeProjectIdx) return;

        const stageLayer = this.$refs.diamondStage;
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        if (!stageLayer || reduced) {
            this.activeProjectIdx = index;
            return;
        }

        gsap.killTweensOf(stageLayer);
        gsap.to(stageLayer, {
            clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)',
            duration: 0.22,
            ease: 'power2.in',
            onComplete: () => {
                this.activeProjectIdx = index;
                gsap.fromTo(
                    stageLayer,
                    { clipPath: 'polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)', scale: 1.06 },
                    {
                        clipPath: 'polygon(50% -55%, 155% 50%, 50% 155%, -55% 50%)',
                        scale: 1,
                        duration: 0.45,
                        ease: 'power3.out',
                    }
                );
            },
        });
    },

    prevNote() {
        this.activeNoteIdx = (this.activeNoteIdx - 1 + this.clientNotes.length) % this.clientNotes.length;
    },

    nextNote() {
        this.activeNoteIdx = (this.activeNoteIdx + 1) % this.clientNotes.length;
    },

    submitBrief() {
        if (!this.brief.name.trim() || !this.brief.email.trim() || !this.brief.message.trim()) {
            this.briefError = 'Please fill in your name, email, and a short project summary.';
            return;
        }
        this.briefError = '';
        this.briefSubmitted = true;
        this.notify('BRIEF PREPARED — READY TO LAUNCH');
    },

    resetBrief() {
        this.briefSubmitted = false;
        this.brief.name = '';
        this.brief.email = '';
        this.brief.message = '';
    },

    get mailtoBriefHref() {
        const subject = encodeURIComponent(`Project Brief from ${this.brief.name} (${this.brief.budget} · ${this.brief.timeline})`);
        const body = encodeURIComponent(
            `Name: ${this.brief.name}\nEmail: ${this.brief.email}\nBudget: ${this.brief.budget}\nTimeline: ${this.brief.timeline}\n\nProject Brief:\n${this.brief.message}`
        );
        return `mailto:${this.profile.email}?subject=${subject}&body=${body}`;
    },

    updateWitaClock() {
        try {
            const now = new Date();
            this.witaTime = new Intl.DateTimeFormat('en-GB', {
                timeZone: 'Asia/Makassar',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit',
                hour12: false,
            }).format(now);
            this.witaDate = new Intl.DateTimeFormat('en-US', {
                timeZone: 'Asia/Makassar',
                weekday: 'short',
                month: 'short',
                day: '2-digit',
            }).format(now);
        } catch (_) {
            const now = new Date();
            this.witaTime = now.toTimeString().slice(0, 8);
        }
    },

    scrollToTop() {
        if (lenisInstance) {
            lenisInstance.scrollTo(0, { duration: 1.2 });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    },

    setScrollLock(locked) {
        document.documentElement.classList.toggle('overflow-hidden', locked);
        if (lenisInstance) {
            locked ? lenisInstance.stop() : lenisInstance.start();
        }
    },

    openDrawer(project) {
        this.drawerProject = project;
        this.setScrollLock(true);
    },

    closeDrawer() {
        this.drawerProject = null;
        if (!this.cvOpen) this.setScrollLock(false);
    },

    openCv() {
        this.cvOpen = true;
        this.mobileMenuOpen = false;
        this.setScrollLock(true);
    },

    closeCv() {
        this.cvOpen = false;
        if (!this.drawerProject) this.setScrollLock(false);
    },

    closeAll() {
        this.drawerProject = null;
        this.cvOpen = false;
        this.mobileMenuOpen = false;
        this.setScrollLock(false);
    },

    printCv() {
        document.documentElement.classList.add('print-cv');
        window.print();
    },

    notify(message) {
        this.toast = message;
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => {
            this.toast = '';
        }, 2400);
    },

    async copyEmail() {
        const email = this.profile.email;
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(email);
            } else {
                const ta = document.createElement('textarea');
                ta.value = email;
                ta.setAttribute('readonly', '');
                ta.style.position = 'absolute';
                ta.style.left = '-9999px';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                ta.remove();
            }
            this.notify(`COPIED EMAIL: ${email}`);
        } catch (_) {
            this.notify(email);
        }
    },
}));

window.Alpine = Alpine;
Alpine.start();

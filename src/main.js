import './style.css';
import Alpine from 'alpinejs';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    profile,
    githubUrl,
    repoUrl,
    manifestoWords,
    metrics,
    capabilityPillars,
    capabilities,
    vibeLetters,
    marqueeItems,
    projects,
    playgroundItems,
    clientNotes,
    budgetOptions,
    timelineOptions,
} from './data.js';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

function initScrollChoreography() {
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

    // Smooth Lenis anchor links
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            event.preventDefault();
            if (lenisInstance) {
                lenisInstance.scrollTo(targetEl, { offset: 0, duration: 1.1 });
            } else {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    if (prefersReducedMotion) {
        document.querySelectorAll('.manifesto-word').forEach((el) => {
            el.style.opacity = '1';
        });
        document.querySelectorAll('.hero-badge, .bio-flank-left, .bio-flank-right').forEach((el) => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        return;
    }

    const mm = gsap.matchMedia();

    // -----------------------------------------------------------------------
    // SECTION 2: HERO + SCROLL-SCRUBBED 10-PETAL FLOWER ZOOM TRANSITION
    // -----------------------------------------------------------------------
    mm.add(
        {
            isDesktop: '(min-width: 768px)',
            isMobile: '(max-width: 767px)',
        },
        (context) => {
            const { isDesktop } = context.conditions;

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

            // Phase 1 (0% -> 28%): Top display title glides up, hero copy fades, flower centers, 3 badges pop in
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
                // Brief hold so user reads PROMPT / BUILD / SHIP ✓
                .to('.hero-badge', { opacity: 0, scale: 0.7, duration: 0.14, ease: 'power2.in' }, 0.44)
                // Phase 2 (42% -> 100%): Full 360deg rotation & scale: 22 viewport wipe into Cobalt Manifesto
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
                .to(
                    '.hero-cobalt-wipe',
                    {
                        opacity: 1,
                        duration: 0.24,
                        ease: 'power1.inOut',
                    },
                    0.76
                );

            // -----------------------------------------------------------------
            // SECTION 4: SCROLL-SHRINKING PORTRAIT TO 45° DIAMOND + SPLIT BIO
            // -----------------------------------------------------------------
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
                        scale: isDesktop ? 2.15 : 1.55,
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

            // -----------------------------------------------------------------
            // SECTION 5: DUAL-DIRECTION SPLIT-SCREEN BILLBOARD PARALLAX
            // -----------------------------------------------------------------
            gsap.fromTo(
                '.split-col-left',
                { yPercent: -24 },
                {
                    yPercent: 4,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#split-billboard',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                }
            );

            gsap.fromTo(
                '.split-col-right',
                { yPercent: 4 },
                {
                    yPercent: -24,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: '#split-billboard',
                        start: 'top bottom',
                        end: 'bottom top',
                        scrub: true,
                        invalidateOnRefresh: true,
                    },
                }
            );
        }
    );

    // -----------------------------------------------------------------------
    // SECTION 3: ELECTRIC COBALT MANIFESTO WORD-BY-WORD SCRUBBED REVEAL
    // -----------------------------------------------------------------------
    const manifestoEl = document.querySelector('#manifesto');
    const words = gsap.utils.toArray('.manifesto-word');
    if (manifestoEl && words.length) {
        gsap.to(words, {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: {
                trigger: manifestoEl,
                start: 'top 76%',
                end: 'bottom 58%',
                scrub: 0.6,
                invalidateOnRefresh: true,
            },
        });
    }

    // -----------------------------------------------------------------------
    // SECTION 7: SCROLL-SCRUBBED HORIZONTAL STRIPE SHIFT ON V-I-B-E BLOCKS
    // -----------------------------------------------------------------------
    document.querySelectorAll('.vibe-stripe-layer').forEach((layer) => {
        const dir = Number(layer.getAttribute('data-dir') || 1);
        gsap.fromTo(
            layer,
            { backgroundPositionY: '0px' },
            {
                backgroundPositionY: dir > 0 ? '96px' : '-96px',
                ease: 'none',
                scrollTrigger: {
                    trigger: '#vibe-grid',
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: true,
                    invalidateOnRefresh: true,
                },
            }
        );
    });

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

    // Recalculate triggers after web fonts settle and on resize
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
    manifestoWords,
    metrics,
    capabilityPillars,
    capabilities,
    vibeLetters,
    marqueeItems,
    projects,
    playgroundItems,
    clientNotes,
    budgetOptions,
    timelineOptions,
    year: new Date().getFullYear(),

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
            initScrollChoreography();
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

import './style.css';
import Alpine from 'alpinejs';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
    profile,
    githubUrl,
    repoUrl,
    metrics,
    workflowSteps,
    manifestoWords,
    vibeCards,
    marqueeItems,
    projects,
} from './data.js';

gsap.registerPlugin(ScrollTrigger);

let lenisInstance = null;

function initSmoothScrollAndMotion() {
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

    // Intercept hash anchor links for silky Lenis navigation
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (event) => {
            const targetId = anchor.getAttribute('href');
            if (!targetId || targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (!targetEl) return;

            event.preventDefault();
            if (lenisInstance) {
                lenisInstance.scrollTo(targetEl, { offset: -76, duration: 1.05 });
            } else {
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    if (prefersReducedMotion) {
        document.querySelectorAll('.manifesto-word').forEach((el) => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        return;
    }

    // Hero entrance choreography
    gsap.from('.hero-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.09,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
    });

    // Subtle parallax on giant hero display type
    const heroWordmark = document.querySelector('.hero-wordmark-parallax');
    if (heroWordmark) {
        gsap.to(heroWordmark, {
            yPercent: 18,
            ease: 'none',
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: 'bottom top',
                scrub: true,
            },
        });
    }

    // Workflow Bloom geometric reveal
    const workflowSection = document.querySelector('#workflow');
    if (workflowSection) {
        gsap.from('.workflow-bloom-node', {
            scale: 0.78,
            opacity: 0,
            y: 22,
            duration: 0.7,
            stagger: 0.14,
            ease: 'back.out(1.4)',
            scrollTrigger: {
                trigger: workflowSection,
                start: 'top 76%',
                once: true,
            },
        });

        gsap.from('.workflow-step-card', {
            y: 30,
            opacity: 0,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: workflowSection,
                start: 'top 72%',
                once: true,
            },
        });
    }

    // Full-Bleed Electric Cobalt Manifesto — Scroll-scrubbed word-by-word kinetic reveal
    const manifestoSection = document.querySelector('#manifesto');
    const words = gsap.utils.toArray('.manifesto-word');
    if (manifestoSection && words.length > 0) {
        gsap.to(words, {
            opacity: 1,
            y: 0,
            stagger: 0.06,
            ease: 'none',
            scrollTrigger: {
                trigger: manifestoSection,
                start: 'top 78%',
                end: 'bottom 58%',
                scrub: 0.6,
            },
        });
    }

    // Diamond Portrait & Bio Split reveal
    const aboutSection = document.querySelector('#about');
    if (aboutSection) {
        gsap.from('.about-reveal', {
            y: 28,
            opacity: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: aboutSection,
                start: 'top 75%',
                once: true,
            },
        });

        gsap.from('.metric-tile', {
            y: 20,
            opacity: 0,
            duration: 0.55,
            stagger: 0.08,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: '.metrics-strip',
                start: 'top 84%',
                once: true,
            },
        });
    }

    // V-I-B-E 4-column modular grid stagger
    const vibeSection = document.querySelector('#vibe');
    if (vibeSection) {
        gsap.from('.vibe-card-scene', {
            y: 34,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
                trigger: vibeSection,
                start: 'top 78%',
                once: true,
            },
        });
    }
}

Alpine.data('vibePortfolio', () => ({
    profile,
    githubUrl,
    metrics,
    workflowSteps,
    manifestoWords,
    vibeCards,
    marqueeItems,
    projects,
    year: new Date().getFullYear(),

    // Interactive states
    activeWorkflow: 0,
    activeProjectIndex: 0,
    drawerProject: null,
    cvOpen: false,
    mobileMenuOpen: false,
    flippedVibe: {},

    // 3D Hero Tilt state
    tiltX: 0,
    tiltY: 0,
    glareX: 50,
    glareY: 50,

    // Toast notification
    toast: '',
    toastTimer: null,

    init() {
        window.addEventListener('afterprint', () => {
            document.documentElement.classList.remove('print-cv');
        });

        this.$nextTick(() => {
            initSmoothScrollAndMotion();
        });
    },

    get activeProject() {
        return this.projects[this.activeProjectIndex] || this.projects[0];
    },

    repo(project) {
        return repoUrl(project.repo);
    },

    layerLabel(layer) {
        return { client: 'UI', service: 'SVC', ai: 'AI', data: 'DB' }[layer] ?? layer;
    },

    selectProject(index) {
        this.activeProjectIndex = index;
    },

    handleHeroTilt(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        this.tiltY = Number(((px - 0.5) * 22).toFixed(2));
        this.tiltX = Number(((0.5 - py) * 20).toFixed(2));
        this.glareX = Math.round(px * 100);
        this.glareY = Math.round(py * 100);
    },

    resetHeroTilt() {
        this.tiltX = 0;
        this.tiltY = 0;
        this.glareX = 50;
        this.glareY = 50;
    },

    toggleVibeFlip(index) {
        this.flippedVibe[index] = !this.flippedVibe[index];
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
        }, 2200);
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

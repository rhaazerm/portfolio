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
    preloaderImages,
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
    web3FormsConfig,
} from './data.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}

const SCROLL_STORAGE_KEY = 'rhaazerm_scroll_y';
const HARD_RELOAD_KEY = 'rhaazerm_hard_reload';
let isPreloaderActive = true;

// Detect keyboard-initiated hard reload (Ctrl+Shift+R / Cmd+Shift+R / Ctrl+F5)
window.addEventListener('keydown', (event) => {
    const isShiftR = (event.ctrlKey || event.metaKey) && event.shiftKey && event.key.toLowerCase() === 'r';
    const isCtrlF5 = event.ctrlKey && event.key === 'F5';
    if (isShiftR || isCtrlF5) {
        try {
            sessionStorage.setItem(HARD_RELOAD_KEY, '1');
            sessionStorage.removeItem(SCROLL_STORAGE_KEY);
        } catch (_) {}
    }
});

let lenisInstance = null;
const smoothScrollEase = (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t));

function getNavigationLoadDecision() {
    let navType = 'navigate';
    try {
        const navEntry = performance.getEntriesByType('navigation')?.[0];
        if (navEntry && navEntry.type) {
            navType = navEntry.type;
        }
    } catch (_) {}

    let hardReloadFlag = false;
    let savedScrollY = 0;
    try {
        hardReloadFlag = sessionStorage.getItem(HARD_RELOAD_KEY) === '1';
        sessionStorage.removeItem(HARD_RELOAD_KEY);
        savedScrollY = Number.parseInt(sessionStorage.getItem(SCROLL_STORAGE_KEY) || '0', 10) || 0;
    } catch (_) {}

    // Restore after full preloader ONLY on normal reload with saved scroll > 50px
    const shouldRestoreScroll = navType === 'reload' && !hardReloadFlag && savedScrollY > 50;
    if (!shouldRestoreScroll) {
        try {
            sessionStorage.removeItem(SCROLL_STORAGE_KEY);
        } catch (_) {}
    }

    return {
        shouldRestoreScroll,
        savedScrollY: shouldRestoreScroll ? savedScrollY : 0,
    };
}

let scrollSaveTimer = null;
function persistScrollPosition(y) {
    if (isPreloaderActive) return;
    clearTimeout(scrollSaveTimer);
    scrollSaveTimer = setTimeout(() => {
        try {
            sessionStorage.setItem(SCROLL_STORAGE_KEY, String(Math.max(0, Math.round(y))));
        } catch (_) {}
    }, 100);
}

window.addEventListener('pagehide', () => {
    try {
        if (isPreloaderActive || sessionStorage.getItem(HARD_RELOAD_KEY) === '1') return;
        const currentY = lenisInstance ? lenisInstance.scroll : window.scrollY;
        sessionStorage.setItem(SCROLL_STORAGE_KEY, String(Math.max(0, Math.round(currentY))));
    } catch (_) {}
});

function refreshScrollLayout() {
    ScrollTrigger.refresh();
    if (lenisInstance) {
        lenisInstance.resize();
    }
}

function resolveAnchorTargetY(targetId) {
    if (!targetId || targetId === '#' || targetId === '#hero' || targetId === '#top') {
        return 0;
    }

    const targetEl = document.querySelector(targetId);
    if (!targetEl) return null;

    // If a pinned ScrollTrigger owns this section, use its exact calculated start coordinate
    const pinnedTrigger = ScrollTrigger.getAll().find(
        (st) => st.pin && (st.pin === targetEl || st.trigger === targetEl)
    );
    if (pinnedTrigger && Number.isFinite(pinnedTrigger.start)) {
        return Math.max(0, Math.round(pinnedTrigger.start));
    }

    // Otherwise measure the static wrapper (.pin-spacer if wrapped, else element itself)
    const measureEl = targetEl.parentElement?.classList.contains('pin-spacer')
        ? targetEl.parentElement
        : targetEl;
    const currentScroll = lenisInstance ? lenisInstance.scroll : window.scrollY;
    return Math.max(0, Math.round(measureEl.getBoundingClientRect().top + currentScroll));
}

function smoothScrollToAnchor(targetId, alpineComponent) {
    if (alpineComponent) {
        alpineComponent.mobileMenuOpen = false;
        if (alpineComponent.drawerProject || alpineComponent.cvOpen) {
            alpineComponent.closeAll();
        }
    }

    // Ensure ScrollTrigger & Lenis measurements are fresh before calculating pin-safe offset
    refreshScrollLayout();

    const targetY = resolveAnchorTargetY(targetId);
    if (targetY === null) return;

    if (targetY === 0 && alpineComponent) {
        alpineComponent.navHidden = false;
    }

    if (lenisInstance) {
        lenisInstance.start();
        lenisInstance.scrollTo(targetY, {
            offset: 0,
            duration: 1.1,
            easing: smoothScrollEase,
            force: true,
            onComplete: () => {
                ScrollTrigger.update();
            },
        });
    } else {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
}

function playHeroEntranceAnimation() {
    const heroItems = gsap.utils.toArray('#hero .hero-enter-item');
    const heroFlower = document.querySelector('#hero .hero-enter-flower');

    const enterTl = gsap.timeline();

    if (heroItems.length) {
        enterTl.fromTo(
            heroItems,
            { y: 32, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.75,
                stagger: 0.1,
                ease: 'power3.out',
                clearProps: 'transform,opacity',
            },
            0
        );
    }

    if (heroFlower) {
        enterTl.fromTo(
            heroFlower,
            { y: 32, scale: 0.86, opacity: 0 },
            {
                y: 0,
                scale: 1,
                opacity: 1,
                duration: 0.75,
                ease: 'power3.out',
                force3D: false,
                clearProps: 'transform,opacity',
            },
            0.12
        );
    }
}

function runPreloaderIntro(alpineComponent, prefersReducedMotion, loadDecision) {
    const preloaderEl = document.getElementById('preloader');
    if (!preloaderEl) {
        isPreloaderActive = false;
        return;
    }

    const restoreSavedScroll = () => {
        if (!loadDecision?.shouldRestoreScroll) return;
        refreshScrollLayout();
        if (lenisInstance) {
            lenisInstance.scrollTo(loadDecision.savedScrollY, { immediate: true, force: true });
        } else {
            window.scrollTo(0, loadDecision.savedScrollY);
        }
        ScrollTrigger.update();
    };

    const unlockScroll = () => {
        document.documentElement.classList.remove('overflow-hidden');
        document.body.classList.remove('overflow-hidden');
        if (lenisInstance) lenisInstance.start();
        refreshScrollLayout();
        isPreloaderActive = false;
    };

    if (prefersReducedMotion) {
        preloaderEl.style.display = 'none';
        unlockScroll();
        if (loadDecision?.shouldRestoreScroll) {
            restoreSavedScroll();
        } else {
            window.scrollTo(0, 0);
        }
        return;
    }

    // ALWAYS play the complete 6-frame split-text preloader from scrollY = 0 on every load & refresh
    isPreloaderActive = true;
    window.scrollTo(0, 0);
    document.documentElement.classList.add('overflow-hidden');
    document.body.classList.add('overflow-hidden');
    if (lenisInstance) lenisInstance.stop();

    if (!loadDecision?.shouldRestoreScroll) {
        gsap.set('#hero .hero-enter-item', { opacity: 0, y: 32 });
        gsap.set('#hero .hero-enter-flower', { opacity: 0, y: 32, scale: 0.86, force3D: false });
    }

    const vw = window.innerWidth;
    const isDesktop = vw >= 768;
    const isSm = vw >= 640 && vw < 768;
    // Scaled rapid-flip center box: w-44 h-28 (176x112) | sm:w-56 sm:h-36 (224x144) | md:w-72 md:h-48 (288x192)
    const boxW = isDesktop ? 288 : (isSm ? 224 : 176);
    const boxH = isDesktop ? 192 : (isSm ? 144 : 112);
    const splitShift = isDesktop ? boxW / 2 + 24 : (isSm ? boxW / 2 + 16 : boxW / 2 + 10);

    const frames = gsap.utils.toArray('#preloader-box .preloader-frame');
    const holdStart = isDesktop ? 0.24 : 0.12;
    const splitDuration = isDesktop ? 0.42 : 0.24;
    const flipStart = holdStart + splitDuration;
    // Rhythmic staccato beat: 0.22s per frame (0.08s crisp snap + 0.14s beat hold) for Frames 1–5
    // Followed by a 0.42s anchor beat on Frame 6 before expanding to 100vw x 100vh
    const frameInterval = isDesktop ? 0.22 : 0.16;
    const snapDuration = 0.08;
    const finalIndex = frames.length - 1;
    const finalBeatPause = isDesktop ? 0.42 : 0.28;

    const introTl = gsap.timeline({
        onComplete: () => {
            preloaderEl.style.display = 'none';
            unlockScroll();
        },
    });

    // Split RAKHA left & AZHAR right + open scaled rounded center box
    introTl
        .to(
            '.preloader-left',
            { x: -splitShift, duration: splitDuration, ease: 'power3.inOut' },
            holdStart
        )
        .to(
            '.preloader-right',
            { x: splitShift, duration: splitDuration, ease: 'power3.inOut' },
            holdStart
        )
        .fromTo(
            '#preloader-box',
            { width: 0, height: 0, opacity: 0, borderRadius: '14px' },
            { width: `${boxW}px`, height: `${boxH}px`, opacity: 1, borderRadius: '14px', duration: splitDuration, ease: 'power3.inOut' },
            holdStart
        )
        .call(
            () => {
                alpineComponent.preloaderStatus = 'Warming up the prompts...';
            },
            null,
            isDesktop ? 0.5 : 0.24
        );

    // Beat 1: Subtle snap on Frame 1 right as center box opens, then beats 2-3-4-5 at exact staccato tempo
    if (frames[0]) {
        introTl.fromTo(
            frames[0],
            { scale: 1.04 },
            { scale: 1, duration: snapDuration, ease: 'power2.out' },
            flipStart
        );
    }

    frames.forEach((frameEl, idx) => {
        if (idx === 0) return;
        const swapTime = flipStart + idx * frameInterval;
        const prevFrame = frames[idx - 1];
        const isFinal = idx === finalIndex;

        introTl.set(prevFrame, { opacity: 0 }, swapTime);

        if (isFinal) {
            introTl
                .set(frameEl, { opacity: 1 }, swapTime)
                .fromTo(
                    frameEl,
                    { scale: 1.04 },
                    { scale: 1, duration: finalBeatPause, ease: 'power2.out' },
                    swapTime
                );
        } else {
            introTl
                .set(frameEl, { opacity: 1 }, swapTime)
                .fromTo(
                    frameEl,
                    { scale: 1.04 },
                    { scale: 1, duration: snapDuration, ease: 'power2.out' },
                    swapTime
                );
        }
    });

    // Expand final 6th frame smoothly to full viewport (100vw x 100vh) into live Hero
    const finalFrameTime = flipStart + Math.max(0, finalIndex) * frameInterval;
    const expandStart = finalFrameTime + finalBeatPause;
    const expandDuration = isDesktop ? 0.54 : 0.3;
    const fadeOutDuration = isDesktop ? 0.26 : 0.16;

    introTl
        .to(
            '.preloader-left',
            { x: -(splitShift + 96), opacity: 0, duration: isDesktop ? 0.3 : 0.18, ease: 'power2.in' },
            expandStart - 0.04
        )
        .to(
            '.preloader-right',
            { x: splitShift + 96, opacity: 0, duration: isDesktop ? 0.3 : 0.18, ease: 'power2.in' },
            expandStart - 0.04
        )
        .to(
            '.preloader-status',
            { opacity: 0, y: 10, duration: isDesktop ? 0.22 : 0.14, ease: 'power2.in' },
            expandStart - 0.04
        )
        .to(
            '#preloader-box',
            {
                width: '100vw',
                height: '100vh',
                borderRadius: '0px',
                duration: expandDuration,
                ease: 'power3.inOut',
            },
            expandStart
        )
        .to(
            '#preloader',
            {
                autoAlpha: 0,
                duration: fadeOutDuration,
                ease: 'power2.out',
            },
            expandStart + (isDesktop ? 0.44 : 0.22)
        )
        // Right as the final frame expands into the page: restore saved scroll on Normal Refresh,
        // or keep cleanly at Hero (0) and fire staggered entrance on Hard Refresh / fresh visit
        .call(
            () => {
                if (loadDecision?.shouldRestoreScroll) {
                    document.documentElement.classList.remove('overflow-hidden');
                    document.body.classList.remove('overflow-hidden');
                    if (lenisInstance) lenisInstance.start();
                    restoreSavedScroll();
                } else {
                    playHeroEntranceAnimation();
                }
            },
            null,
            expandStart + (isDesktop ? 0.42 : 0.2)
        );
}

function initScrollChoreography(alpineComponent) {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loadDecision = getNavigationLoadDecision();

    // -----------------------------------------------------------------------
    // 1. SMART AUTO-HIDE / REVEAL NAVBAR ON SCROLL DIRECTION
    // -----------------------------------------------------------------------
    let lastScrollY = window.scrollY || 0;
    const handleScrollDirection = (currentY) => {
        if (alpineComponent.mobileMenuOpen || alpineComponent.cvOpen || alpineComponent.drawerProject) {
            alpineComponent.navHidden = false;
            lastScrollY = currentY;
            return;
        }

        if (currentY <= 72) {
            alpineComponent.navHidden = false;
            lastScrollY = currentY;
            return;
        }

        const delta = currentY - lastScrollY;
        if (Math.abs(delta) < 5) return;

        if (delta > 0) {
            // Scrolling DOWN -> hide navbar smoothly
            alpineComponent.navHidden = true;
        } else {
            // Scrolling UP -> immediately reveal navbar
            alpineComponent.navHidden = false;
        }

        lastScrollY = currentY;
    };

    // Edge-case Scroll-Spy guarantees at very top (<100px -> About) & bottom (-> Contact)
    const syncNavBoundaryFallbacks = (currentY) => {
        if (currentY < 100) {
            alpineComponent.activeNav = 'hero';
            return;
        }
        const docHeight = Math.max(document.body.offsetHeight, document.documentElement.scrollHeight);
        if (window.innerHeight + currentY >= docHeight - 80) {
            alpineComponent.activeNav = 'contact';
        }
    };

    if (!prefersReducedMotion) {
        lenisInstance = new Lenis({
            lerp: 0.085,
            smoothWheel: true,
            syncTouch: false,
            wheelMultiplier: 1,
        });

        // Strict Lenis <-> GSAP ScrollTrigger frame synchronization + boundary scroll-spy + debounced scroll persistence
        lenisInstance.on('scroll', ScrollTrigger.update);
        lenisInstance.on('scroll', (e) => {
            handleScrollDirection(e.scroll);
            syncNavBoundaryFallbacks(e.scroll);
            persistScrollPosition(e.scroll);
        });

        gsap.ticker.add((time) => {
            lenisInstance.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);
    } else {
        window.addEventListener(
            'scroll',
            () => {
                const y = window.scrollY || 0;
                handleScrollDirection(y);
                syncNavBoundaryFallbacks(y);
                persistScrollPosition(y);
            },
            { passive: true }
        );
    }

    // Delegated interception of ALL internal anchor links (Navbar, Hero, Split-Screen, Capabilities, Footer)
    document.addEventListener('click', (event) => {
        const anchor = event.target.closest('a[href^="#"]');
        if (!anchor) return;

        const targetId = anchor.getAttribute('href');
        if (!targetId || targetId === '#') return;
        if (targetId !== '#top' && !document.querySelector(targetId)) return;

        event.preventDefault();
        smoothScrollToAnchor(targetId, alpineComponent);
    });

    // Helper: Continuous ScrollTrigger Scroll-Spy covering 100% of page height (including pin-spacers)
    const initNavbarScrollSpy = () => {
        const navSpyZones = [
            { id: 'hero', trigger: '#hero', endTrigger: '#work' },
            { id: 'work', trigger: '#work', endTrigger: '#projects' },
            { id: 'projects', trigger: '#projects', endTrigger: '#contact' },
            { id: 'contact', trigger: '#contact', endTrigger: 'footer' },
        ];

        navSpyZones.forEach((zone) => {
            const triggerEl = document.querySelector(zone.trigger);
            const endTriggerEl = document.querySelector(zone.endTrigger);
            if (!triggerEl) return;

            const setActive = (self) => {
                const currentY = lenisInstance ? lenisInstance.scroll : window.scrollY;
                if (currentY < 100) {
                    alpineComponent.activeNav = 'hero';
                    return;
                }
                const docHeight = Math.max(document.body.offsetHeight, document.documentElement.scrollHeight);
                if (window.innerHeight + currentY >= docHeight - 80) {
                    alpineComponent.activeNav = 'contact';
                    return;
                }
                if (self.isActive) {
                    alpineComponent.activeNav = zone.id;
                }
            };

            ScrollTrigger.create({
                trigger: triggerEl,
                endTrigger: endTriggerEl || triggerEl,
                start: zone.id === 'hero' ? 'top top' : 'top 35%',
                end: zone.id === 'contact' ? 'bottom bottom' : 'top 35%',
                invalidateOnRefresh: true,
                onEnter: setActive,
                onEnterBack: setActive,
                onUpdate: setActive,
            });
        });

        syncNavBoundaryFallbacks(window.scrollY || 0);
    };

    if (prefersReducedMotion) {
        runPreloaderIntro(alpineComponent, true, loadDecision);
        initNavbarScrollSpy();
        document.querySelectorAll('.manifesto-word').forEach((el) => {
            el.style.color = '#FFFFFF';
            el.style.filter = 'none';
        });
        document.querySelectorAll('.studio-word').forEach((el) => {
            el.style.color = el.dataset.accent === 'true' ? '#2563EB' : '#0B0F19';
        });
        document.querySelectorAll('.hero-badge, .bio-flank-left, .bio-flank-right, .unified-metrics-row').forEach((el) => {
            el.style.opacity = '1';
            el.style.transform = 'none';
        });
        gsap.set('.diamond-portrait-frame', {
            width: '196px',
            height: '196px',
            rotation: 45,
            borderRadius: '18px',
            borderWidth: '3px',
            y: -78,
        });
        gsap.set('.diamond-portrait-inner', { rotation: -45, scale: 1.42 });
        gsap.set('.diamond-fullbleed-label', { opacity: 0 });
        gsap.set('.split-curtain-left, .split-curtain-right', { yPercent: 0 });
        gsap.set('.billboard-headline-left, .billboard-headline-right', { color: '#FFFFFF' });
        return;
    }

    // Continuous slow idle rotation on inner Hero Flower SVG (blends seamlessly with scroll zoom)
    const heroFlowerSvg = document.querySelector('.hero-flower-svg');
    if (heroFlowerSvg) {
        gsap.to(heroFlowerSvg, {
            rotation: 360,
            duration: 20,
            ease: 'none',
            repeat: -1,
            transformOrigin: '50% 50%',
            force3D: false,
        });
    }

    const mm = gsap.matchMedia();

    // =======================================================================
    // DESKTOP (>= 768px): 100% UNCHANGED PINNED SCROLL CHOREOGRAPHY
    // =======================================================================
    mm.add('(min-width: 768px)', () => {
        // ---------------------------------------------------------------
        // SECTION 2: HERO & LOCKED-ANCHOR 10-PETAL FLOWER ZOOM WIPE
        // ---------------------------------------------------------------
        gsap.set('.hero-flower-wrap', {
            y: 0,
            transformOrigin: '50% 50%',
            force3D: false,
        });

        const heroTl = gsap.timeline({
            scrollTrigger: {
                trigger: '#hero',
                start: 'top top',
                end: '+=230%',
                pin: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
            },
        });

        const driftX = 52;
        const exitDriftX = 82;

        heroTl
            .to('.hero-brand-top', { y: -140, opacity: 0, duration: 0.18, ease: 'power2.in' }, 0)
            .to('.hero-bottom-meta', { y: 40, opacity: 0, duration: 0.16, ease: 'power2.in' }, 0.02)
            .to(
                '.hero-flower-wrap',
                {
                    scale: 2.1,
                    rotation: 40,
                    force3D: false,
                    duration: 0.3,
                    ease: 'power1.out',
                },
                0
            )
            .to(
                '.hero-flower-wrap',
                {
                    scale: 25,
                    rotation: 400,
                    force3D: false,
                    duration: 0.7,
                    ease: 'power2.in',
                },
                0.3
            )
            .fromTo(
                '.hero-badge-prompt',
                { scale: 0.6, autoAlpha: 0, rotation: -20, x: 0, y: 16 },
                { scale: 1, autoAlpha: 1, rotation: -10, x: 0, y: 0, duration: 0.1, ease: 'back.out(1.5)' },
                0.15
            )
            .fromTo(
                '.hero-badge-build',
                { scale: 0.6, autoAlpha: 0, rotation: 18, x: 0, y: 16 },
                { scale: 1, autoAlpha: 1, rotation: 8, x: 0, y: 0, duration: 0.1, ease: 'back.out(1.5)' },
                0.18
            )
            .fromTo(
                '.hero-badge-ship',
                { scale: 0.6, autoAlpha: 0, rotation: -15, x: 0, y: 16 },
                { scale: 1, autoAlpha: 1, rotation: -5, x: 0, y: 0, duration: 0.1, ease: 'back.out(1.5)' },
                0.2
            )
            .to('.hero-badge-prompt', { x: -driftX, y: -22, duration: 0.35, ease: 'none' }, 0.3)
            .to('.hero-badge-build', { x: driftX, y: -28, duration: 0.35, ease: 'none' }, 0.3)
            .to('.hero-badge-ship', { x: driftX, y: 16, duration: 0.35, ease: 'none' }, 0.3)
            .to('.hero-badge-prompt', { autoAlpha: 0, scale: 0.88, x: -exitDriftX, y: -34, duration: 0.17, ease: 'power2.in' }, 0.65)
            .to('.hero-badge-build', { autoAlpha: 0, scale: 0.88, x: exitDriftX, y: -40, duration: 0.17, ease: 'power2.in' }, 0.65)
            .to('.hero-badge-ship', { autoAlpha: 0, scale: 0.88, x: exitDriftX, y: 24, duration: 0.17, ease: 'power2.in' }, 0.65)
            .to('.hero-cobalt-wipe', { opacity: 1, duration: 0.2, ease: 'power1.inOut' }, 0.8);

        // ---------------------------------------------------------------
        // SECTION 3: 3-STAGE CONTRAST MANIFESTO SCRUB-REVEAL (PINNED 100VH)
        // ---------------------------------------------------------------
        const manifestoWordsEls = gsap.utils.toArray('.manifesto-word');
        if (manifestoWordsEls.length) {
            ScrollTrigger.create({
                trigger: '#manifesto',
                start: 'top top',
                end: '+=130%',
                pin: true,
                scrub: 0.5,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    const total = manifestoWordsEls.length;
                    const cursor = self.progress * (total + 1.5) - 0.5;

                    manifestoWordsEls.forEach((wordEl, idx) => {
                        if (idx <= cursor - 1.1) {
                            wordEl.style.color = '#FFFFFF';
                            wordEl.style.filter = 'blur(0px)';
                        } else if (idx <= cursor + 0.9) {
                            wordEl.style.color = 'rgba(255, 255, 255, 0.55)';
                            wordEl.style.filter = 'blur(0.35px)';
                        } else {
                            wordEl.style.color = 'rgba(255, 255, 255, 0.18)';
                            wordEl.style.filter = 'blur(1px)';
                        }
                    });
                },
            });
        }

        // ---------------------------------------------------------------
        // SECTION 4: FULL-VIEWPORT PHOTO -> SYMMETRICAL 45° DIAMOND + SPLIT BIO + METRICS
        // Clean w-64/lg:w-72 sizing with balanced horizontal margin from flanking text
        // ---------------------------------------------------------------
        const maxDiamondByHeight = Math.round((window.innerHeight - 250) / Math.SQRT2);
        const maxDiamondByWidth = Math.round((Math.min(window.innerWidth, 1280) - 820) / Math.SQRT2);
        const preferredDiamond = window.innerWidth >= 1024 ? 268 : 220; // md: ~14rem-16rem | lg: ~17rem-18rem
        const settledDiamond = Math.max(192, Math.min(preferredDiamond, maxDiamondByHeight, Math.max(196, maxDiamondByWidth)));
        const settledLiftY = window.innerHeight >= 860 ? -52 : -44;

        let desktopMetricsRevealed = false;
        gsap.set('.unified-metrics-row', { opacity: 0, y: 18 });
        gsap.set('.unified-metrics-row .metric-item', { opacity: 0, y: 30 });

        const diamondTl = gsap.timeline({
            scrollTrigger: {
                trigger: '#about-stage',
                start: 'top top',
                end: '+=230%',
                pin: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    // Decoupled silky-smooth entrance once diamond portrait & bio settle
                    if (self.progress >= 0.56 && !desktopMetricsRevealed) {
                        desktopMetricsRevealed = true;
                        gsap.to('.unified-metrics-row', {
                            opacity: 1,
                            y: 0,
                            duration: 0.55,
                            ease: 'power3.out',
                            overwrite: 'auto',
                        });
                        gsap.fromTo(
                            '.unified-metrics-row .metric-item',
                            { y: 30, opacity: 0 },
                            {
                                y: 0,
                                opacity: 1,
                                duration: 0.95,
                                stagger: 0.14,
                                ease: 'power3.out',
                                overwrite: 'auto',
                            }
                        );
                    } else if (self.progress < 0.44 && desktopMetricsRevealed) {
                        desktopMetricsRevealed = false;
                        gsap.to('.unified-metrics-row .metric-item', {
                            y: 24,
                            opacity: 0,
                            duration: 0.4,
                            stagger: 0.04,
                            ease: 'power2.in',
                            overwrite: 'auto',
                        });
                        gsap.to('.unified-metrics-row', {
                            opacity: 0,
                            y: 14,
                            duration: 0.35,
                            ease: 'power2.in',
                            overwrite: 'auto',
                        });
                    }
                },
            },
        });

        diamondTl
            .fromTo(
                '.diamond-portrait-frame',
                {
                    width: '100vw',
                    height: '100vh',
                    rotation: 0,
                    borderRadius: '0px',
                    borderWidth: '0px',
                    y: 0,
                },
                {
                    width: `${settledDiamond}px`,
                    height: `${settledDiamond}px`,
                    rotation: 45,
                    borderRadius: '20px',
                    borderWidth: '3px',
                    y: settledLiftY,
                    duration: 0.42,
                    ease: 'power2.inOut',
                },
                0
            )
            .fromTo(
                '.diamond-portrait-inner',
                { rotation: 0, scale: 1 },
                { rotation: -45, scale: 1.42, duration: 0.42, ease: 'power2.inOut' },
                0
            )
            .to('.diamond-fullbleed-label', { opacity: 0, y: -24, duration: 0.16, ease: 'power1.in' }, 0.04)
            .fromTo('.bio-flank-left', { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.24, ease: 'power2.out' }, 0.38)
            .fromTo('.bio-flank-right', { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.24, ease: 'power2.out' }, 0.42)
            // Breathing pause & reading dwell while decoupled metrics glide in smoothly
            .to({}, { duration: 0.72 }, 0.66);

        // ---------------------------------------------------------------
        // SECTION 5: STAGGERED DUAL-IMAGE ENTRANCE + STEPPED IMAGE SWITCHER
        // ---------------------------------------------------------------
        const splitTl = gsap.timeline({
            scrollTrigger: {
                trigger: '#split-billboard',
                start: 'top top',
                end: '+=310%',
                pin: true,
                scrub: 1,
                anticipatePin: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    if (self.progress < 0.36) {
                        alpineComponent.billboardStep = 1;
                    } else if (self.progress < 0.68) {
                        alpineComponent.billboardStep = 2;
                    } else {
                        alpineComponent.billboardStep = 3;
                    }
                },
            },
        });

        gsap.set('.split-curtain-left, .split-curtain-right', { yPercent: 100 });
        gsap.set('.split-track-left', { yPercent: -66.6667 });
        gsap.set('.split-track-right', { yPercent: 0 });
        gsap.set('.billboard-headline-left, .billboard-headline-right', { color: '#0B0F19' });
        gsap.set('.billboard-accent-word', { color: '#2563EB' });
        gsap.set('.billboard-dark-meta', { color: '#0B0F19', opacity: 0.55 });

        splitTl
            .to('.split-curtain-left', { yPercent: 0, duration: 0.22, ease: 'power3.out' }, 0.02)
            .to('.billboard-headline-left', { color: '#FFFFFF', duration: 0.14, ease: 'none' }, 0.09)
            .to('.billboard-meta-left', { color: '#DBEAFE', opacity: 1, duration: 0.14, ease: 'none' }, 0.09)
            .to('.split-curtain-right', { yPercent: 0, duration: 0.22, ease: 'power3.out' }, 0.12)
            .to('.billboard-headline-right', { color: '#FFFFFF', duration: 0.14, ease: 'none' }, 0.19)
            .to('.billboard-accent-word', { color: '#DBEAFE', duration: 0.14, ease: 'none' }, 0.19)
            .to('.billboard-meta-right', { color: '#DBEAFE', opacity: 1, duration: 0.14, ease: 'none' }, 0.19)
            .to('.split-track-left', { yPercent: -33.3333, duration: 0.24, ease: 'power2.inOut' }, 0.42)
            .to('.split-track-right', { yPercent: -33.3333, duration: 0.24, ease: 'power2.inOut' }, 0.42)
            .to('.split-track-left', { yPercent: 0, duration: 0.24, ease: 'power2.inOut' }, 0.72)
            .to('.split-track-right', { yPercent: -66.6667, duration: 0.24, ease: 'power2.inOut' }, 0.72);

        // ---------------------------------------------------------------
        // SECTION 7: PINNED EDITORIAL STATEMENT + VIBE -> CODE MORPH
        // ---------------------------------------------------------------
        const studioWordsEls = gsap.utils.toArray('.studio-word');
        const morphInners = gsap.utils.toArray('.vibe-morph-inner');
        const vibeCards = gsap.utils.toArray('#vibe-grid .vibe-morph-scene');
        const cardBandMotions = [
            { from: -60, to: 80 },  // Card 01 (V/C): Fast downward travel
            { from: 75, to: -75 },  // Card 02 (I/O): Faster upward counter-travel
            { from: -85, to: 95 },  // Card 03 (B/D): High-speed downward travel
            { from: 55, to: -65 },  // Card 04 (E/E): Medium-fast upward counter-travel
        ];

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

        vibeCards.forEach((cardEl, idx) => {
            const motion = cardBandMotions[idx % cardBandMotions.length];
            const cardStripeLayers = cardEl.querySelectorAll('.vibe-stripe-layer');
            vibeMorphTl.fromTo(
                cardStripeLayers,
                { yPercent: motion.from },
                { yPercent: motion.to, duration: 0.6, ease: 'none' },
                0.4
            );
        });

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
    });

    // =======================================================================
    // MOBILE (< 768px): ZERO HEAVY PINS — CRISP, LIGHTWEIGHT FADE/SCALE REVEALS
    // =======================================================================
    mm.add('(max-width: 767px)', () => {
        // Hero: No scroll-pin lock on mobile; keep badges/wipe hidden and flower crisp
        gsap.set('.hero-badge, .hero-cobalt-wipe', { autoAlpha: 0 });
        gsap.set('.hero-flower-wrap', { y: 0, scale: 1, rotation: 0, force3D: false });

        // Manifesto: Crisp word fade-in on scroll enter (zero pin)
        const manifestoWordsEls = gsap.utils.toArray('.manifesto-word');
        if (manifestoWordsEls.length) {
            gsap.fromTo(
                manifestoWordsEls,
                { color: 'rgba(255, 255, 255, 0.25)', filter: 'blur(0px)', y: 14 },
                {
                    color: '#FFFFFF',
                    y: 0,
                    duration: 0.45,
                    stagger: 0.03,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: '#manifesto',
                        start: 'top 78%',
                        once: true,
                    },
                }
            );
        }

        // About Stage: Symmetrical upright centered Diamond Portrait + staggered fade-up bio & metrics (zero pin)
        const mobileDiamond = window.innerWidth >= 640 ? 208 : 176;
        gsap.set('.diamond-portrait-frame', {
            width: `${mobileDiamond}px`,
            height: `${mobileDiamond}px`,
            rotation: 45,
            borderRadius: '18px',
            borderWidth: '3px',
            y: 0,
        });
        gsap.set('.diamond-portrait-inner', { rotation: -45, scale: 1.42 });

        gsap.from('.diamond-portrait-frame', {
            scale: 0.85,
            opacity: 0,
            duration: 0.55,
            ease: 'power2.out',
            scrollTrigger: { trigger: '#about-stage', start: 'top 82%', once: true },
        });
        gsap.fromTo(
            '.bio-flank-left, .bio-flank-right',
            { y: 24, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.12,
                ease: 'power2.out',
                scrollTrigger: { trigger: '#about-stage', start: 'top 75%', once: true },
            }
        );
        gsap.set('.unified-metrics-row', { opacity: 1, y: 0 });
        gsap.fromTo(
            '.unified-metrics-row .metric-item',
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.95,
                stagger: 0.14,
                ease: 'power3.out',
                overwrite: 'auto',
                scrollTrigger: { trigger: '.unified-metrics-row', start: 'top 82%', once: true },
            }
        );

        // Split-Screen Billboard: Immediately crisp white over dark-tinted photos + lightweight fade-in (zero pin)
        gsap.set('.split-curtain-left, .split-curtain-right', { yPercent: 0 });
        gsap.set('.split-track-left', { yPercent: -66.6667 });
        gsap.set('.split-track-right', { yPercent: 0 });
        gsap.set('.billboard-headline-left, .billboard-headline-right', { color: '#FFFFFF' });
        gsap.set('.billboard-accent-word', { color: '#DBEAFE' });
        gsap.set('.billboard-dark-meta', { color: '#DBEAFE', opacity: 1 });

        gsap.from('#split-billboard .split-curtain-left, #split-billboard .split-curtain-right', {
            opacity: 0,
            scale: 1.04,
            duration: 0.55,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: { trigger: '#split-billboard', start: 'top 84%', once: true },
        });

        // Section 7 (Studio Statement & V-I-B-E -> C-O-D-E Grid): Non-pinned natural scroll morph on mobile
        document.querySelectorAll('.studio-word').forEach((wordEl) => {
            wordEl.style.color = wordEl.dataset.accent === 'true' ? '#2563EB' : '#0B0F19';
        });

        const mobileVibeCards = gsap.utils.toArray('#vibe-grid .vibe-morph-scene');
        const mobileMorphInners = gsap.utils.toArray('#vibe-grid .vibe-morph-inner');
        const mobileCardMotions = [
            { from: -60, to: 80 },
            { from: 75, to: -75 },
            { from: -85, to: 95 },
            { from: 55, to: -65 },
        ];

        const mobileVibeTl = gsap.timeline({
            scrollTrigger: {
                trigger: '#vibe-grid .vibe-cards-grid',
                start: 'top 65%',
                end: 'bottom 45%',
                scrub: 1,
                invalidateOnRefresh: true,
                onUpdate: (self) => {
                    alpineComponent.vibePhase = self.progress >= 0.5 ? 'CODE' : 'VIBE';
                },
            },
        });

        mobileVibeCards.forEach((cardEl, idx) => {
            const motion = mobileCardMotions[idx % mobileCardMotions.length];
            const cardStripeLayers = cardEl.querySelectorAll('.vibe-stripe-layer');
            mobileVibeTl.fromTo(
                cardStripeLayers,
                { yPercent: motion.from },
                { yPercent: motion.to, duration: 1, ease: 'none' },
                0
            );
        });

        mobileVibeTl.fromTo(
            mobileMorphInners,
            { rotateX: 0 },
            {
                rotateX: 180,
                duration: 0.72,
                stagger: 0.08,
                ease: 'power2.inOut',
            },
            0.06
        );
    });

    // =======================================================================
    // BIDIRECTIONAL SECTION REVEALS & STUDIO CARD TILT (DESKTOP & MOBILE SAFE)
    // =======================================================================
    mm.add(
        {
            isDesktop: '(min-width: 768px)',
            isMobile: '(max-width: 767px)',
        },
        (context) => {
            const { isDesktop } = context.conditions;
            const slideOffset = isDesktop ? 24 : 14;
            const bidirectionalTrigger = (triggerEl, start = 'top 80%', end = 'bottom 15%') => ({
                trigger: triggerEl,
                start,
                end,
                toggleActions: 'play reverse play reverse',
                invalidateOnRefresh: true,
            });

            // Section 6 (Capabilities): Eyebrow + BEYOND THE deliberate bidirectional entrance
            const workHeadlines = gsap.utils.toArray('#work .work-headline-reveal');
            if (workHeadlines.length) {
                gsap.fromTo(
                    workHeadlines,
                    { opacity: 0.12, y: 24 },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 1.25,
                        stagger: 0.14,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#work'),
                    }
                );
            }

            // Section 6 (Capabilities): Smooth legible per-letter waterfall drop (C - O - D - E - .)
            const workCodeChars = gsap.utils.toArray('#work .work-code-char');
            if (workCodeChars.length) {
                gsap.fromTo(
                    workCodeChars,
                    { y: -44, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.85,
                        stagger: 0.09,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#work'),
                    }
                );
            }

            // Section 6 (Capabilities): 3 Pillar cards staggered rise (bidirectional)
            const workPillars = gsap.utils.toArray('#work .work-pillar-card');
            if (workPillars.length) {
                gsap.fromTo(
                    workPillars,
                    { y: 28, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.2,
                        stagger: 0.15,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#work .work-pillars-grid'),
                    }
                );
            }

            // Section 6 (Capabilities): Accordion items left-to-right slide-in (bidirectional)
            const workAccItems = gsap.utils.toArray('#work .work-acc-item');
            if (workAccItems.length) {
                gsap.fromTo(
                    workAccItems,
                    { x: -slideOffset, opacity: 0 },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 1.15,
                        stagger: 0.12,
                        ease: 'power2.out',
                        scrollTrigger: bidirectionalTrigger('#work .work-accordion-list'),
                    }
                );
            }

            // Section 7 (Studio Statement): Gentle clockwise scroll rotation ONLY on the right status card
            const studioStatusCard = document.querySelector('#vibe-grid .studio-status-card');
            if (studioStatusCard) {
                gsap.fromTo(
                    studioStatusCard,
                    { rotation: 0 },
                    {
                        rotation: isDesktop ? 7 : 3.5,
                        ease: 'none',
                        transformOrigin: '50% 50%',
                        scrollTrigger: {
                            trigger: '#vibe-grid',
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 1,
                            invalidateOnRefresh: true,
                        },
                    }
                );
            }

            // Section 8 (Featured Works): Header + left active preview card lift (bidirectional)
            const projectIntroEls = gsap.utils.toArray('#projects .projects-header-reveal, #projects .projects-preview-reveal');
            if (projectIntroEls.length) {
                gsap.fromTo(
                    projectIntroEls,
                    { y: 28, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.3,
                        stagger: 0.16,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#projects'),
                    }
                );
            }

            // Section 8 (Featured Works): 5 Project rows cascading slide-in (bidirectional)
            const projectRows = gsap.utils.toArray('#projects .projects-row-reveal');
            if (projectRows.length) {
                gsap.fromTo(
                    projectRows,
                    { x: slideOffset, opacity: 0 },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 1.15,
                        stagger: 0.13,
                        ease: 'power2.out',
                        scrollTrigger: bidirectionalTrigger('#projects .projects-list-wrap'),
                    }
                );
            }

            // Section 9 (Playground Bento Grid): Header + 5 Bento cards scale + upward pop (bidirectional)
            const playgroundHeader = document.querySelector('#playground .playground-header-reveal');
            if (playgroundHeader) {
                gsap.fromTo(
                    playgroundHeader,
                    { y: 24, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.2,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#playground'),
                    }
                );
            }

            const bentoCards = gsap.utils.toArray('#playground .playground-bento-card');
            if (bentoCards.length) {
                gsap.fromTo(
                    bentoCards,
                    { scale: 0.96, y: 28, opacity: 0 },
                    {
                        scale: 1,
                        y: 0,
                        opacity: 1,
                        duration: 1.25,
                        stagger: 0.14,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#playground .playground-bento-grid'),
                    }
                );
            }

            // Section 10 (Peer & Collaborator Notes): Header + main card upward lift (bidirectional)
            const peerRevealEls = gsap.utils.toArray('#peer-notes .peer-header-reveal, #peer-notes .peer-note-card');
            if (peerRevealEls.length) {
                gsap.fromTo(
                    peerRevealEls,
                    { y: 28, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.3,
                        stagger: 0.16,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#peer-notes'),
                    }
                );
            }

            // Section 10 (Peer & Collaborator Notes): Subtle opposite horizontal parallax on PEER [Logo] NOTES watermark
            const watermarkLeft = document.querySelector('#peer-notes .peer-watermark-left');
            const watermarkRight = document.querySelector('#peer-notes .peer-watermark-right');
            const watermarkDrift = isDesktop ? 22 : 10;

            if (watermarkLeft && watermarkRight) {
                gsap.fromTo(
                    watermarkLeft,
                    { x: -watermarkDrift },
                    {
                        x: watermarkDrift * 0.5,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: '#peer-notes .peer-watermark',
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 1,
                        },
                    }
                );
                gsap.fromTo(
                    watermarkRight,
                    { x: watermarkDrift },
                    {
                        x: -watermarkDrift * 0.5,
                        ease: 'none',
                        scrollTrigger: {
                            trigger: '#peer-notes .peer-watermark',
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 1,
                        },
                    }
                );
            }

            // Section 11 (Contact): Masked bottom-up title lines (LET'S VIBE / SOMETHING / REAL!)
            const contactTitleLines = gsap.utils.toArray('#contact .contact-title-line');
            if (contactTitleLines.length) {
                gsap.fromTo(
                    contactTitleLines,
                    { yPercent: 105 },
                    {
                        yPercent: 0,
                        duration: 1.3,
                        stagger: 0.15,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#contact'),
                    }
                );
            }

            // Section 11 (Contact): Compact refined flower with smooth scroll-linked clockwise rotation
            const contactFlower = document.querySelector('#contact .contact-flower-spin');
            if (contactFlower) {
                gsap.fromTo(
                    contactFlower,
                    { rotation: 0, transformOrigin: '50% 50%', force3D: false },
                    {
                        rotation: 360,
                        ease: 'none',
                        force3D: false,
                        scrollTrigger: {
                            trigger: '#contact',
                            start: 'top bottom',
                            end: 'bottom top',
                            scrub: 1,
                            invalidateOnRefresh: true,
                        },
                    }
                );
            }

            const contactLinks = document.querySelector('#contact .contact-links-reveal');
            if (contactLinks) {
                gsap.fromTo(
                    contactLinks,
                    { y: 24, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.2,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#contact'),
                    }
                );
            }

            const contactCard = document.querySelector('#contact .contact-card-reveal');
            if (contactCard) {
                gsap.fromTo(
                    contactCard,
                    { y: 28, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.35,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#contact'),
                    }
                );
            }

            // Section 12 (Footer): Metadata columns staggered lift + flowing left-to-right letter wave on RAKHA AZHAR
            const footerRevealItems = gsap.utils.toArray('#site-footer .footer-reveal-item');
            if (footerRevealItems.length) {
                gsap.fromTo(
                    footerRevealItems,
                    { y: 28, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.1,
                        stagger: 0.1,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#site-footer', 'top 86%', 'bottom 5%'),
                    }
                );
            }

            const footerChars = gsap.utils.toArray('#site-footer .footer-char');
            if (footerChars.length) {
                gsap.fromTo(
                    footerChars,
                    { yPercent: 100, opacity: 0 },
                    {
                        yPercent: 0,
                        opacity: 1,
                        duration: 1.1,
                        stagger: 0.065,
                        ease: 'power3.out',
                        scrollTrigger: bidirectionalTrigger('#site-footer', 'top 88%', 'bottom 5%'),
                    }
                );
            }
        }
    );

    // Register unified Scroll-Spy AFTER all pinned timelines so pin-spacer heights are included
    initNavbarScrollSpy();

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => refreshScrollLayout());
    }

    window.addEventListener('load', () => refreshScrollLayout());

    let resizeTimer = null;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => refreshScrollLayout(), 150);
    });

    // Launch Split-Text Preloader OR seamlessly restore scroll position on normal reload
    runPreloaderIntro(alpineComponent, false, loadDecision);
}

Alpine.data('vibePortfolio', () => ({
    profile,
    githubUrl,
    navLinks,
    preloaderImages,
    preloaderStatus: 'Loading...',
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

    // Smart auto-hide navbar + scrubbed indicators
    navHidden: false,
    activeNav: 'hero',
    billboardStep: 1,
    vibePhase: 'VIBE',

    // Section 6: Capabilities accordion
    activeCapabilityIdx: 0,

    // Section 8: Interactive Project Showcase Stage + 45° Diamond Wipe
    activeProjectIdx: 0,
    drawerProject: null,

    // Section 10: Client Notes Carousel
    activeNoteIdx: 0,

    // Section 11: Contact Brief Builder (Web3Forms)
    brief: {
        name: '',
        email: '',
        message: '',
        budget: '$1k–$3k',
        timeline: '1–2 weeks',
    },
    briefSubmitting: false,
    briefSubmitted: false,
    briefSuccessMessage: '',
    briefError: '',
    briefFallbackVisible: false,
    lastSubmittedBrief: null,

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

    cycleBillboardStep(delta = 1) {
        if (window.innerWidth >= 768) return;
        const nextStep = ((this.billboardStep - 1 + delta + 3) % 3) + 1;
        this.billboardStep = nextStep;

        const leftTargets = [-66.6667, -33.3333, 0];
        const rightTargets = [0, -33.3333, -66.6667];
        const curtains = document.querySelectorAll('#split-billboard .split-curtain-left, #split-billboard .split-curtain-right');

        gsap.killTweensOf(['#split-billboard .split-track-left', '#split-billboard .split-track-right', ...curtains]);
        gsap.to(curtains, {
            opacity: 0.45,
            duration: 0.16,
            ease: 'power1.in',
            onComplete: () => {
                gsap.set('#split-billboard .split-track-left', { yPercent: leftTargets[nextStep - 1] });
                gsap.set('#split-billboard .split-track-right', { yPercent: rightTargets[nextStep - 1] });
                gsap.to(curtains, { opacity: 1, duration: 0.28, ease: 'power2.out' });
            },
        });
    },

    selectProject(index, project) {
        if (window.innerWidth >= 1024) {
            this.switchProject(index);
            this.openDrawer(project);
            return;
        }
        // On touch devices (< lg): tap switches the inline preview card right in place
        this.switchProject(index);
    },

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

    async submitBrief() {
        if (this.briefSubmitting) return;

        const name = this.brief.name.trim();
        const email = this.brief.email.trim();
        const message = this.brief.message.trim();

        if (!name || !email || !message) {
            this.briefError = 'Please fill in your name, email, and a short project summary.';
            this.briefFallbackVisible = false;
            return;
        }

        this.briefSubmitting = true;
        this.briefError = '';
        this.briefSuccessMessage = '';
        this.briefFallbackVisible = false;

        try {
            const response = await fetch(web3FormsConfig.endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Accept: 'application/json',
                },
                body: JSON.stringify({
                    access_key: web3FormsConfig.accessKey,
                    subject: web3FormsConfig.subject,
                    from_name: web3FormsConfig.fromName,
                    name,
                    email,
                    budget: this.brief.budget,
                    timeline: this.brief.timeline,
                    message,
                }),
            });

            const data = await response.json().catch(() => ({}));

            if (response.status === 200 && data.success !== false) {
                this.lastSubmittedBrief = {
                    name,
                    budget: this.brief.budget,
                    timeline: this.brief.timeline,
                };
                this.briefSuccessMessage = "Brief sent! I'll reply to your email within 24 hours.";
                this.briefSubmitted = true;
                this.brief.name = '';
                this.brief.email = '';
                this.brief.message = '';
                this.brief.budget = '$1k–$3k';
                this.brief.timeline = '1–2 weeks';
                this.notify("BRIEF SENT! I'LL REPLY WITHIN 24H");
            } else {
                throw new Error(data.message || `Submission failed (${response.status})`);
            }
        } catch (_) {
            this.briefError = 'Could not send your brief right now. Please email me directly instead:';
            this.briefFallbackVisible = true;
            this.notify('NETWORK ERROR — DIRECT EMAIL AVAILABLE');
        } finally {
            this.briefSubmitting = false;
        }
    },

    resetBrief() {
        this.briefSubmitted = false;
        this.briefSuccessMessage = '';
        this.briefError = '';
        this.briefFallbackVisible = false;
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
        smoothScrollToAnchor('#hero', this);
    },

    setScrollLock(locked) {
        document.documentElement.classList.toggle('overflow-hidden', locked);
        document.body.classList.toggle('overflow-hidden', locked);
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

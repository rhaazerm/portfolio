import './style.css';
import Alpine from 'alpinejs';
import { profile, stack, filters, projects, githubUrl, repoUrl } from './data.js';

Alpine.data('portfolio', () => ({
    profile,
    stack,
    filters,
    projects,
    githubUrl,
    year: new Date().getFullYear(),

    activeFilter: 'all',
    activeProject: null,
    cvOpen: false,
    dark: document.documentElement.classList.contains('dark'),
    toast: '',
    toastTimer: null,

    init() {
        window.addEventListener('afterprint', () => {
            document.documentElement.classList.remove('print-cv');
        });
    },

    get filteredProjects() {
        return this.activeFilter === 'all'
            ? this.projects
            : this.projects.filter((p) => p.category === this.activeFilter);
    },

    countFor(filterId) {
        return filterId === 'all'
            ? this.projects.length
            : this.projects.filter((p) => p.category === filterId).length;
    },

    repo(project) {
        return repoUrl(project.repo);
    },

    layerLabel(layer) {
        return { client: 'UI', service: 'Service', ai: 'AI', data: 'Data' }[layer] ?? layer;
    },

    toggleTheme() {
        this.dark = !this.dark;
        document.documentElement.classList.toggle('dark', this.dark);
        try {
            localStorage.setItem('theme', this.dark ? 'dark' : 'light');
        } catch (_) {
            /* storage unavailable */
        }
    },

    lockScroll(lock) {
        document.documentElement.classList.toggle('overflow-hidden', lock);
    },

    openProject(project) {
        this.activeProject = project;
        this.lockScroll(true);
    },

    closeProject() {
        this.activeProject = null;
        if (!this.cvOpen) this.lockScroll(false);
    },

    openCv() {
        this.cvOpen = true;
        this.lockScroll(true);
    },

    closeCv() {
        this.cvOpen = false;
        if (!this.activeProject) this.lockScroll(false);
    },

    closeAll() {
        this.activeProject = null;
        this.cvOpen = false;
        this.lockScroll(false);
    },

    printCv() {
        document.documentElement.classList.add('print-cv');
        window.print();
    },

    notify(message) {
        this.toast = message;
        clearTimeout(this.toastTimer);
        this.toastTimer = setTimeout(() => (this.toast = ''), 2200);
    },

    async copyEmail() {
        const email = this.profile.email;
        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(email);
            } else {
                const field = document.createElement('textarea');
                field.value = email;
                field.setAttribute('readonly', '');
                field.style.position = 'absolute';
                field.style.left = '-9999px';
                document.body.appendChild(field);
                field.select();
                document.execCommand('copy');
                field.remove();
            }
            this.notify(`Copied ${email}`);
        } catch (_) {
            this.notify(email);
        }
    },
}));

window.Alpine = Alpine;
Alpine.start();

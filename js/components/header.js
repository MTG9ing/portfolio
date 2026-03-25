// Shared components for Mohammed Talaat Ghazy Portfolio
// Last updated: 2026-03-24 13:40

const Components = {
    // Header with premium active link highlighting and dropdown
    Header() {
        const current = window.location.pathname.split('/').pop() || 'index.html';
        const isHome = current === 'index.html';
        
        // Active link with animated underline and glow
        const navLink = (href, text, hasDropdown = false, dropdownItems = []) => {
            const isActive = current === href;
            const baseClass = 'relative group py-2 px-1';
            const textClass = isActive 
                ? 'text-white' 
                : 'text-gray-400 group-hover:text-white';
            
            const activeIndicator = isActive 
                ? `<span class="absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-accent to-accent-purple rounded-full animate-pulse"></span>
                   <span class="absolute -bottom-1 left-0 w-full h-0.5 bg-accent blur-sm opacity-50"></span>`
                : `<span class="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-accent to-accent-purple rounded-full group-hover:w-full transition-all duration-300 ease-out"></span>`;
            
            if (hasDropdown && isHome) {
                return `
                <div class="relative group dropdown-container">
                    <button class="${baseClass} ${textClass} transition-colors flex items-center gap-1">
                        ${text}
                        <svg class="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
                        </svg>
                        ${activeIndicator}
                    </button>
                    <div class="absolute top-full left-0 mt-2 w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top scale-95 group-hover:scale-100">
                        <div class="bg-gray-900/95 backdrop-blur-xl border border-white/10 rounded-xl overflow-hidden shadow-2xl shadow-accent/20">
                            ${dropdownItems.map((item, idx) => `
                                <a href="${item.href}" class="block px-4 py-3 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 border-l-2 border-transparent hover:border-accent" style="animation-delay: ${idx * 50}ms">
                                    <div class="font-medium">${item.label}</div>
                                    <div class="text-xs text-gray-500">${item.desc}</div>
                                </a>
                            `).join('')}
                        </div>
                    </div>
                </div>`;
            }
            
            return `<a href="${href}" class="${baseClass} ${textClass} transition-all duration-300">
                ${text}
                ${activeIndicator}
            </a>`;
        };

        const homeDropdown = [
            { href: 'index.html#hero', label: 'Hero', desc: 'Start here' },
            { href: 'index.html#about', label: 'About', desc: 'My story' },
            { href: 'index.html#experience', label: 'Experience', desc: '6+ years' },
            { href: 'index.html#skills', label: 'Skills', desc: 'Tech stack' },
            { href: 'index.html#contact', label: 'Contact', desc: 'Get in touch' }
        ];

        return `
<!-- Navigation -->
<nav class="fixed top-0 w-full z-50 bg-primary/80 backdrop-blur-md border-b border-white/10 transition-all duration-300" id="mainNav">
    <div class="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <!-- Logo with hover effect -->
        <a href="index.html" class="font-display font-bold text-xl tracking-tight hover:text-accent transition-all duration-300 group relative">
            <span class="relative z-10">MTG<span class="text-accent group-hover:animate-pulse">.</span></span>
            <span class="absolute inset-0 bg-accent/10 rounded-lg -m-2 scale-0 group-hover:scale-100 transition-transform duration-300"></span>
        </a>
        
        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-8 text-sm font-medium">
            ${navLink('index.html', 'Home', true, homeDropdown)}
            ${navLink('projects.html', 'Projects')}
            ${navLink('youtube.html', 'YouTube')}
            ${navLink('blogs.html', 'Blog')}
            
            <!-- CTA Button -->
            <a href="index.html#contact" class="ml-4 px-4 py-2 rounded-full bg-accent/10 border border-accent/30 text-accent hover:bg-accent hover:text-white transition-all duration-300 hover:shadow-lg hover:shadow-accent/25 text-xs font-semibold tracking-wide uppercase">
                Hire Me
            </a>
        </div>
        
        <!-- Mobile Menu Button - Animated Hamburger -->
        <button id="mobileMenuBtn" class="md:hidden relative w-10 h-10 flex items-center justify-center group">
            <div class="relative w-6 h-5 flex flex-col justify-between">
                <span class="w-full h-0.5 bg-white transform transition-all duration-300 origin-left group-hover:w-4" id="hamburgerTop"></span>
                <span class="w-full h-0.5 bg-white transition-all duration-300" id="hamburgerMiddle"></span>
                <span class="w-full h-0.5 bg-white transform transition-all duration-300 origin-left group-hover:w-4 group-hover:translate-x-2" id="hamburgerBottom"></span>
            </div>
        </button>
    </div>
</nav>

<!-- Mobile Menu - Full Screen Experience -->
<div id="mobileMenu" class="fixed inset-0 z-40 bg-primary transform translate-x-full transition-transform duration-500 ease-out md:hidden overflow-hidden">
    <!-- Animated Background -->
    <div class="absolute inset-0">
        <div class="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent opacity-0 transition-opacity duration-700" id="menuBg1"></div>
        <div class="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-accent-purple/20 via-transparent to-transparent opacity-0 transition-opacity duration-700 delay-100" id="menuBg2"></div>
    </div>
    
    <!-- Close Button -->
    <button id="mobileMenuClose" class="absolute top-6 right-6 w-12 h-12 flex items-center justify-center text-white/50 hover:text-white transition-colors z-50">
        <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 18L18 6M6 6l12 12"/>
        </svg>
    </button>
    
    <!-- Menu Content -->
    <div class="relative z-10 h-full flex flex-col justify-center px-8">
        <!-- Tagline -->
        <div class="mb-12 opacity-0 transform translate-y-4 transition-all duration-500 delay-200" id="menuTagline">
            <p class="text-accent text-sm font-medium tracking-widest uppercase mb-2">Portfolio 2026</p>
            <p class="text-gray-500 text-xs">Backend Engineer & Educator</p>
        </div>
        
        <!-- Navigation Links -->
        <nav class="space-y-2">
            ${[
                { href: 'index.html', text: 'Home', sub: 'Where it all begins', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
                { href: 'projects.html', text: 'Projects', sub: 'Code that ships', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
                { href: 'youtube.html', text: 'YouTube', sub: '10K+ students taught', icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' },
                { href: 'blogs.html', text: 'Blog', sub: 'Thoughts on code', icon: 'M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z' }
            ].map((item, idx) => `
                <a href="${item.href}" class="mobile-nav-link group flex items-center gap-4 py-4 opacity-0 transform translate-x-8 transition-all duration-500" style="transition-delay: ${300 + idx * 100}ms">
                    <div class="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-accent/20 group-hover:border-accent/30 transition-all duration-300">
                        <svg class="w-6 h-6 text-gray-400 group-hover:text-accent transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="${item.icon}"/>
                        </svg>
                    </div>
                    <div>
                        <span class="block text-3xl font-display font-bold text-white group-hover:text-accent transition-colors transform group-hover:translate-x-2 duration-300">${item.text}</span>
                        <span class="text-sm text-gray-500 group-hover:text-gray-400 transition-colors">${item.sub}</span>
                    </div>
                </a>
            `).join('')}
        </nav>
        
        <!-- Footer Info -->
        <div class="mt-12 pt-8 border-t border-white/10 opacity-0 transform translate-y-4 transition-all duration-500 delay-700" id="menuFooter">
            <div class="flex items-center gap-4">
                <div class="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-purple flex items-center justify-center text-sm font-bold">MTG</div>
                <div>
                    <p class="text-white font-medium">Mohammed Talaat Ghazy</p>
                    <p class="text-xs text-gray-500">Cairo, Egypt • Available for work</p>
                </div>
            </div>
            <div class="mt-4 flex gap-4">
                <a href="https://github.com" class="text-gray-500 hover:text-white transition-colors">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                </a>
                <a href="https://linkedin.com" class="text-gray-500 hover:text-white transition-colors">
                    <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </a>
            </div>
        </div>
    </div>
</div>`;
    },

    // Initialize everything
    init() {
        const headerEl = document.getElementById('header');
        if (headerEl) {
            headerEl.innerHTML = this.Header();
            this.initMobileMenu();
            this.initNavScroll();
        }
    },

    initMobileMenu() {
        const btn = document.getElementById('mobileMenuBtn');
        const menu = document.getElementById('mobileMenu');
        const closeBtn = document.getElementById('mobileMenuClose');
        const hamburgerTop = document.getElementById('hamburgerTop');
        const hamburgerMiddle = document.getElementById('hamburgerMiddle');
        const hamburgerBottom = document.getElementById('hamburgerBottom');
        
        let isOpen = false;
        
        const openMenu = () => {
            isOpen = true;
            menu.classList.remove('translate-x-full');
            
            // Animate hamburger to X
            hamburgerTop.classList.add('rotate-45', 'translate-x-1', '-translate-y-0.5');
            hamburgerMiddle.classList.add('opacity-0', 'scale-0');
            hamburgerBottom.classList.add('-rotate-45', 'translate-x-1', 'translate-y-0.5');
            
            // Animate backgrounds
            setTimeout(() => {
                document.getElementById('menuBg1').classList.remove('opacity-0');
                document.getElementById('menuBg2').classList.remove('opacity-0');
            }, 100);
            
            // Animate content
            setTimeout(() => {
                document.getElementById('menuTagline').classList.remove('opacity-0', 'translate-y-4');
                document.querySelectorAll('.mobile-nav-link').forEach(el => {
                    el.classList.remove('opacity-0', 'translate-x-8');
                });
                document.getElementById('menuFooter').classList.remove('opacity-0', 'translate-y-4');
            }, 200);
            
            document.body.style.overflow = 'hidden';
        };
        
        const closeMenu = () => {
            isOpen = false;
            menu.classList.add('translate-x-full');
            
            // Reset hamburger
            hamburgerTop.classList.remove('rotate-45', 'translate-x-1', '-translate-y-0.5');
            hamburgerMiddle.classList.remove('opacity-0', 'scale-0');
            hamburgerBottom.classList.remove('-rotate-45', 'translate-x-1', 'translate-y-0.5');
            
            // Reset backgrounds
            document.getElementById('menuBg1').classList.add('opacity-0');
            document.getElementById('menuBg2').classList.add('opacity-0');
            
            // Reset content
            document.getElementById('menuTagline').classList.add('opacity-0', 'translate-y-4');
            document.querySelectorAll('.mobile-nav-link').forEach(el => {
                el.classList.add('opacity-0', 'translate-x-8');
            });
            document.getElementById('menuFooter').classList.add('opacity-0', 'translate-y-4');
            
            document.body.style.overflow = '';
        };
        
        if (btn) btn.addEventListener('click', () => isOpen ? closeMenu() : openMenu());
        if (closeBtn) closeBtn.addEventListener('click', closeMenu);
        
        // Close on link click
        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                setTimeout(closeMenu, 150);
            });
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && isOpen) closeMenu();
        });
    },

    initNavScroll() {
        let lastScroll = 0;
        const nav = document.getElementById('mainNav');
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            // Add shadow on scroll
            if (currentScroll > 50) {
                nav.classList.add('shadow-lg', 'shadow-black/20');
            } else {
                nav.classList.remove('shadow-lg', 'shadow-black/20');
            }
            
            lastScroll = currentScroll;
        });
    }
};

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Components.init());
} else {
    Components.init();
}
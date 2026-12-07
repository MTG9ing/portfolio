// Footer Component for Mohammed Talaat Ghazy Portfolio
// Last updated: 2026-03-25

const Footer = {
    // Configuration
    config: {
        name: 'Mohammed Talaat Ghazy',
        tagline: 'Backend Engineer & Educator',
        location: 'Cairo, Egypt',
        email: 'officialmohammedtalaat@gmail.com',
        socials: {
            github: 'https://github.com/mtg9ing',
            linkedin: 'https://linkedin.com/in/mtg9ing/',
            youtube: 'https://youtube.com/@MTG9ing',
            twitter: 'https://www.tiktok.com/@mtg9ing'
        },
        quickLinks: [
            { href: 'index.html#about', label: 'About' },
            { href: 'index.html#skills', label: 'Skills' },
            { href: 'index.html#experience', label: 'Experience' },
            { href: 'index.html#contact', label: 'Contact' },
            { href: 'projects.html', label: 'Projects' },
            { href: 'youtube.html', label: 'YouTube' },
            { href: 'blogs.html', label: 'Blog' }
        ]
    },

    // Render the footer
    render() {
        return `
        <footer class="relative bg-slate-900 border-t border-white/10 overflow-hidden">
            <!-- Background Effects -->
            <div class="absolute inset-0 pointer-events-none">
                <div class="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl"></div>
                <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>
            </div>

            <!-- Message Section -->
            <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div class="grid lg:grid-cols-2 gap-12 items-center">
                    
                    <!-- Left: CTA Text -->
                    <div class="space-y-6">
                        <h3 class="text-3xl md:text-4xl font-display font-bold text-white leading-tight">
                            Got something to say?<br>
                            <span class="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
                                I'd love to hear it.
                            </span>
                        </h3>
                        <p class="text-gray-400 text-lg max-w-md">
                            Whether it's feedback, a collaboration idea, or just want to say "love the content" — drop a message below.
                        </p>
                        
                        <!-- Stats -->
                        <div class="flex gap-8 pt-4">
                            <div>
                                <div class="text-2xl font-bold text-white">1.3K</div>
                                <div class="text-sm text-gray-500">Subscribers</div>
                            </div>
                            <div>
                                <div class="text-2xl font-bold text-white">8</div>
                                <div class="text-sm text-gray-500">Years Coding</div>
                            </div>
                            <div>
                                <div class="text-2xl font-bold text-white">65</div>
                                <div class="text-sm text-gray-500">Volunteers Led</div>
                            </div>
                        </div>
                    </div>

                    <!-- Right: Message Form -->
                    <div class="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8">
                        <form id="footerMessageForm" class="space-y-4">
                            <div class="grid sm:grid-cols-2 gap-4">
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-gray-300">Name</label>
                                    <input 
                                        type="text" 
                                        name="name" 
                                        required
                                        placeholder="John Doe"
                                        class="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                                    >
                                </div>
                                <div class="space-y-2">
                                    <label class="text-sm font-medium text-gray-300">Email</label>
                                    <input 
                                        type="email" 
                                        name="email" 
                                        required
                                        placeholder="john@example.com"
                                        class="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                                    >
                                </div>
                            </div>
                            
                            <div class="space-y-2">
                                <label class="text-sm font-medium text-gray-300">Message</label>
                                <textarea 
                                    name="message" 
                                    rows="3" 
                                    required
                                    placeholder="Love your content! 🔥"
                                    class="w-full px-4 py-3 bg-slate-800/50 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all resize-none"
                                ></textarea>
                            </div>

                            <!-- Quick Reactions -->
                            <div class="flex flex-wrap gap-2">
                                <button type="button" class="quick-reaction px-3 py-1.5 text-sm bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 rounded-full text-gray-400 hover:text-cyan-400 transition-all" data-text="Love your work! ❤️">
                                    ❤️ Love it
                                </button>
                                <button type="button" class="quick-reaction px-3 py-1.5 text-sm bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 rounded-full text-gray-400 hover:text-cyan-400 transition-all" data-text="Amazing content! 🚀">
                                    🚀 Amazing
                                </button>
                                <button type="button" class="quick-reaction px-3 py-1.5 text-sm bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 rounded-full text-gray-400 hover:text-cyan-400 transition-all" data-text="Keep it up! 💪">
                                    💪 Keep it up
                                </button>
                                <button type="button" class="quick-reaction px-3 py-1.5 text-sm bg-white/5 hover:bg-white/10 border border-white/10 hover:border-cyan-500/30 rounded-full text-gray-400 hover:text-cyan-400 transition-all" data-text="Thank you! 🙏">
                                    🙏 Thanks
                                </button>
                            </div>

                            <button 
                                type="submit" 
                                id="submitMessage"
                                class="w-full py-3 px-6 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold rounded-xl transition-all duration-300 transform hover:scale-[1.02] hover:shadow-lg hover:shadow-cyan-500/25 flex items-center justify-center gap-2 group"
                            >
                                <span>Send Message</span>
                                <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                                </svg>
                            </button>

                            <!-- Success Message -->
                            <div id="formSuccess" class="hidden text-center py-4">
                                <div class="inline-flex items-center gap-2 text-cyan-400">
                                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                                    </svg>
                                    <span class="font-medium">Message sent! Thanks for reaching out.</span>
                                </div>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <!-- Main Footer Content -->
            <div class="relative border-t border-white/10 bg-slate-950/50">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div class="grid md:grid-cols-4 gap-8">
                        
                        <!-- Brand -->
                        <div class="md:col-span-1 space-y-4">
                            <div class="flex items-center gap-3">
                                <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center overflow-hidden ring-2 ring-white/10">
                                    <img src="me.jpg" alt="MTG" class="w-full h-full object-cover">
                                </div>
                                <div>
                                    <div class="font-display font-bold text-white">MTG</div>
                                    <div class="text-xs text-gray-500">${this.config.tagline}</div>
                                </div>
                            </div>
                            <p class="text-sm text-gray-400 leading-relaxed">
                                Building digital experiences that matter. Teaching the next generation of developers.
                            </p>
                            <div class="flex gap-3">
                                ${this.renderSocialLinks()}
                            </div>
                        </div>

                        <!-- Quick Links -->
                        <div>
                            <h4 class="font-semibold text-white mb-4">Navigate</h4>
                            <ul class="space-y-2">
                                ${this.config.quickLinks.slice(0, 4).map(link => `
                                    <li>
                                        <a href="${link.href}" class="text-sm text-gray-400 hover:text-cyan-400 transition-colors inline-flex items-center gap-1 group">
                                            <span>${link.label}</span>
                                            <svg class="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                                            </svg>
                                        </a>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>

                        <!-- Resources -->
                        <div>
                            <h4 class="font-semibold text-white mb-4">Content</h4>
                            <ul class="space-y-2">
                                ${this.config.quickLinks.slice(4).map(link => `
                                    <li>
                                        <a href="${link.href}" class="text-sm text-gray-400 hover:text-cyan-400 transition-colors inline-flex items-center gap-1 group">
                                            <span>${link.label}</span>
                                            <svg class="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                                            </svg>
                                        </a>
                                    </li>
                                `).join('')}
                            </ul>
                        </div>

                        <!-- Contact -->
                        <div>
                            <h4 class="font-semibold text-white mb-4">Get in Touch</h4>
                            <ul class="space-y-3 text-sm text-gray-400">
                                <li class="flex items-center gap-2">
                                    <svg class="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                                    </svg>
                                    ${this.config.location}
                                </li>
                                <li class="flex items-center gap-2">
                                    <svg class="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                    </svg>
                                    <a href="mailto:${this.config.email}" class="hover:text-cyan-400 transition-colors">${this.config.email}</a>
                                </li>
                                <li class="flex items-center gap-2">
                                    <svg class="w-4 h-4 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                    </svg>
                                    <span class="text-green-400">Available for work</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Bottom Bar -->
            <div class="relative border-t border-white/10 bg-slate-950">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div class="text-sm text-gray-500">
                        © ${new Date().getFullYear()} ${this.config.name}. All rights reserved.
                    </div>
                    <div class="flex items-center gap-2 text-sm text-gray-500">
                        <span>Built with</span>
                        <svg class="w-4 h-4 text-red-500 animate-pulse" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                        </svg>
                        <span>and</span>
                        <svg class="w-4 h-4 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"/>
                        </svg>
                        <span>in Cairo</span>
                    </div>
                </div>
            </div>
        </footer>`;
    },

    // Render social links
    renderSocialLinks() {
        const icons = {
            github: `<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>`,
            linkedin: `<path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>`,
            youtube: `<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>`,
            twitter: `<path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>`
        };

        return Object.entries(this.config.socials).map(([platform, url]) => `
            <a href="${url}" target="_blank" rel="noopener noreferrer" 
               class="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-cyan-500/20 hover:border-cyan-500/30 transition-all duration-300 group">
                <svg class="w-4 h-4 transform group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
                    ${icons[platform]}
                </svg>
            </a>
        `).join('');
    },

    // Initialize footer functionality
    init() {
        this.inject();
        this.initForm();
    },

    // Inject footer into DOM
    inject() {
        const footerContainer = document.getElementById('footer');
        if (footerContainer) {
            footerContainer.innerHTML = this.render();
        }
    },

    // Initialize form functionality
    // Replace the entire initForm method with this:

    initForm() {
        const form = document.getElementById('footerMessageForm');
        if (!form) return;
        
        const quickReactions = document.querySelectorAll('.quick-reaction');
        const messageInput = form.querySelector('textarea[name="message"]');
        const submitBtn = document.getElementById('submitMessage');
        const successMsg = document.getElementById('formSuccess');
        
        // EmailJS configuration - REPLACE WITH YOUR IDs
        const EMAILJS_SERVICE_ID = 'service_cw53p48';
        const EMAILJS_TEMPLATE_ID = 'template_fi5ciwl';
        const EMAILJS_PUBLIC_KEY = 'gn4asmkKC0nwv4JQT';

        // Load EmailJS SDK
        if (!window.emailjs) {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
            script.onload = () => {
                window.emailjs.init(EMAILJS_PUBLIC_KEY);
            };
            document.head.appendChild(script);
        }

        // Quick reaction buttons
        quickReactions.forEach(btn => {
            btn.addEventListener('click', () => {
                const text = btn.dataset.text;
                if (messageInput) {
                    messageInput.value = text;
                    messageInput.focus();
                }
                quickReactions.forEach(b => b.classList.remove('bg-cyan-500/20', 'border-cyan-500/50', 'text-cyan-400'));
                btn.classList.add('bg-cyan-500/20', 'border-cyan-500/50', 'text-cyan-400');
            });
        });

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            if (!window.emailjs) {
                alert('Loading... please try again in a moment');
                return;
            }
            
            const existingError = form.querySelector('.form-error');
            if (existingError) existingError.remove();
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = `
                <svg class="animate-spin w-5 h-5" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>Sending...</span>
            `;

            try {
                const formData = new FormData(form);
                
                await window.emailjs.send(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    {
                        name: formData.get('name'),
                        email: formData.get('email'),
                        message: formData.get('message'),
                        page: window.location.href
                    }
                );

                form.style.display = 'none';
                successMsg.classList.remove('hidden');
                
                setTimeout(() => {
                    form.reset();
                    form.style.display = 'block';
                    successMsg.classList.add('hidden');
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = `
                        <span>Send Message</span>
                        <svg class="w-5 h-5 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
                        </svg>
                    `;
                    quickReactions.forEach(b => b.classList.remove('bg-cyan-500/20', 'border-cyan-500/50', 'text-cyan-400'));
                }, 5000);
                
            } catch (error) {
                console.error('EmailJS error:', error);
                
                submitBtn.disabled = false;
                submitBtn.innerHTML = `
                    <span>Try Again</span>
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
                    </svg>
                `;
                
                const errorDiv = document.createElement('div');
                errorDiv.className = 'form-error text-red-400 text-sm text-center mt-3 flex items-center justify-center gap-2';
                errorDiv.innerHTML = `
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                    <span>Failed to send. Please email me directly.</span>
                `;
                form.appendChild(errorDiv);
            }
        });
    }
};

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Footer.init());
} else {
    Footer.init();
}

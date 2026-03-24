/* ============================================
   VAISHNAVI JENEKAR — ADVANCED PORTFOLIO JS
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. THREE.JS — 3D BACKGROUND
    ========================================= */
    (function initThreeJS() {
        const canvas = document.getElementById('bg-canvas');
        if (!canvas || typeof THREE === 'undefined') return;

        const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.setSize(window.innerWidth, window.innerHeight);

        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
        camera.position.set(0, 0, 30);

        const geometries = [
            new THREE.IcosahedronGeometry(1.2, 0),
            new THREE.OctahedronGeometry(1.0, 0),
            new THREE.TetrahedronGeometry(1.1, 0),
            new THREE.TorusGeometry(0.8, 0.25, 6, 8),
        ];
        const mats = [
            new THREE.MeshBasicMaterial({ color: 0x6366f1, wireframe: true, transparent: true, opacity: 0.35 }),
            new THREE.MeshBasicMaterial({ color: 0x22c55e, wireframe: true, transparent: true, opacity: 0.25 }),
            new THREE.MeshBasicMaterial({ color: 0x818cf8, wireframe: true, transparent: true, opacity: 0.2 }),
        ];

        const shapes = [];
        for (let i = 0; i < 22; i++) {
            const mesh = new THREE.Mesh(
                geometries[i % geometries.length].clone(),
                mats[i % mats.length]
            );
            mesh.position.set(
                (Math.random() - 0.5) * 70,
                (Math.random() - 0.5) * 50,
                (Math.random() - 0.5) * 40
            );
            const s = 0.5 + Math.random() * 1.8;
            mesh.scale.setScalar(s);
            mesh.userData = {
                rotX: (Math.random() - 0.5) * 0.008,
                rotY: (Math.random() - 0.5) * 0.010,
                floatSpeed: 0.3 + Math.random() * 0.7,
                origY: mesh.position.y,
                phase: Math.random() * Math.PI * 2
            };
            scene.add(mesh);
            shapes.push(mesh);
        }

        let mouseX = 0, mouseY = 0;
        document.addEventListener('mousemove', e => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
        });

        let clock = 0;
        (function animate() {
            requestAnimationFrame(animate);
            clock += 0.01;
            shapes.forEach(m => {
                m.rotation.x += m.userData.rotX;
                m.rotation.y += m.userData.rotY;
                m.position.y = m.userData.origY + Math.sin(clock * m.userData.floatSpeed + m.userData.phase) * 2;
            });
            camera.position.x += (mouseX * 3 - camera.position.x) * 0.025;
            camera.position.y += (mouseY * 2 - camera.position.y) * 0.025;
            camera.lookAt(scene.position);
            renderer.render(scene, camera);
        })();

        window.addEventListener('resize', () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        });
    })();

    /* =========================================
       2. LOADER
    ========================================= */
    const loader = document.getElementById('loader');
    const loaderBar = document.getElementById('loaderBar');
    const loaderText = document.getElementById('loaderText');
    const loadingMessages = ['Initializing Systems...', 'Loading AI Core...', 'Rendering 3D Engine...', 'Almost Ready...'];
    let progress = 0;

    const loaderInterval = setInterval(() => {
        progress += Math.random() * 18 + 8;
        if (progress >= 100) { progress = 100; clearInterval(loaderInterval); }
        if (loaderBar) loaderBar.style.width = progress + '%';
        const idx = Math.min(Math.floor((progress / 100) * loadingMessages.length), loadingMessages.length - 1);
        if (loaderText) loaderText.textContent = loadingMessages[idx];

        if (progress >= 100) {
            setTimeout(() => {
                gsap.to(loader, {
                    opacity: 0, duration: 0.7, ease: 'power2.inOut',
                    onComplete: () => {
                        loader.style.display = 'none';
                        // init things that need visible DOM
                        new Typed('.typed-text', {
                            strings: ['AI Enthusiast', 'ML Developer', 'Future Tech Founder', 'Creative Problem Solver'],
                            typeSpeed: 55, backSpeed: 35, backDelay: 1800, loop: true, smartBackspace: true
                        });
                        initCounters();
                        // auto-open chatbot after 5s from site ready
                        setTimeout(() => {
                            const w = document.getElementById('chatbotWidget');
                            if (w && !w.classList.contains('open')) w.classList.add('open');
                        }, 5000);
                    }
                });
            }, 250);
        }
    }, 75);

    /* =========================================
       3. AOS — init immediately so data-aos works
    ========================================= */
    AOS.init({ duration: 750, once: true, offset: 60, easing: 'ease-out-cubic' });

    /* =========================================
       3b. AI TERMINAL TYPEWRITER
    ========================================= */
    (function initTerminal() {
        const body = document.getElementById('terminalBody');
        if (!body) return;

        const lines = [
            { html: '<span class="t-comment"># Vaishnavi Jenekar — AI Developer</span>' },
            { html: '' },
            { html: '<span class="t-purple">import</span> <span class="t-blue">tensorflow</span> <span class="t-purple">as</span> <span class="t-blue">tf</span>' },
            { html: '<span class="t-purple">import</span> <span class="t-blue">numpy</span> <span class="t-purple">as</span> <span class="t-blue">np</span>' },
            { html: '' },
            { html: '<span class="t-purple">class</span> <span class="t-yellow">AIPortfolio</span>:' },
            { html: '  <span class="t-purple">def</span> <span class="t-green">__init__</span>(self):' },
            { html: '    self.name  = <span class="t-green">"Vaishnavi Jenekar"</span>' },
            { html: '    self.role  = <span class="t-green">"AI Developer"</span>' },
            { html: '    self.stack = <span class="t-green">["Python","ML","OpenCV"]</span>' },
            { html: '' },
            { html: '  <span class="t-purple">def</span> <span class="t-green">build</span>(self):' },
            { html: '    <span class="t-purple">return</span> self.name + <span class="t-green">" 🚀"</span>' },
        ];

        let li = 0;         // line index
        let ci = 0;         // char index within raw text
        let charDelay = 28; // ms per character

        // strip html tags to count real characters
        function stripTags(h) { return h.replace(/<[^>]*>/g, ''); }

        function renderLine(lineIdx, charCount) {
            const h = lines[lineIdx].html;
            const raw = stripTags(h);
            if (!h) return '<span class="t-line">&nbsp;</span>';
            // reveal `charCount` visible characters preserving html spans
            let visible = 0, out = '', inTag = false;
            for (let i = 0; i < h.length; i++) {
                if (h[i] === '<') { inTag = true; }
                if (inTag) { out += h[i]; if (h[i] === '>') inTag = false; continue; }
                if (visible < charCount) { out += h[i]; visible++; }
                else break;
            }
            return '<span class="t-line">' + out + '</span>';
        }

        function tick() {
            if (li >= lines.length) {
                // All done — blink cursor on last line
                rebuildDOM(true);
                return;
            }
            const raw = stripTags(lines[li].html);
            ci++;
            rebuildDOM(false);
            if (ci >= raw.length + 1) {
                // move to next line
                li++;
                ci = 0;
                setTimeout(tick, raw.length === 0 ? 80 : 120);
            } else {
                setTimeout(tick, charDelay);
            }
        }

        function rebuildDOM(done) {
            let html = '';
            for (let i = 0; i < li; i++) {
                html += renderLine(i, Infinity);
            }
            if (!done && li < lines.length) {
                html += renderLine(li, ci);
                html += '<span class="t-cursor"></span>';
            } else if (done) {
                html += renderLine(lines.length - 1, Infinity);
                html += '<span class="t-cursor"></span>';
            }
            body.innerHTML = html;
        }

        // Start after a short delay so it fires after loader
        setTimeout(tick, 1800);
    })();

    /* =========================================
       4. THEME TOGGLE
    ========================================= */
    const themeBtn = document.getElementById('theme-toggle');
    // Light is default — only override if user previously saved 'dark'
    let isLight = localStorage.getItem('theme') !== 'dark';
    if (!isLight) {
        document.body.classList.remove('light-mode');
        themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        document.body.classList.add('light-mode');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        isLight = document.body.classList.contains('light-mode');
        themeBtn.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });

    /* =========================================
       5. CUSTOM CURSOR
    ========================================= */
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursorFollower');
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (!isTouch) {
        let mx = 0, my = 0, fx = 0, fy = 0;
        document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
        gsap.ticker.add(() => {
            fx += (mx - fx) * 0.14;
            fy += (my - fy) * 0.14;
            cursor.style.left = mx + 'px';
            cursor.style.top = my + 'px';
            follower.style.left = fx + 'px';
            follower.style.top = fy + 'px';
        });
        const hoverTargets = 'a, button, .icon-link, .social-icon, .skill-tag, .project-card, .quick-reply';
        document.querySelectorAll(hoverTargets).forEach(el => {
            el.addEventListener('mouseenter', () => { cursor.classList.add('hidden'); follower.classList.add('hovered'); });
            el.addEventListener('mouseleave', () => { cursor.classList.remove('hidden'); follower.classList.remove('hovered'); });
        });
    } else {
        if (cursor) cursor.style.display = 'none';
        if (follower) follower.style.display = 'none';
    }

    /* =========================================
       6. NAVBAR — SCROLL + MOBILE TOGGLE
    ========================================= */
    const navbar = document.getElementById('navbar');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const scrollProgress = document.getElementById('scrollProgress');
    let menuOpen = false;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        scrollY > 50 ? navbar.classList.add('scrolled') : navbar.classList.remove('scrolled');

        // Scroll progress bar
        if (scrollProgress) {
            const total = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            scrollProgress.style.width = ((scrollY / total) * 100) + '%';
        }

        // Active nav link
        let current = '';
        document.querySelectorAll('section[id]').forEach(sec => {
            if (scrollY >= sec.offsetTop - sec.clientHeight / 3) current = sec.id;
        });
        document.querySelectorAll('.nav-item').forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + current);
        });
    });

    mobileBtn.addEventListener('click', () => {
        menuOpen = !menuOpen;
        navLinks.classList.toggle('active', menuOpen);
        const spans = mobileBtn.querySelectorAll('span');
        if (menuOpen) {
            gsap.to(spans[0], { rotate: 45, y: 7, duration: 0.3 });
            gsap.to(spans[1], { opacity: 0, duration: 0.2 });
            gsap.to(spans[2], { rotate: -45, y: -7, duration: 0.3 });
        } else {
            gsap.to(spans, { rotate: 0, y: 0, opacity: 1, duration: 0.3 });
        }
    });

    document.querySelectorAll('.nav-item').forEach(a => {
        a.addEventListener('click', () => {
            if (menuOpen) {
                menuOpen = false;
                navLinks.classList.remove('active');
                gsap.to(mobileBtn.querySelectorAll('span'), { rotate: 0, y: 0, opacity: 1, duration: 0.3 });
            }
        });
    });

    /* =========================================
       7. MAGNETIC BUTTONS
    ========================================= */
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const r = btn.getBoundingClientRect();
            const x = e.clientX - r.left - r.width / 2;
            const y = e.clientY - r.top - r.height / 2;
            gsap.to(btn, { x: x * 0.25, y: y * 0.25, duration: 0.4, ease: 'power2.out' });
        });
        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
        });
    });

    /* =========================================
       8. ANIMATED COUNTERS
    ========================================= */
    function initCounters() {
        const counters = document.querySelectorAll('.counter');
        if (!counters.length) return;
        let animated = false;
        const obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !animated) {
                    animated = true;
                    counters.forEach(counter => {
                        const target = +counter.dataset.target;
                        const dur = 2000;
                        const stepVal = target / (dur / 16);
                        let cur = 0;
                        const tick = () => {
                            cur = Math.min(cur + stepVal, target);
                            counter.textContent = Math.ceil(cur);
                            if (cur < target) requestAnimationFrame(tick);
                        };
                        tick();
                    });
                }
            });
        }, { threshold: 0.3 });
        const grid = document.querySelector('.metrics-grid');
        if (grid) obs.observe(grid);
    }

    /* =========================================
       9. PROJECT CARDS — VANILLA TILT
    ========================================= */
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll('.project-card'), {
            max: 8, speed: 500, glare: true, 'max-glare': 0.12, scale: 1.02
        });
    }

    /* =========================================
       10. HERO GSAP ENTRANCE
    ========================================= */
    gsap.from('.hero-content > *', {
        y: 40, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', delay: 0.3
    });

    /* =========================================
       11. SKILLS — STAGGER ON HOVER
    ========================================= */
    document.querySelectorAll('.skill-category').forEach(cat => {
        const tags = cat.querySelectorAll('.skill-tag');
        cat.addEventListener('mouseenter', () => {
            gsap.fromTo(tags,
                { y: 4, opacity: 0.7 },
                { y: 0, opacity: 1, stagger: 0.04, duration: 0.25, ease: 'power2.out' }
            );
        });
    });

    /* =========================================
       12. CONTACT FORM — EMAILJS SUBMIT
    ========================================= */
    // ---- EmailJS configuration ----
    // 1. Go to https://www.emailjs.com and sign up (free).
    // 2. Add a Gmail service linked to vaishnavijenekar48@gmail.com.
    // 3. Create an Email Template that uses {{from_name}}, {{from_email}},
    //    {{subject}}, and {{message}} variables.  Set "To Email" to your Gmail.
    // 4. Replace the three placeholder strings below with your real IDs.
    const EMAILJS_PUBLIC_KEY  = 'Tks2GN8pQHLdgrW6o';   // Account > API Keys
    const EMAILJS_SERVICE_ID  = 'service_etvi2nn';   // Email Services
    const EMAILJS_TEMPLATE_ID = 'template_j0l9i5s';  // Email Templates

    if (typeof emailjs !== 'undefined') {
        emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
    }

    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const btn = contactForm.querySelector('.submit-btn');
            const original = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            btn.disabled = true;

            if (typeof emailjs === 'undefined') {
                // EmailJS library not loaded — fallback
                console.warn('EmailJS not loaded.');
                btn.innerHTML = original;
                btn.disabled = false;
                return;
            }

            emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, contactForm)
                .then(() => {
                    btn.innerHTML = original;
                    btn.disabled = false;
                    if (formSuccess) {
                        formSuccess.classList.add('show');
                        setTimeout(() => formSuccess.classList.remove('show'), 5000);
                    }
                    contactForm.reset();
                })
                .catch(err => {
                    console.error('EmailJS error:', err);
                    btn.innerHTML = original;
                    btn.disabled = false;
                    alert('Oops! Something went wrong. Please email me directly at vaishnavijenekar48@gmail.com');
                });
        });
    }

    /* =========================================
       13. TIMELINE — SCROLL REVEAL
    ========================================= */
    const timelineObs = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gsap.fromTo(entry.target,
                    { x: -30, opacity: 0 },
                    { x: 0, opacity: 1, duration: 0.6, ease: 'power2.out' }
                );
                timelineObs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    document.querySelectorAll('.timeline-item').forEach(item => timelineObs.observe(item));

    /* =========================================
       14. ADVANCED AI CHATBOT
    ========================================= */
    const chatbotWidget   = document.getElementById('chatbotWidget');
    const chatToggle      = document.getElementById('chatToggle');
    const chatMinimize    = document.getElementById('chatMinimize');
    const chatMessages    = document.getElementById('chatMessages');
    const chatInputEl     = document.getElementById('chatInput');
    const sendBtnEl       = document.getElementById('sendBtn');
    const quickRepliesEl  = document.getElementById('quickReplies');
    const chatBadge       = document.getElementById('chatBadge');

    if (!chatbotWidget) return;

    // Toggle open/close
    chatToggle.addEventListener('click', () => {
        chatbotWidget.classList.toggle('open');
        if (chatBadge) chatBadge.style.display = 'none';
    });
    if (chatMinimize) {
        chatMinimize.addEventListener('click', e => {
            e.stopPropagation();
            chatbotWidget.classList.remove('open');
        });
    }

    // Knowledge base
    const KB = [
        {
            keys: ['vision', 'goal', 'dream', 'mission', 'future', 'aim'],
            response: "🎯 Vaishnavi's vision is to build innovative, AI-driven solutions that solve real-world problems. She aims to work at the intersection of AI, renewable energy, and software engineering — ultimately becoming a tech entrepreneur who creates meaningful global impact."
        },
        {
            keys: ['project', 'built', 'work', 'application', 'app', 'made'],
            response: "🚀 She has built 5 standout projects:\n\n• AI Data Vault — Privacy-preserving financial AI\n• Gesture Laptop Control — Touchless OS control via OpenCV\n• Advanced Task Manager — Full-stack Firebase app\n• Phonics Tutor — AI-driven reading assistant\n• Bias Detection in News — NLP-powered ML model"
        },
        {
            keys: ['tech', 'skill', 'stack', 'language', 'tool', 'know', 'use', 'technologies'],
            response: "💻 Vaishnavi's technical arsenal:\n\nLanguages: Python, C++, JavaScript, Java\nAI/ML: OpenCV, MediaPipe, Deep Learning\nWeb: HTML, CSS, JavaScript, Firebase\nTools: GitHub, VS Code, Arduino\nConcepts: REST APIs, Cryptography, NLP"
        },
        {
            keys: ['education', 'study', 'college', 'vit', 'university', 'degree', 'course', 'student'],
            response: "🎓 Vaishnavi is pursuing a B.Tech in Computer Science (specialization: Artificial Intelligence) at Vishwakarma Institute of Technology (VIT), Pune — one of India's top engineering institutions."
        },
        {
            keys: ['contact', 'email', 'reach', 'hire', 'collaborate', 'connect', 'touch'],
            response: "📬 You can reach Vaishnavi at:\n\nEmail: vaishnavijenekar48@gmail.com\nLocation: Pune, Maharashtra, India\n\nFeel free to use the Contact form on this site — she'd love to hear from you!"
        },
        {
            keys: ['achievement', 'milestone', 'award', 'hackathon', 'certificate', 'accomplishment', 'won'],
            response: "🏆 Key milestones:\n\n• Participated in Global Hackathons\n• Earned AI & Deep Learning certifications\n• Academic excellence in CS at VIT Pune\n• Built 5+ production-grade AI projects"
        },
        {
            keys: ['ai', 'artificial intelligence', 'machine learning', 'deep learning', 'neural'],
            response: "🤖 AI is Vaishnavi's core passion! She has hands-on experience with Machine Learning, Deep Learning, Computer Vision using OpenCV & MediaPipe, and Natural Language Processing. Her AI Data Vault project uses explainability methods to make AI decisions transparent."
        },
        {
            keys: ['about', 'who', 'introduce', 'yourself', 'tell me'],
            response: "👋 Vaishnavi Jenekar is a passionate CS student at VIT Pune specializing in AI. She's a builder at heart — combining AI, web development, and creative problem-solving to craft real-world solutions. She aspires to be a future tech entrepreneur!"
        },
        {
            keys: ['intern', 'job', 'open', 'available', 'opportunity', 'hire'],
            response: "✅ Yes! Vaishnavi is currently open to internship and collaboration opportunities in AI/ML, web development, and tech startups. Click 'Hire Me' in the navbar or use the contact form!"
        }
    ];

    const defaultResponses = [
        "That's a great question! While my knowledge is focused on Vaishnavi's portfolio, she'd love to answer that directly. Try the contact form! 😊",
        "I'm not sure about that specific topic, but I can tell you about Vaishnavi's projects, skills, education, or vision. What would you like to know?",
        "Interesting! Feel free to ask about Vaishnavi's AI projects, tech stack, education, or how to reach her. 🚀"
    ];
    let defaultIdx = 0;

    function findResponse(text) {
        const lower = text.toLowerCase();
        for (const entry of KB) {
            if (entry.keys.some(k => lower.includes(k))) return entry.response;
        }
        const resp = defaultResponses[defaultIdx % defaultResponses.length];
        defaultIdx++;
        return resp;
    }

    function getTimeStr() {
        return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    function addMessage(text, isUser = false) {
        const group = document.createElement('div');
        group.className = 'message-group ' + (isUser ? 'user-group' : 'bot-group');

        const msg = document.createElement('div');
        msg.className = 'message ' + (isUser ? 'user-message' : 'bot-message');
        // Convert \n to <br>
        msg.innerHTML = '<span>' + text.replace(/\n/g, '<br>') + '</span>';

        const timeEl = document.createElement('span');
        timeEl.className = 'message-time';
        timeEl.textContent = getTimeStr();

        group.appendChild(msg);
        group.appendChild(timeEl);

        // animate in
        group.style.opacity = '0';
        group.style.transform = 'translateY(10px)';
        chatMessages.appendChild(group);
        chatMessages.scrollTop = chatMessages.scrollHeight;

        requestAnimationFrame(() => {
            group.style.transition = 'opacity .3s ease, transform .3s ease';
            group.style.opacity = '1';
            group.style.transform = 'translateY(0)';
        });
    }

    function showTypingDots() {
        const group = document.createElement('div');
        group.id = 'typingGroup';
        group.className = 'message-group bot-group';
        const indicator = document.createElement('div');
        indicator.className = 'typing-indicator';
        indicator.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
        group.appendChild(indicator);
        chatMessages.appendChild(group);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function removeTypingDots() {
        const el = document.getElementById('typingGroup');
        if (el) el.remove();
    }

    function processUserMessage(text) {
        if (!text.trim()) return;
        addMessage(text, true);
        // Hide quick replies after first user message
        if (quickRepliesEl) quickRepliesEl.style.display = 'none';
        showTypingDots();
        const delay = 900 + Math.random() * 600;
        setTimeout(() => {
            removeTypingDots();
            addMessage(findResponse(text));
        }, delay);
    }

    // Send button
    sendBtnEl.addEventListener('click', () => {
        const val = chatInputEl.value.trim();
        if (val) { chatInputEl.value = ''; processUserMessage(val); }
    });

    // Enter key
    chatInputEl.addEventListener('keypress', e => {
        if (e.key === 'Enter') {
            const val = chatInputEl.value.trim();
            if (val) { chatInputEl.value = ''; processUserMessage(val); }
        }
    });

    // Quick replies — strip leading emoji/spaces
    document.querySelectorAll('.quick-reply').forEach(btn => {
        btn.addEventListener('click', () => {
            // Strip emoji and non-letter prefix chars
            const rawText = btn.textContent.trim();
            const match = rawText.match(/[\w\s'?!-]+$/);
            const cleanText = match ? match[0].trim() : rawText;
            processUserMessage(cleanText);
            btn.style.display = 'none'; // hide clicked quick reply
        });
    });

});

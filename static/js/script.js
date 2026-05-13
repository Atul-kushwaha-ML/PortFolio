
// ==========================================
// DATABASE (localStorage-based SQLite simulation)
// ==========================================
const DB = {
    get(key) { try { return JSON.parse(localStorage.getItem('arjun_' + key)) } catch { return null } },
    set(key, val) { localStorage.setItem('arjun_' + key, JSON.stringify(val)) },
    remove(key) { localStorage.removeItem('arjun_' + key) }
};

// Initialize default data
function initDB() {
    if (!DB.get('initialized')) {
        DB.set('users', [{ id: 1, name: 'Admin', email: 'admin@arjun.ml', password: hashPassword('admin123'), role: 'admin' }]);
        DB.set('projects', [
            { id: 1, title: 'NeuroVision: Real-Time Object Detection', desc: 'Built a YOLOv8-based real-time detection system optimized for edge devices. Achieves 45 FPS on Jetson Nano with custom pruning and quantization pipeline.', tech: 'Python,PyTorch,ONNX,TensorRT,OpenCV', cat: 'cv', github: '#', demo: '#', emoji: '👁', img: '' },
            { id: 2, title: 'LangBridge: Multilingual NLP Pipeline', desc: 'End-to-end NLP pipeline supporting 14 Indian languages for sentiment analysis, NER, and text classification using fine-tuned mBERT and IndicBERT models.', tech: 'Python,HuggingFace,Flask,Redis,PostgreSQL', cat: 'nlp', github: '#', demo: '#', emoji: '🌐', img: '' },
            { id: 3, title: 'ArtForge: AI Image Generator', desc: 'Stable Diffusion-based image generation platform with LoRA fine-tuning, img2img, inpainting, and a custom prompt engineering interface. Serves 5K+ users.', tech: 'Python,PyTorch,Diffusers,FastAPI,React', cat: 'genai', github: '#', demo: '#', emoji: '🎨', img: '' },
            { id: 4, title: 'DocuMind: RAG Knowledge Base', desc: 'Enterprise RAG system using LangChain + ChromaDB for intelligent document Q&A. Supports PDF, DOCX, and web scraping with citation tracking.', tech: 'Python,LangChain,ChromaDB,OpenAI,FastAPI', cat: 'genai', github: '#', demo: '#', emoji: '📚', img: '' },
            { id: 5, title: 'MLFlow Pipeline Orchestrator', desc: 'Custom MLOps platform for experiment tracking, model versioning, automated training pipelines, and A/B testing deployment with Docker-based serving.', tech: 'Python,MLflow,Docker,Kubernetes,Airflow', cat: 'mlops', github: '#', demo: '#', emoji: '⚙️', img: '' },
            { id: 6, title: 'MedScan: Medical Image Segmentation', desc: 'U-Net variant with attention gates for automated tumor segmentation in MRI scans. Achieved 94.2% Dice score on BraTS 2024 benchmark dataset.', tech: 'Python,TensorFlow,OpenCV,MONAI,Flask', cat: 'cv', github: '#', demo: '#', emoji: '🏥', img: '' }
        ]);
        DB.set('about', {
            bio1: "I'm Arjun Mehta, an AI/ML Engineer based in Bangalore, India, with 4+ years of experience designing and deploying scalable machine learning systems. My expertise spans deep learning, computer vision, NLP, and generative AI.",
            bio2: "Currently working at a leading AI startup where I architect end-to-end ML pipelines and build products powered by large language models. My work focuses on bridging the gap between research and production.",
            bio3: "I've contributed to 12 published research papers and actively participate in the open-source AI community. When I'm not training models, you'll find me mentoring aspiring ML engineers or exploring the latest papers on arXiv.",
            location: 'Bangalore, IN', experience: '4+ Years', focus: 'GenAI & CV', degree: 'M.Tech CSE'
        });
        DB.set('initialized', true);
    }
}

// Simple hash (NOT cryptographic — demo only)
function hashPassword(pw) {
    let hash = 0;
    for (let i = 0; i < pw.length; i++) { hash = ((hash << 5) - hash) + pw.charCodeAt(i); hash |= 0; }
    return 'h_' + Math.abs(hash).toString(36);
}

// ==========================================
// PARTICLES
// ==========================================
function initParticles() {
    const canvas = document.getElementById('particles');
    const ctx = canvas.getContext('2d');
    let w, h, particles = [];

    function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() { this.reset(); }
        reset() {
            this.x = Math.random() * w;
            this.y = Math.random() * h;
            this.vx = (Math.random() - 0.5) * 0.3;
            this.vy = (Math.random() - 0.5) * 0.3;
            this.size = Math.random() * 1.5 + 0.5;
            this.alpha = Math.random() * 0.4 + 0.1;
        }
        update() {
            this.x += this.vx;
            this.y += this.vy;
            if (this.x < 0 || this.x > w || this.y < 0 || this.y > h) this.reset();
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(0,229,255,${this.alpha})`;
            ctx.fill();
        }
    }

    const count = Math.min(80, Math.floor(w * h / 15000));
    for (let i = 0; i < count; i++) particles.push(new Particle());

    function animate() {
        ctx.clearRect(0, 0, w, h);
        particles.forEach(p => { p.update(); p.draw(); });
        // Lines
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0,229,255,${0.06 * (1 - dist / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animate);
    }
    animate();
}

// ==========================================
// CURSOR
// ==========================================
function initCursor() {
    if (window.innerWidth < 768) return;
    const cursor = document.getElementById('cursor');
    const dot = document.getElementById('cursorDot');
    let mx = 0, my = 0, cx = 0, cy = 0, dx = 0, dy = 0;

    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

    function animate() {
        cx += (mx - cx) * 0.15;
        cy += (my - cy) * 0.15;
        dx += (mx - dx) * 0.35;
        dy += (my - dy) * 0.35;
        cursor.style.left = cx - 10 + 'px';
        cursor.style.top = cy - 10 + 'px';
        dot.style.left = dx - 3 + 'px';
        dot.style.top = dy - 3 + 'px';
        requestAnimationFrame(animate);
    }
    animate();

    document.querySelectorAll('a, button, .tech-item, .project-card, .filter-btn, .cert-card, .contact-item, input, textarea, select').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
}

// ==========================================
// TYPING EFFECT
// ==========================================
function initTyping() {
    const words = ['Machine Learning', 'Deep Learning', 'Computer Vision', 'Generative AI', 'Natural Language Processing', 'Backend Development'];
    const el = document.getElementById('typingText');
    let wi = 0, ci = 0, deleting = false;

    function type() {
        const word = words[wi];
        if (!deleting) {
            el.textContent = word.substring(0, ci + 1);
            ci++;
            if (ci === word.length) { deleting = true; setTimeout(type, 2000); return; }
            setTimeout(type, 80 + Math.random() * 40);
        } else {
            el.textContent = word.substring(0, ci - 1);
            ci--;
            if (ci === 0) { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 400); return; }
            setTimeout(type, 40);
        }
    }
    type();
}

// ==========================================
// NAVBAR
// ==========================================
function initNavbar() {
    const nav = document.getElementById('navbar');
    const links = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        nav.classList.toggle('scrolled', window.scrollY > 50);

        let current = '';
        sections.forEach(s => {
            if (window.scrollY >= s.offsetTop - 200) current = s.id;
        });
        links.forEach(l => {
            l.classList.toggle('active', l.getAttribute('href') === '#' + current);
        });
    });
}

// ==========================================
// MOBILE NAV
// ==========================================
let mobileOpen = false;
function toggleMobileNav() {
    mobileOpen = !mobileOpen;
    document.getElementById('mobileNav').classList.toggle('open', mobileOpen);
    const spans = document.querySelectorAll('.hamburger span');
    if (mobileOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }
}
function closeMobileNav() { if (mobileOpen) toggleMobileNav(); }

// ==========================================
// SCROLL REVEAL
// ==========================================
function initReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}

// ==========================================
// SKILL BARS
// ==========================================
function initSkillBars() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                    const w = bar.style.getPropertyValue('--w');
                    bar.style.transform = `scaleX(${w})`;
                    bar.classList.add('animate');
                });
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-category').forEach(el => observer.observe(el));
}

// ==========================================
// COUNTER
// ==========================================
function initCounters() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const el = e.target;
                const target = parseInt(el.dataset.count);
                let current = 0;
                const step = Math.max(1, Math.floor(target / 60));
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) { current = target; clearInterval(timer); }
                    el.textContent = current.toLocaleString();
                }, 20);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
}

// ==========================================
// PROJECTS
// ==========================================
function renderProjects(filter = 'all') {
    const projects = DB.get('projects') || [];
    const grid = document.getElementById('projectsGrid');
    const filtered = filter === 'all' ? projects : projects.filter(p => p.cat === filter);

    grid.innerHTML = filtered.map(p => `
<div class="project-card reveal visible" data-cat="${p.cat}">
<div class="project-img"><span class="placeholder-icon">${p.emoji || '🤖'}</span></div>
<div class="project-content">
<div class="project-tags">${p.tech.split(',').map(t => `<span class="project-tag">${t.trim()}</span>`).join('')}</div>
<h3>${p.title}</h3>
<p>${p.desc}</p>
<div class="project-links">
    <a href="javascript:void(0)" class="btn btn-ghost"><span>GitHub</span></a>
    <a href="javascript:void(0)" class="btn btn-primary"><span>Live Demo</span></a>
</div>
</div>
</div>
`).join('');
}

function initFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderProjects(btn.dataset.filter);
        });
    });
}

// ==========================================
// CONTACT FORM
// ==========================================
function handleContact(e) {
    e.preventDefault();
    showToast('✓ Message sent successfully!');
    e.target.reset();
}

// ==========================================
// AUTH SYSTEM
// ==========================================
let currentUser = null;

function openAuth(type) {
    document.getElementById('authOverlay').classList.add('open');
    switchAuth(type);
}

function closeAuth() {
    document.getElementById('authOverlay').classList.remove('open');
}

function switchAuth(type) {
    document.getElementById('loginCard').style.display = type === 'login' ? 'block' : 'none';
    document.getElementById('registerCard').style.display = type === 'register' ? 'block' : 'none';
    document.getElementById('resetCard').style.display =
        type === 'reset' ? 'block' : 'none';
}

function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const pass = document.getElementById('loginPass').value;
    const users = DB.get('users') || [];
    const user = users.find(u => u.email === email && u.password === hashPassword(pass));

    if (user) {
        currentUser = user;
        DB.set('session', user);
        closeAuth();
        openDash();
        showToast('✓ Welcome back, ' + user.name + '!');
        updateNavAuth();
    } else {
        showToast('✗ Invalid credentials');
    }
}

function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const pass = document.getElementById('regPass').value;
    const confirm = document.getElementById('regConfirm').value;

    if (pass !== confirm) { showToast('✗ Passwords do not match'); return; }
    if (pass.length < 6) { showToast('✗ Password must be at least 6 characters'); return; }

    const users = DB.get('users') || [];
    if (users.find(u => u.email === email)) { showToast('✗ Email already registered'); return; }

    const newUser = { id: Date.now(), name, email, password: hashPassword(pass), role: 'admin' };
    users.push(newUser);
    DB.set('users', users);
    currentUser = newUser;
    DB.set('session', newUser);
    closeAuth();
    openDash();
    showToast('✓ Account created successfully!');
    updateNavAuth();
}

function handleLogout() {
    currentUser = null;
    DB.remove('session');
    closeDash();
    showToast('✓ Logged out');
    updateNavAuth();
}

function updateNavAuth() {
    const authBtns = document.querySelector('.nav-auth');
    if (currentUser) {
        authBtns.innerHTML = `
<button class="btn btn-ghost" onclick="openDash()">Dashboard</button>
<button class="btn btn-primary" onclick="handleLogout()">Logout</button>
`;
    } else {
        authBtns.innerHTML = `
<button class="btn btn-ghost" onclick="openAuth('login')">Login</button>
<button class="btn btn-primary" onclick="openAuth('register')">Sign Up</button>
`;
    }
}

// ==========================================
// ADMIN DASHBOARD
// ==========================================
function openDash() {
    document.getElementById('dashOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
    renderDashProjects();
    renderDashSkills();
    loadAboutForm();
}

function closeDash() {
    document.getElementById('dashOverlay').classList.remove('open');
    document.body.style.overflow = '';
    renderProjects();
}

// Dash Tabs
document.querySelectorAll('.dash-tab').forEach(tab => {
    tab.addEventListener('click', () => {
        document.querySelectorAll('.dash-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.dash-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.panel).classList.add('active');
    });
});

// Projects CRUD
function renderDashProjects() {
    const projects = DB.get('projects') || [];
    document.getElementById('dashProjectsList').innerHTML = projects.map(p => `
<div class="dash-project-item">
<div>
<h4>${p.emoji || ''} ${p.title}</h4>
<p>${p.tech} · ${p.cat.toUpperCase()}</p>
</div>
<div class="dash-actions">
<button class="edit-btn" onclick="editProject(${p.id})">Edit</button>
<button class="del-btn" onclick="deleteProject(${p.id})">Delete</button>
</div>
</div>
`).join('');
}

function showAddProject() {
    document.getElementById('projectFormWrap').style.display = 'block';
    document.getElementById('projectFormTitle').textContent = 'Add New Project';
    document.getElementById('projEditId').value = '';
    document.getElementById('projTitle').value = '';
    document.getElementById('projDesc').value = '';
    document.getElementById('projTech').value = '';
    document.getElementById('projCat').value = 'cv';
    document.getElementById('projGithub').value = '';
    document.getElementById('projDemo').value = '';
    document.getElementById('projEmoji').value = '🤖';
}

function editProject(id) {
    const projects = DB.get('projects') || [];
    const p = projects.find(x => x.id === id);
    if (!p) return;
    document.getElementById('projectFormWrap').style.display = 'block';
    document.getElementById('projectFormTitle').textContent = 'Edit Project';
    document.getElementById('projEditId').value = p.id;
    document.getElementById('projTitle').value = p.title;
    document.getElementById('projDesc').value = p.desc;
    document.getElementById('projTech').value = p.tech;
    document.getElementById('projCat').value = p.cat;
    document.getElementById('projGithub').value = p.github || '';
    document.getElementById('projDemo').value = p.demo || '';
    document.getElementById('projEmoji').value = p.emoji || '🤖';
}

function hideProjectForm() {
    document.getElementById('projectFormWrap').style.display = 'none';
}

function saveProject(e) {
    e.preventDefault();
    const projects = DB.get('projects') || [];
    const editId = document.getElementById('projEditId').value;
    const data = {
        title: document.getElementById('projTitle').value,
        desc: document.getElementById('projDesc').value,
        tech: document.getElementById('projTech').value,
        cat: document.getElementById('projCat').value,
        github: document.getElementById('projGithub').value,
        demo: document.getElementById('projDemo').value,
        emoji: document.getElementById('projEmoji').value || '🤖',
        img: ''
    };

    if (editId) {
        const idx = projects.findIndex(p => p.id === parseInt(editId));
        if (idx > -1) { projects[idx] = { ...projects[idx], ...data }; }
    } else {
        data.id = Date.now();
        projects.push(data);
    }
    DB.set('projects', projects);
    hideProjectForm();
    renderDashProjects();
    showToast('✓ Project saved!');
}

function deleteProject(id) {
    if (!confirm('Delete this project?')) return;
    let projects = DB.get('projects') || [];
    projects = projects.filter(p => p.id !== id);
    DB.set('projects', projects);
    renderDashProjects();
    showToast('✓ Project deleted');
}

// Skills
function renderDashSkills() {
    const skillEls = document.querySelectorAll('.skill-item');
    let html = '';
    skillEls.forEach((el, i) => {
        const name = el.querySelector('.skill-name').textContent;
        const pct = el.querySelector('.skill-pct').textContent;
        html += `<div class="form-group" style="display:flex;gap:12px;align-items:end">
<div style="flex:1"><label>${name}</label><input type="number" min="0" max="100" value="${parseInt(pct)}" class="dash-skill-input" data-index="${i}"></div>
</div>`;
    });
    document.getElementById('dashSkillsList').innerHTML = html;
}

function saveSkills() {
    const inputs = document.querySelectorAll('.dash-skill-input');
    const skillEls = document.querySelectorAll('.skill-item');
    inputs.forEach((input, i) => {
        if (skillEls[i]) {
            const val = Math.min(100, Math.max(0, parseInt(input.value) || 0));
            skillEls[i].querySelector('.skill-pct').textContent = val + '%';
            const fill = skillEls[i].querySelector('.skill-bar-fill');
            fill.style.setProperty('--w', val / 100);
            if (fill.classList.contains('animate')) fill.style.transform = `scaleX(${val / 100})`;
        }
    });
    showToast('✓ Skills updated!');
}

// About
function loadAboutForm() {
    const about = DB.get('about') || {};
    document.getElementById('aboutBio1').value = about.bio1 || '';
    document.getElementById('aboutBio2').value = about.bio2 || '';
    document.getElementById('aboutBio3').value = about.bio3 || '';
    document.getElementById('aboutLoc').value = about.location || '';
    document.getElementById('aboutExp').value = about.experience || '';
    document.getElementById('aboutFocus').value = about.focus || '';
    document.getElementById('aboutDeg').value = about.degree || '';
}

function saveAbout(e) {
    e.preventDefault();
    const about = {
        bio1: document.getElementById('aboutBio1').value,
        bio2: document.getElementById('aboutBio2').value,
        bio3: document.getElementById('aboutBio3').value,
        location: document.getElementById('aboutLoc').value,
        experience: document.getElementById('aboutExp').value,
        focus: document.getElementById('aboutFocus').value,
        degree: document.getElementById('aboutDeg').value
    };
    DB.set('about', about);

    // Update DOM
    const paras = document.querySelectorAll('.about-text p');
    if (paras[0]) paras[0].innerHTML = about.bio1.replace(/Arjun Mehta/g, '<span class="highlight">Arjun Mehta</span>');
    if (paras[1]) paras[1].textContent = about.bio2;
    if (paras[2]) paras[2].textContent = about.bio3;

    const items = document.querySelectorAll('.about-info-item .value');
    if (items[0]) items[0].textContent = about.location;
    if (items[1]) items[1].textContent = about.experience;
    if (items[2]) items[2].textContent = about.focus;
    if (items[3]) items[3].textContent = about.degree;

    showToast('✓ About section updated!');
}

// ==========================================
// CHATBOT
// ==========================================
function toggleChat() {
    document.getElementById('chatPanel').classList.toggle('open');
}

function sendChat() {
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;

    addChatMsg(msg, 'user');
    input.value = '';

    setTimeout(() => {
        const responses = {
            'skills': "Atul specializes in Python, PyTorch, TensorFlow, and has deep expertise in Computer Vision, NLP, and Generative AI. He also works with Flask,Docker, and Kubernetes.",
            'projects': "Atul has built 25+ projects including NeuroVision (real-time object detection), LangBridge (multilingual NLP), ArtForge (AI image generation), and DocuMind (RAG system). Check out the Projects section!",
            'experience': "He has 4+ years of experience as an ML Engineer, currently at NeuralForge AI. He holds an M.Tech from IIT Hyderabad and has published 12 research papers.",
            'contact': "You can reach Atul at atul@neuralforge.ai or connect on LinkedIn at linkedin.com/in/arjunkushwaha. Or use the contact form below!",
            'hire': "Atul is currently open to interesting opportunities! Feel free to reach out via the contact section or email arjun@neuralforge.ai."
        };

        const lower = msg.toLowerCase();
        let response = "That's a great question! Feel free to explore the portfolio sections for detailed information, or ask me about Arjun's skills, projects, experience, or how to get in touch.";

        for (const [key, val] of Object.entries(responses)) {
            if (lower.includes(key)) { response = val; break; }
        }

        if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
            response = "Hello! 👋 Welcome to Arjun's portfolio. I can tell you about his skills, projects, experience, or how to contact him. What would you like to know?";
        }

        addChatMsg(response, 'bot');
    }, 600 + Math.random() * 800);
}

function addChatMsg(text, type) {
    const container = document.getElementById('chatMessages');
    const div = document.createElement('div');
    div.className = 'chat-msg ' + type;
    div.textContent = text;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
}

// ==========================================
// TOAST
// ==========================================
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.style.transform = 'translateX(-50%) translateY(0)';
    setTimeout(() => { toast.style.transform = 'translateX(-50%) translateY(100px)'; }, 3000);
}

// ==========================================
// UTILITY
// ==========================================
function scrollTo(selector) {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
}

function downloadResume() {
    showToast('↓ Resume download started');
}

// ==========================================
// INIT
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    initDB();

    // Check session
    const session = DB.get('session');
    if (session) { currentUser = session; updateNavAuth(); }

    // Loader
    setTimeout(() => { document.getElementById('loader').classList.add('hidden'); }, 1500);

    initParticles();
    initCursor();
    initTyping();
    initNavbar();
    initReveal();
    initSkillBars();
    initCounters();
    renderProjects();
    initFilters();

    // Re-attach cursor hover after dynamic renders
    setTimeout(() => initCursor(), 2000);
});

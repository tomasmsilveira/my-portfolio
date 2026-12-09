// === HARDCODED DATA ===
const EMAIL_ADDRESS = "hello@tomassilveira.com"; // Replace before deployment

const SKILLS = [
    "Hardware Testing", "C/C++", "Diagnostics", 
    "SCADA", "Simulation", "Lua", 
    "React", "Supabase", "AI", "Full-Stack", "Electronics"
];

const EXPERIENCE = [
    {
        id: "icharging",
        title: "VQ Engineer (Intern)",
        company: "i-charging",
        date: "Sept 2023 — Apr 2024",
        skills: ["hardware testing", "c/c++", "diagnostics", "scada"],
        highlights: [
            "Completed a 400-hour technical internship (FCT) in Quality & Validation.",
            "Performed end-of-line functional and safety checks on commercial DC EV fast chargers at the São Mamede de Infesta facility.",
            "Validated hardware-software integration and executed industrial diagnostics."
        ],
        tags: ["EV Infrastructure", "High-Voltage Safety", "Diagnostics"]
    },
    {
        id: "alboompic",
        title: "Co-founder & Lead Builder",
        company: "Alboompic",
        date: "Present",
        skills: ["react", "supabase", "ai", "full-stack"],
        highlights: [
            "Built a high-tier personalized layflat photobook platform.",
            "Developed an end-to-end full-stack architecture.",
            "Integrated interactive page-turning previews, automated AI photo curation, and a drag-and-drop studio."
        ],
        tags: ["SaaS", "AI Curation", "Frontend Architecture"]
    },
    {
        id: "isep",
        title: "BSc Electrical & Computer Eng",
        company: "ISEP / RTU",
        date: "2024 — 2028",
        skills: ["c/c++", "electronics"],
        highlights: [
            "EQF Level 4 technical qualification background.",
            "Educated in German from age 3 through Grade 9 at Deutsche Schule zu Porto.",
            "Bilingual fluency in Portuguese and German, alongside full professional English."
        ],
        tags: ["Engineering", "Bilingual", "Technical Foundation"]
    }
];

const PROJECTS = [
    {
        id: "ev-diag",
        title: "EV Validation & Diagnostics",
        category: "systems",
        skills: ["hardware testing", "c/c++", "diagnostics"],
        desc: "Industrial end-of-line testing for commercial DC EV fast chargers.",
        meta: "i-charging | 400h Validation",
        details: "Rigorous functional and safety checks on high-power EV systems, ensuring 100% compliance with hardware-software integration protocols.",
        arch: ["DC Charger Hardware Unit", "Diagnostic Logging Node", "Validation Pass/Fail Interface"]
    },
    {
        id: "alboompic-core",
        title: "Alboompic Core Platform",
        category: "fullstack",
        skills: ["react", "supabase", "ai", "full-stack"],
        desc: "High-tier personalized layflat photobook platform with AI curation.",
        meta: "Startup | Co-Founder",
        details: "Designed the full technical stack to handle heavy image processing, AI-driven curation logic, and seamless drag-and-drop user experiences.",
        arch: ["React Frontend Studio", "Supabase Auth & DB", "AI Image Curation Engine"]
    },
    {
        id: "scada-sim",
        title: "Smart Grid SCADA Sim",
        category: "sim",
        skills: ["scada", "simulation", "lua", "ai"],
        desc: "Smart Grid load-shedding and SCADA simulations with real-time NUI.",
        meta: "Personal Project | Real-time",
        details: "Developed a modular NUI/Lua interface for simulating smart grid load shedding, combined with an AI-powered Inbox-to-Calendar autopilot.",
        arch: ["Grid State Simulator", "Lua NUI Interface Node", "AI Autopilot Controller"]
    },
    {
        id: "bt-speaker",
        title: "Custom Bluetooth Enclosure",
        category: "systems",
        skills: ["electronics", "hardware testing"],
        desc: "Designed and built a functional Bluetooth speaker from scratch.",
        meta: "12th Grade Final | Electronics",
        details: "Hands-on experience with electronics assembly, component sourcing, and acoustic enclosure design from raw materials to final product.",
        arch: ["Bluetooth Receiver IC", "Amplifier Circuit", "Acoustic Enclosure"]
    }
];

// === INITIALIZATION ===
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initCanvas();
    initSkills();
    initSpecSheet();
    initProjects();
    initCmdK();

    // Event Listeners
    document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
    document.getElementById('copy-email-btn').addEventListener('click', copyEmail);
});

// === THEME (E-INK INVERT) ===
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.dataset.theme = 'dark';
    }
}

function toggleTheme() {
    const isDark = document.body.dataset.theme === 'dark';
    if (isDark) {
        document.body.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
    } else {
        document.body.dataset.theme = 'dark';
        localStorage.setItem('theme', 'dark');
    }
}

// === CANVAS BACKGROUND ===
function initCanvas() {
    const canvas = document.getElementById('hero-canvas');
    const ctx = canvas.getContext('2d');
    let width, height;
    let mouse = { x: -1000, y: -1000 };

    function resize() {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });
    canvas.addEventListener('mouseleave', () => { mouse.x = -1000; mouse.y = -1000; });

    function draw() {
        ctx.clearRect(0, 0, width, height);
        
        const isDark = document.body.dataset.theme === 'dark';
        const dotColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
        const accentColor = 'rgba(255, 79, 0, 0.8)';
        
        const spacing = 35;
        for (let x = spacing/2; x < width; x += spacing) {
            for (let y = spacing/2; y < height; y += spacing) {
                const dx = mouse.x - x;
                const dy = mouse.y - y;
                const dist = Math.sqrt(dx*dx + dy*dy);
                const maxDist = 200;
                
                let radius = 1;
                let color = dotColor;

                if (dist < maxDist) {
                    const factor = 1 - (dist / maxDist);
                    radius = 1 + factor * 2;
                    color = accentColor;
                    ctx.globalAlpha = factor * 0.5 + 0.2;
                } else {
                    ctx.globalAlpha = 1;
                }
                
                ctx.fillStyle = color;
                ctx.beginPath();
                ctx.arc(x, y, radius, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
    }
    draw();
}

// === CROSS-LINKED SKILL MATRIX ===
let activeSkill = null;

function initSkills() {
    const container = document.getElementById('skill-matrix');
    SKILLS.forEach(skill => {
        const btn = document.createElement('button');
        btn.className = 'skill-badge';
        btn.textContent = skill;
        btn.onclick = () => toggleSkill(skill, btn);
        container.appendChild(btn);
    });
}

function toggleSkill(skill, btnElement) {
    const isSame = activeSkill === skill;
    activeSkill = isSame ? null : skill;
    
    document.querySelectorAll('.skill-badge').forEach(b => b.classList.remove('active'));
    if (!isSame) btnElement.classList.add('active');

    updateHighlights();
}

function updateHighlights() {
    const targets = document.querySelectorAll('.target-node');
    if (!activeSkill) {
        targets.forEach(t => { t.classList.remove('highlighted'); t.classList.remove('dimmed'); });
        return;
    }

    targets.forEach(t => {
        const skills = t.dataset.skills ? t.dataset.skills.toLowerCase().split(',') : [];
        if (skills.includes(activeSkill.toLowerCase())) {
            t.classList.add('highlighted');
            t.classList.remove('dimmed');
        } else {
            t.classList.remove('highlighted');
            t.classList.add('dimmed');
        }
    });
}

// === SPEC SHEET (EXPERIENCE) ===
function initSpecSheet() {
    const list = document.getElementById('spec-list');
    
    EXPERIENCE.forEach((exp, index) => {
        const tab = document.createElement('div');
        tab.className = `spec-tab target-node ${index === 0 ? 'active' : ''}`;
        tab.dataset.skills = exp.skills.join(',');
        tab.innerHTML = `
            <h3>${exp.title}</h3>
            <div class="meta">${exp.company}</div>
        `;
        tab.onclick = () => {
            document.querySelectorAll('.spec-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            renderSpecDetails(exp);
        };
        list.appendChild(tab);
    });

    renderSpecDetails(EXPERIENCE[0]);
}

function renderSpecDetails(exp) {
    const details = document.getElementById('spec-details');
    details.innerHTML = `
        <div class="mono accent-text" style="margin-bottom: 0.5rem;">${exp.date}</div>
        <h3>${exp.title}</h3>
        <h4>Highlights</h4>
        <ul>
            ${exp.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>
        <div class="spec-tags">
            ${exp.tags.map(t => `<span class="spec-tag">${t}</span>`).join('')}
        </div>
    `;
}

// === PROJECT MATRIX & DRAWER ===
const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'systems', label: 'Systems & Energy' },
    { id: 'fullstack', label: 'Full-Stack & AI' },
    { id: 'sim', label: 'Simulation' }
];

function initProjects() {
    const filters = document.getElementById('project-filters');
    CATEGORIES.forEach((cat, index) => {
        const btn = document.createElement('button');
        btn.className = `filter-btn ${index === 0 ? 'active' : ''}`;
        btn.textContent = cat.label;
        btn.onclick = (e) => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            renderProjects(cat.id);
        };
        filters.appendChild(btn);
    });

    renderProjects('all');

    document.getElementById('drawer-overlay').addEventListener('click', closeDrawer);
    document.getElementById('drawer-close').addEventListener('click', closeDrawer);
}

function renderProjects(categoryId) {
    const grid = document.getElementById('project-grid');
    grid.innerHTML = '';
    
    const filtered = categoryId === 'all' 
        ? PROJECTS 
        : PROJECTS.filter(p => p.category === categoryId);
    
    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'project-card target-node';
        card.dataset.skills = p.skills.join(',');
        card.onclick = () => openDrawer(p);
        card.innerHTML = `
            <div class="mono accent-text" style="margin-bottom: 0.5rem;">${p.meta.split(' | ')[1] || 'Project'}</div>
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <div class="mono" style="font-size: 0.75rem; color: var(--fg-muted);">
                [ ${p.skills.slice(0, 3).join(' / ')} ]
            </div>
        `;
        grid.appendChild(card);
    });
    
    updateHighlights();
}

function openDrawer(project) {
    document.getElementById('drawer-meta').textContent = project.meta;
    document.getElementById('drawer-title').textContent = project.title;
    
    let archHtml = '';
    if (project.arch) {
        archHtml = `
            <div class="arch-diagram">
                <div class="mono" style="color: var(--fg-muted); margin-bottom: 1rem; width: 100%; text-align: left;">SYSTEM_ARCHITECTURE</div>
                ${project.arch.map((node, i) => `
                    <div class="arch-node">${node}</div>
                    ${i < project.arch.length - 1 ? `<div class="arch-arrow"></div>` : ''}
                `).join('')}
            </div>
        `;
    }

    document.getElementById('drawer-content').innerHTML = `
        <p style="font-size: 1.1rem; margin-bottom: 2rem;">${project.details}</p>
        <div class="mono" style="margin-bottom: 1rem;">Tech Stack: <span class="accent-text">${project.skills.join(', ')}</span></div>
        ${archHtml}
    `;

    document.getElementById('drawer-overlay').classList.add('active');
    document.getElementById('drawer').classList.add('active');
    document.body.classList.add('no-scroll');
}

function closeDrawer() {
    document.getElementById('drawer-overlay').classList.remove('active');
    document.getElementById('drawer').classList.remove('active');
    document.body.classList.remove('no-scroll');
}

// === COMMAND PALETTE (CMD+K) ===
function initCmdK() {
    const toggleBtn = document.getElementById('cmdk-toggle');
    const overlay = document.getElementById('cmdk-overlay');
    const input = document.getElementById('cmdk-input');
    const list = document.getElementById('cmdk-list');

    const commands = [
        { label: 'Toggle E-Ink Invert (Light/Dark)', action: toggleTheme },
        { label: 'Copy Email Address', action: copyEmail },
        { label: 'Go to Experience', action: () => { window.scrollTo({top: document.getElementById('experience').offsetTop, behavior: 'smooth'}); } },
        { label: 'Go to Projects', action: () => { window.scrollTo({top: document.getElementById('projects').offsetTop, behavior: 'smooth'}); } },
        { label: 'Open LinkedIn Profile', action: () => { window.open('https://www.linkedin.com/in/tom%C3%A1s-silveira-50a9a732a/', '_blank'); } }
    ];

    function renderCmds(query = '') {
        list.innerHTML = '';
        const filtered = commands.filter(c => c.label.toLowerCase().includes(query.toLowerCase()));
        filtered.forEach(c => {
            const li = document.createElement('li');
            li.className = 'cmdk-item';
            li.textContent = c.label;
            li.onclick = () => { closeCmdK(); c.action(); };
            list.appendChild(li);
        });
    }

    function openCmdK() {
        overlay.classList.add('active');
        document.getElementById('cmdk').classList.add('active');
        input.value = '';
        renderCmds();
        input.focus();
    }

    function closeCmdK() {
        overlay.classList.remove('active');
        document.getElementById('cmdk').classList.remove('active');
    }

    toggleBtn.addEventListener('click', openCmdK);
    overlay.addEventListener('click', closeCmdK);
    input.addEventListener('input', (e) => renderCmds(e.target.value));

    document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            openCmdK();
        }
        if (e.key === 'Escape') {
            closeCmdK();
            closeDrawer();
        }
    });
}

// === TOAST & UTILS ===
function showToast(msg) {
    const toast = document.getElementById('toast');
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

function copyEmail() {
    navigator.clipboard.writeText(EMAIL_ADDRESS).then(() => {
        showToast('Email copied to clipboard: ' + EMAIL_ADDRESS);
    }).catch(() => showToast('Failed to copy email.'));
}
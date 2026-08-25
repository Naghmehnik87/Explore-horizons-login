document.addEventListener('DOMContentLoaded', () => {
    createStarfield();
    initCursorTrail();
    initFloatingLabels();
    initPortalSignIn();
    initSecretExplorerMode();
    addSecretHint();
});

function addSecretHint() {
    const hint = document.createElement('span');
    hint.id = 'fa-hint';
    hint.textContent = '🧭 try the keyboard keys...';
    document.body.appendChild(hint);
}


function createStarfield(count = 35) {
    const host = document.querySelector('.background');
    if (!host) return;

    for (let i = 0; i < count; i++) {
        const star = document.createElement('span');
        star.className = 'fa-star';
        star.style.setProperty('--star-top', `${Math.random() * 90}%`);
        star.style.setProperty('--star-left', `${Math.random() * 100}%`);
        star.style.setProperty('--star-size', `${1 + Math.random() * 2}px`);
        star.style.setProperty('--star-duration', `${2 + Math.random() * 3}s`);
        star.style.setProperty('--star-delay', `${Math.random() * 4}s`);
        host.appendChild(star);
    }
}


function initCursorTrail() {
    const sparkleChars = ['✨', '⭐', '💫'];
    let lastSpawn = 0;
    const minGapMs = 45;

    document.addEventListener('mousemove', (e) => {
        const now = performance.now();
        if (now - lastSpawn < minGapMs) return;
        lastSpawn = now;

        const sparkle = document.createElement('span');
        sparkle.className = 'fa-sparkle';
        sparkle.textContent = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
        sparkle.style.left = `${e.clientX}px`;
        sparkle.style.top = `${e.clientY}px`;
        document.body.appendChild(sparkle);

        sparkle.addEventListener('animationend', () => sparkle.remove());
    });
}


function spawnPlane() {
    const plane = document.createElement('i');
    const reverse = Math.random() < 0.5;
    plane.className = `fa-solid fa-plane fa-plane${reverse ? ' reverse' : ''}`;
    plane.style.setProperty('--plane-top', `${5 + Math.random() * 70}%`);
    plane.style.setProperty('--plane-size', `${16 + Math.random() * 14}px`);
    plane.style.setProperty('--plane-duration', `${6 + Math.random() * 4}s`);
    document.body.appendChild(plane);
    plane.addEventListener('animationend', () => plane.remove());
}

function initPlaneDrift() {
    spawnPlane();
    if (Math.random() < 0.5) spawnPlane();
    const nextDelay = 1800 + Math.random() * 2200;
    setTimeout(initPlaneDrift, nextDelay);
}
initPlaneDrift();


function initFloatingLabels() {
    document.querySelectorAll('.floating-label').forEach((label) => {

        const text = label.textContent;
        label.textContent = '';
        text.split('').forEach((char) => {
            const span = document.createElement('span');
            span.className = 'letter';
            span.textContent = char === ' ' ? '\u00A0' : char;
            label.appendChild(span);
        });

        const input = document.getElementById(label.getAttribute('for'));
        if (!input) return;

        const updateFloatState = () => {
            const shouldFloat = document.activeElement === input || input.value.length > 0;
            label.classList.toggle('floated', shouldFloat);
        };

        input.addEventListener('focus', updateFloatState);
        input.addEventListener('blur', updateFloatState);
        input.addEventListener('input', updateFloatState);
    });
}


function showToast(message, duration = 2200) {
    let toast = document.getElementById('fa-toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'fa-toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), duration);
}

function initPortalSignIn() {
    const button = document.querySelector('.button');
    if (!button) return;

    let portal = document.getElementById('fa-portal');
    if (!portal) {
        portal = document.createElement('div');
        portal.id = 'fa-portal';
        document.body.appendChild(portal);
    }

    button.addEventListener('click', (e) => {
        e.preventDefault();

        const rect = button.getBoundingClientRect();
        portal.style.setProperty('--portal-x', `${rect.left + rect.width / 2}px`);
        portal.style.setProperty('--portal-y', `${rect.top + rect.height / 2}px`);

        portal.classList.add('open');
        setTimeout(() => showToast('✨ Portal opening... welcome aboard, explorer! ✨'), 350);

        setTimeout(() => portal.classList.remove('open'), 2200);
    });
}


function initSecretExplorerMode() {
    const sequence = [
        'f', 'e', 'r', 'i', 'x',
    ];
    let progress = 0;

    document.addEventListener('keydown', (e) => {
        const expected = sequence[progress];
        const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;

        if (key === expected) {
            progress++;
            if (progress === sequence.length) {
                progress = 0;
                triggerExplorerBadge();
            }
        } else {
            progress = (key === sequence[0]) ? 1 : 0;
        }
    });
}

function triggerExplorerBadge() {
    showToast('🗺️ Secret Explorer Badge unlocked!', 3200);
    launchFireworks(3400);
}

function launchFireworks(durationMs) {
    const canvas = document.createElement('canvas');
    canvas.id = 'fa-fireworks';
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');

    const colors = ['#ff6ec7', '#7873f5', '#4ade80', '#facc15', '#38bdf8', '#fb7185'];
    let particles = [];

    function spawnBurst(x, y) {
        const count = 45 + Math.floor(Math.random() * 25);
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count;
            const speed = 2 + Math.random() * 3.2;
            particles.push({
                x, y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                life: 1,
                color: colors[Math.floor(Math.random() * colors.length)],
            });
        }
    }

    const burstCount = 5;
    const timers = [];
    for (let i = 0; i < burstCount; i++) {
        timers.push(setTimeout(() => {
            spawnBurst(
                canvas.width * (0.2 + Math.random() * 0.6),
                canvas.height * (0.2 + Math.random() * 0.35)
            );
        }, i * 480));
    }

    let rafId;
    function tick() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach((p) => {
            p.vy += 0.035;
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.012;
            ctx.globalAlpha = Math.max(p.life, 0);
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
            ctx.fill();
        });
        particles = particles.filter((p) => p.life > 0);
        ctx.globalAlpha = 1;
        rafId = requestAnimationFrame(tick);
    }
    tick();

    setTimeout(() => {
        cancelAnimationFrame(rafId);
        timers.forEach(clearTimeout);
        canvas.remove();
    }, durationMs);
}

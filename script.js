// ============================================================
// PASSO 1: Lista FIXA de 14 mensagens únicas (uma pra cada foto)
// ============================================================
const mensagensUnicas = [
    "Lembro do seu sorriso nesse dia... ❤️",
    "Como eu amo essa foto! Você é minha paz ✨",
    "Esse momento ficou guardado pra sempre no meu coração 💑",
    "Sua felicidade é a minha maior conquista 🥰",
    "Olha nós dois... combinamos tanto! 💕",
    "Esse dia foi mágico, igual você 🌟",
    "Toda vez que vejo essa foto, me apaixono de novo 😍",
    "Você iluminou minha vida desse jeito ☀️",
    "Meu lugar favorito do mundo é do seu lado 🌎",
    "Essa foto responde amor verdadeiro 📸",
    "Que dia incrível ao lado da mulher da minha vida 👑",
    "Seu abraço cura tudo nessa vida 🤗",
    "Nós dois sendo nós... perfeito demais 💖",
    "Esse é o nosso amor em forma de imagem 🎁"
];

// ============================================================
// PASSO 2: Lista das 14 imagens da pasta /imagens
// ============================================================
const imagens = [
    'imagens/IMG_20180908_215412484.jpg',
    'imagens/IMG_20190419_180235810.jpg',
    'imagens/20190518_132904.jpg',
    'imagens/IMG_20190714_001702498.jpg',
    'imagens/IMG_20190922_191612127.jpg',
    'imagens/20191219_233145.jpg',
    'imagens/20200519_203709.jpg',
    'imagens/IMG_20221022_215714871_HDR.jpg',
    'imagens/IMG_20221119_223633268_HDR.jpg',
    'imagens/IMG_20230715_192558703.jpg',
    'imagens/IMG-20231228-WA0032.jpg',
    'imagens/IMG-20231228-WA0046.jpg',
    'imagens/IMG-20240322-WA0000.jpg',
    'imagens/IMG_20250219_174415945_HDR.jpg'
];

// ============================================================
// PASSO 3 + 4: Combinar imagem[i] com mensagensUnicas[i]
// Renderizar SOMENTE 14 cards, sem repetição
// ============================================================
const wrapper = document.getElementById('cascadeWrapper');
const totalCards = Math.min(imagens.length, mensagensUnicas.length);
let totalRendered = 0;

function renderizarCards() {
    for (let i = 0; i < totalCards; i++) {
        const card = document.createElement('div');
        card.className = 'cascade-card';
        card.dataset.index = i;

        card.innerHTML = `
            <img class="card-image" src="${imagens[i]}" alt="Momento ${i + 1}" loading="lazy">
            <p class="card-message">${mensagensUnicas[i]}</p>
            <div class="card-footer">
                <button class="like-btn" onclick="toggleLike(this)" data-index="${i}">
                    🤍 <span class="like-count">0</span>
                </button>
            </div>
        `;
        wrapper.appendChild(card);
        totalRendered++;
    }

    // Atualiza contador
    document.getElementById('momentsCount').textContent = totalRendered;
    localStorage.setItem('cascadeProgress', totalRendered);
}

renderizarCards();

// ============================================================
// PASSO 5: Ajuste automático se houver mais ou menos imagens
// ============================================================
console.log(`✅ Renderizados ${totalCards} cards - ${imagens.length} imagens, ${mensagensUnicas.length} mensagens`);

// ============================================================
// INTERSECTION OBSERVER + GSAP ANIMAÇÕES
// ============================================================
const animations = ['fadeInUp', 'slideInRight', 'zoomIn', 'rotateIn', 'bounceIn'];

const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const card = entry.target;
            const index = parseInt(card.dataset.index);
            const animClass = animations[index % animations.length];

            // Timeline GSAP para cada card
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.fromTo(card,
                { opacity: 0, y: 60, scale: 0.92 },
                { opacity: 1, y: 0, scale: 1, duration: 0.9, delay: index * 0.05, clearProps: 'transform' }
            );

            // Animação da imagem
            const img = card.querySelector('.card-image');
            if (img) {
                tl.fromTo(img,
                    { scale: 1.1, opacity: 0.6 },
                    { scale: 1, opacity: 1, duration: 0.7 },
                    '-=0.5'
                );
            }

            // Animação da mensagem
            const msg = card.querySelector('.card-message');
            if (msg) {
                tl.fromTo(msg,
                    { opacity: 0, y: 20 },
                    { opacity: 1, y: 0, duration: 0.5 },
                    '-=0.3'
                );
            }

            // Animação do footer
            const footer = card.querySelector('.card-footer');
            if (footer) {
                tl.fromTo(footer,
                    { opacity: 0, y: 15 },
                    { opacity: 1, y: 0, duration: 0.4 },
                    '-=0.2'
                );
            }

            cardObserver.unobserve(card);
        }
    });
}, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
});

// Observa todos os cards
document.querySelectorAll('.cascade-card').forEach(card => {
    cardObserver.observe(card);
});

// ============================================================
// GSAP TIMELINE MASTER - Entrada em cascata
// ============================================================
const masterTL = gsap.timeline({ delay: 0.5 });

masterTL.fromTo('.cascade-title',
    { opacity: 0, y: -40, scale: 0.9 },
    { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out' }
);

masterTL.to('#typingText',
    { duration: 0.01, opacity: 1 },
    '-=0.5'
);

// ============================================================
// EFEITO DE ROTAÇÃO 3D NOS CARDS AO PASSAR MOUSE
// ============================================================
document.addEventListener('mouseover', (e) => {
    const card = e.target.closest('.cascade-card');
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;

    gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        duration: 0.4,
        ease: 'power2.out'
    });
});

document.addEventListener('mouseout', (e) => {
    const card = e.target.closest('.cascade-card');
    if (!card) return;
    gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.4,
        ease: 'power2.out'
    });
});

// ============================================================
// EFEITO DE "DESLIZAR" ENTRE CARDS NO SCROLL (ScrollTrigger)
// ============================================================
gsap.utils.toArray('.cascade-card').forEach((card) => {
    ScrollTrigger.create({
        trigger: card,
        start: 'top 85%',
        end: 'top 15%',
        onEnter: () => {
            gsap.to(card, { scale: 1, opacity: 1, duration: 0.4, ease: 'power2.out' });
        },
        onLeave: () => {
            gsap.to(card, { scale: 0.98, opacity: 0.7, duration: 0.3 });
        },
        onEnterBack: () => {
            gsap.to(card, { scale: 1, opacity: 1, duration: 0.4 });
        },
        onLeaveBack: () => {
            gsap.to(card, { scale: 0.98, opacity: 0.7, duration: 0.3 });
        }
    });
});

// ============================================================
// TEXTO QUE FLUTUA SUAVEMENTE
// ============================================================
gsap.to('.cascade-subtitle', {
    y: -5,
    duration: 2.5,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
});

// ============================================================
// EFEITO DE "ONDA" NOS CORAÇÕES (GSAP)
// ============================================================
function heartWave() {
    const hearts = document.querySelectorAll('.floating-heart');
    if (hearts.length === 0) return;

    gsap.to(hearts, {
        scale: 1.3,
        duration: 0.3,
        ease: 'sine.inOut',
        yoyo: true,
        stagger: 0.05,
        onComplete: () => {
            gsap.to(hearts, { scale: 1, duration: 0.3, ease: 'sine.inOut' });
        }
    });
}

setInterval(heartWave, 8000);

// ============================================================
// BARRA DE PROGRESSO
// ============================================================
function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = Math.round(progress) + '%';
}
window.addEventListener('scroll', updateProgress);
window.addEventListener('resize', updateProgress);

// ============================================================
// PLAYER DE MÚSICA
// ============================================================
const audio = document.getElementById('loveSong');
const musicPlayer = document.getElementById('musicPlayer');
const playBtn = document.getElementById('playBtn');
const volumeSlider = document.getElementById('volumeSlider');
let isPlaying = false;
let audioStarted = false;

function toggleMusic() {
    musicPlayer.classList.toggle('expanded');
}

function togglePlay() {
    if (!audioStarted) {
        audio.play().then(() => {
            audioStarted = true;
            isPlaying = true;
            playBtn.textContent = '⏸';
            startVisualizer();
        }).catch(() => {});
    } else {
        if (isPlaying) {
            audio.pause();
            playBtn.textContent = '▶';
            stopVisualizer();
        } else {
            audio.play();
            playBtn.textContent = '⏸';
            startVisualizer();
        }
        isPlaying = !isPlaying;
    }
}

volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
});

// ============================================================
// VISUALIZER COM BARRAS
// ============================================================
let visualizerInterval = null;
const bars = document.querySelectorAll('.visualizer .bar');

function startVisualizer() {
    if (visualizerInterval) return;
    visualizerInterval = setInterval(() => {
        bars.forEach(bar => {
            bar.style.height = (Math.random() * 26 + 4) + 'px';
        });
    }, 120);
}

function stopVisualizer() {
    if (visualizerInterval) {
        clearInterval(visualizerInterval);
        visualizerInterval = null;
        bars.forEach(bar => bar.style.height = '4px');
    }
}

// ============================================================
// CANVAS PARTÍCULAS DE CORAÇÕES
// ============================================================
const canvas = document.getElementById('heartsCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animFrame;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class HeartParticle {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 20;
        this.size = Math.random() * 18 + 8;
        this.speedY = -(Math.random() * 0.5 + 0.2);
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.02;
        this.opacity = Math.random() * 0.3 + 0.1;
        this.hue = Math.random() * 40 + 340;
        this.life = 0;
        this.maxLife = Math.random() * 600 + 400;
    }
    update() {
        this.y += this.speedY;
        this.x += this.speedX + Math.sin(this.life * 0.01) * 0.2;
        this.rotation += this.rotationSpeed;
        this.life++;
        if (this.life > this.maxLife || this.y < -50) {
            this.reset();
            this.y = canvas.height + 20;
        }
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity * (1 - this.life / this.maxLife);
        ctx.fillStyle = `hsl(${this.hue}, 80%, 65%)`;
        ctx.font = `${this.size}px serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const hearts = ['❤️', '💕', '💖', '💗', '💘'];
        ctx.fillText(hearts[Math.floor(Math.random() * hearts.length)], 0, 0);
        ctx.restore();
    }
}

for (let i = 0; i < 25; i++) {
    const p = new HeartParticle();
    p.y = Math.random() * canvas.height;
    p.life = Math.random() * p.maxLife;
    particles.push(p);
}

function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => { p.update(); p.draw(); });
    animFrame = requestAnimationFrame(animateParticles);
}
animateParticles();

// ============================================================
// BOTÃO DE "CURTIR" CADA MENSAGEM
// ============================================================
function toggleLike(btn) {
    const isLiked = btn.classList.toggle('liked');
    const countSpan = btn.querySelector('.like-count');
    let count = parseInt(countSpan.textContent);

    if (isLiked) {
        count++;
        btn.innerHTML = `❤️ <span class="like-count">${count}</span>`;
        gsap.fromTo(btn, { scale: 1.4 }, { scale: 1, duration: 0.3, ease: 'elastic.out(1, 0.3)' });
        for (let i = 0; i < 5; i++) {
            setTimeout(createFloatingHeart, i * 100);
        }
    } else {
        count--;
        btn.innerHTML = `🤍 <span class="like-count">${count}</span>`;
    }

    const likedMoments = JSON.parse(localStorage.getItem('likedMoments') || '{}');
    const index = btn.dataset.index;
    likedMoments[index] = { liked: isLiked, count: count };
    localStorage.setItem('likedMoments', JSON.stringify(likedMoments));
}

// ============================================================
// MODO NOTURNO/ROMÂNTICO (TOGGLE)
// ============================================================
let isRomanticMode = false;

function toggleMode() {
    isRomanticMode = !isRomanticMode;
    document.body.classList.toggle('romantic-mode', isRomanticMode);
    document.getElementById('modeToggle').textContent = isRomanticMode ? '☀️' : '🌙';
    localStorage.setItem('romanticMode', isRomanticMode);
}

if (localStorage.getItem('romanticMode') === 'true') {
    toggleMode();
}

// ============================================================
// SISTEMA DE CONQUISTAS / MEDALHAS
// ============================================================
const achievements = [
    { id: 'ach-5', trigger: 5, icon: '🏆', title: '5 momentos revividos', desc: 'Começando a reviver nossa história... 💕' },
    { id: 'ach-10', trigger: 10, icon: '🏆', title: '10 declarações lidas', desc: 'Cada palavra é um pedacinho do meu coração 💖' },
    { id: 'ach-14', trigger: 14, icon: '💎', title: 'História completa desbloqueada', desc: 'Você viu todos os nossos momentos especiais! ✨' }
];

let unlockedAchievements = JSON.parse(localStorage.getItem('unlockedAchievements') || '[]');

function checkAchievements() {
    const visibleCards = document.querySelectorAll('.cascade-card.visible').length;

    achievements.forEach(ach => {
        if (visibleCards >= ach.trigger && !unlockedAchievements.includes(ach.id)) {
            unlockAchievement(ach);
        }
    });
}

function unlockAchievement(ach) {
    unlockedAchievements.push(ach.id);
    localStorage.setItem('unlockedAchievements', JSON.stringify(unlockedAchievements));

    const medal = document.createElement('div');
    medal.className = 'achievement-popup';
    medal.innerHTML = `
        <div class="achievement-icon">${ach.icon}</div>
        <div class="achievement-info">
            <div class="achievement-title">${ach.title}</div>
            <div class="achievement-desc">${ach.desc}</div>
        </div>
    `;
    document.body.appendChild(medal);

    gsap.fromTo(medal,
        { x: 100, opacity: 0, scale: 0.5 },
        {
            x: 0, opacity: 1, scale: 1,
            duration: 0.6,
            ease: 'back.out(1.7)',
            onComplete: () => {
                gsap.to(medal, {
                    x: 100, opacity: 0, scale: 0.5,
                    duration: 0.5, delay: 3.5,
                    ease: 'power2.in',
                    onComplete: () => medal.remove()
                });
            }
        }
    );

    for (let i = 0; i < 15; i++) {
        setTimeout(createFloatingHeart, i * 60);
    }
}

// ============================================================
// SURPRESA FINAL
// ============================================================
let surpriseShown = false;

function checkSurprise() {
    const visibleCards = document.querySelectorAll('.cascade-card').length;
    const surpriseSection = document.getElementById('surpriseSection');

    if (visibleCards >= 10 && !surpriseShown) {
        surpriseSection.style.display = 'block';
        gsap.fromTo(surpriseSection,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
        );
    }

    checkAchievements();
}

window.addEventListener('scroll', checkSurprise);

function revealSurprise() {
    const modal = document.getElementById('surpriseModal');
    modal.classList.add('active');

    const container = document.getElementById('confettiContainer');
    container.innerHTML = '';
    const emojis = ['❤️', '💕', '💖', '💗', '🌸', '🌺', '🌹', '💘', '💝', '✨'];

    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const span = document.createElement('span');
            span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
            span.style.display = 'inline-block';
            span.style.fontSize = (Math.random() * 20 + 20) + 'px';
            span.style.margin = '0 4px';
            container.appendChild(span);

            gsap.fromTo(span,
                { opacity: 0, y: -30, scale: 0 },
                { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }
            );
        }, i * 80);
    }

    for (let i = 0; i < 60; i++) {
        setTimeout(createFloatingHeart, i * 50);
    }

    gsap.fromTo('.surprise-modal-content h2',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.3 }
    );
    gsap.fromTo('.surprise-modal-content p',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, delay: 0.5 }
    );

    document.getElementById('surpriseBtn').disabled = true;
    document.getElementById('surpriseBtn').textContent = '💖 Surpresa revelada! 💖';
}

function closeSurpriseModal() {
    document.getElementById('surpriseModal').classList.remove('active');
}

// ============================================================
// CORAÇÕES FLUTUANDO (DOM)
// ============================================================
function createFloatingHeart() {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    const hearts = ['❤️', '💕', '💖', '💗', '💘', '💝', '💓', '🩷'];
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.bottom = '-30px';
    heart.style.fontSize = (Math.random() * 20 + 14) + 'px';
    heart.style.animationDuration = (Math.random() * 6 + 5) + 's';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 12000);
}

setInterval(createFloatingHeart, 500);

// ============================================================
// PERSISTÊNCIA - localStorage
// ============================================================
function loadProgress() {
    const savedProgress = parseInt(localStorage.getItem('cascadeProgress'));
    if (savedProgress && savedProgress > totalRendered) {
        document.getElementById('momentsCount').textContent = savedProgress;
    }

    const likedMoments = JSON.parse(localStorage.getItem('likedMoments') || '{}');
    Object.keys(likedMoments).forEach(index => {
        const data = likedMoments[index];
        const btn = document.querySelector(`.like-btn[data-index="${index}"]`);
        if (btn && data.liked) {
            btn.classList.add('liked');
            btn.innerHTML = `❤️ <span class="like-count">${data.count}</span>`;
        }
    });
}

// ============================================================
// TELA DE ENTRADA - CLIQUE EM MIM
// ============================================================
function startExperience() {
    const entryScreen = document.getElementById('entryScreen');
    const audio = document.getElementById('loveSong');

    audio.play().then(() => {
        audioStarted = true;
        isPlaying = true;
        playBtn.textContent = '⏸';
        startVisualizer();
    }).catch(() => {});

    entryScreen.classList.add('hidden');

    gsap.fromTo('#mainContent',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out', delay: 0.3 }
    );

    for (let i = 0; i < 20; i++) {
        setTimeout(createFloatingHeart, i * 80);
    }

    setTimeout(() => ScrollTrigger.refresh(), 500);
}

function createEntryParticles() {
    const container = document.getElementById('entryParticles');
    const hearts = ['❤️', '💕', '💖', '💗', '💘', '💝', '✨'];

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'entry-particle';
        particle.textContent = hearts[Math.floor(Math.random() * hearts.length)];
        particle.style.left = Math.random() * 100 + '%';
        particle.style.fontSize = (Math.random() * 16 + 12) + 'px';
        particle.style.animationDuration = (Math.random() * 8 + 6) + 's';
        particle.style.animationDelay = (Math.random() * 5) + 's';
        container.appendChild(particle);
    }
}

// ============================================================
// INICIALIZAÇÃO
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    updateProgress();
    loadProgress();
    createEntryParticles();

    const visited = localStorage.getItem('visited');
    if (visited) {
        const count = localStorage.getItem('cascadeProgress') || 0;
        console.log(`💕 Bem-vindo de volta! Você já viu ${count} momentos lindos.`);
    } else {
        localStorage.setItem('visited', 'true');
    }

    ScrollTrigger.refresh();
});

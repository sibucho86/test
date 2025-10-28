// ===== スクロールアニメーション =====

// Intersection Observer の設定
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

// アニメーション対象の要素を定義
const animatedElements = {
    fadeIn: document.querySelectorAll('.about-content, .skill-category, .project-card, .timeline-item, .contact-content'),
    slideInLeft: document.querySelectorAll('.about-image'),
    slideInRight: document.querySelectorAll('.about-text'),
    scaleIn: document.querySelectorAll('.project-card')
};

// CSSアニメーションクラスを追加
const animationClasses = {
    fadeIn: 'animate-fade-in',
    slideInLeft: 'animate-slide-in-left',
    slideInRight: 'animate-slide-in-right',
    scaleIn: 'animate-scale-in'
};

// スタイルをページに追加
const styleSheet = document.createElement('style');
styleSheet.textContent = `
    /* フェードイン */
    .animate-fade-in {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .animate-fade-in.visible {
        opacity: 1;
        transform: translateY(0);
    }

    /* 左からスライドイン */
    .animate-slide-in-left {
        opacity: 0;
        transform: translateX(-50px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .animate-slide-in-left.visible {
        opacity: 1;
        transform: translateX(0);
    }

    /* 右からスライドイン */
    .animate-slide-in-right {
        opacity: 0;
        transform: translateX(50px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }

    .animate-slide-in-right.visible {
        opacity: 1;
        transform: translateX(0);
    }

    /* スケールイン */
    .animate-scale-in {
        opacity: 0;
        transform: scale(0.8);
        transition: opacity 0.5s ease, transform 0.5s ease;
    }

    .animate-scale-in.visible {
        opacity: 1;
        transform: scale(1);
    }

    /* 遅延アニメーション用 */
    .delay-1 { transition-delay: 0.1s; }
    .delay-2 { transition-delay: 0.2s; }
    .delay-3 { transition-delay: 0.3s; }
    .delay-4 { transition-delay: 0.4s; }
    .delay-5 { transition-delay: 0.5s; }
    .delay-6 { transition-delay: 0.6s; }
`;
document.head.appendChild(styleSheet);

// Intersection Observer のコールバック
function onIntersection(entries, observer) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // 一度表示されたら監視を解除（オプション）
            // observer.unobserve(entry.target);
        }
    });
}

// Observer インスタンスを作成
const observer = new IntersectionObserver(onIntersection, observerOptions);

// 各アニメーションタイプに要素を設定
Object.keys(animatedElements).forEach(animationType => {
    const elements = animatedElements[animationType];
    const className = animationClasses[animationType];

    elements.forEach((element, index) => {
        // アニメーションクラスを追加
        element.classList.add(className);

        // 複数要素がある場合は遅延を追加
        if (elements.length > 1 && index < 6) {
            element.classList.add(`delay-${index + 1}`);
        }

        // 要素を監視
        observer.observe(element);
    });
});

// ===== カスタムカーソル効果（オプション） =====
let cursor = null;
let cursorFollower = null;

// デスクトップのみでカスタムカーソルを有効化
if (window.innerWidth > 768) {
    // カスタムカーソルの作成
    cursor = document.createElement('div');
    cursor.className = 'custom-cursor';

    cursorFollower = document.createElement('div');
    cursorFollower.className = 'custom-cursor-follower';

    document.body.appendChild(cursor);
    document.body.appendChild(cursorFollower);

    // カーソルのスタイル
    const cursorStyle = document.createElement('style');
    cursorStyle.textContent = `
        .custom-cursor {
            width: 10px;
            height: 10px;
            background-color: var(--primary-color);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 9999;
            transition: transform 0.1s ease;
        }

        .custom-cursor-follower {
            width: 40px;
            height: 40px;
            border: 2px solid var(--primary-color);
            border-radius: 50%;
            position: fixed;
            pointer-events: none;
            z-index: 9998;
            transition: transform 0.3s ease;
            opacity: 0.5;
        }

        .custom-cursor.expand {
            transform: scale(2);
        }

        .custom-cursor-follower.expand {
            transform: scale(1.5);
        }

        body {
            cursor: none;
        }

        a, button {
            cursor: none;
        }
    `;
    document.head.appendChild(cursorStyle);

    // カーソル位置の更新
    let mouseX = 0;
    let mouseY = 0;
    let followerX = 0;
    let followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    // フォロワーのアニメーション
    function animateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;

        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';

        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    // ホバー効果
    const hoverElements = document.querySelectorAll('a, button, .btn');
    hoverElements.forEach(element => {
        element.addEventListener('mouseenter', () => {
            cursor.classList.add('expand');
            cursorFollower.classList.add('expand');
        });

        element.addEventListener('mouseleave', () => {
            cursor.classList.remove('expand');
            cursorFollower.classList.remove('expand');
        });
    });
}

// ===== パララックス効果 =====
const parallaxElements = document.querySelectorAll('.hero::before');

function parallaxScroll() {
    const scrolled = window.pageYOffset;

    parallaxElements.forEach(element => {
        const speed = 0.5;
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
}

window.addEventListener('scroll', function() {
    requestAnimationFrame(parallaxScroll);
});

// ===== テキストタイピング効果（オプション） =====
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// ===== 数値カウントアップアニメーション =====
function countUp(element, start, end, duration) {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const value = Math.floor(progress * (end - start) + start);
        element.textContent = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
}

// ===== パーティクル背景効果（オプション） =====
function createParticles() {
    const hero = document.querySelector('.hero');
    if (!hero) return;

    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        overflow: hidden;
        pointer-events: none;
        z-index: 0;
    `;

    hero.appendChild(particlesContainer);

    // パーティクル数
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 3 + 1;
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;

        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background-color: rgba(0, 212, 255, ${Math.random() * 0.5 + 0.2});
            border-radius: 50%;
            left: ${x}%;
            top: ${y}%;
            animation: float ${duration}s ${delay}s infinite;
        `;

        particlesContainer.appendChild(particle);
    }

    // フロートアニメーション
    const floatAnimation = document.createElement('style');
    floatAnimation.textContent = `
        @keyframes float {
            0%, 100% {
                transform: translate(0, 0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(floatAnimation);
}

// ページ読み込み時にパーティクルを作成
window.addEventListener('load', () => {
    if (window.innerWidth > 768) {
        createParticles();
    }
});

// ===== スクロール進行度インジケーター =====
function updateScrollProgress() {
    const scrollProgress = document.createElement('div');
    scrollProgress.className = 'scroll-progress';
    scrollProgress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
        z-index: 10000;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(scrollProgress);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        scrollProgress.style.width = scrolled + '%';
    });
}

// スクロール進行度を有効化
updateScrollProgress();

// ===== パフォーマンス最適化 =====
// prefers-reduced-motionの確認
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    // アニメーションを無効化
    document.querySelectorAll('*').forEach(element => {
        element.style.animation = 'none';
        element.style.transition = 'none';
    });
}

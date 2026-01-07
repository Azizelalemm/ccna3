// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

// Add hover effects and animations
const quizCards = document.querySelectorAll('.quiz-card');

quizCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) scale(1)';
    });
});

// Add click animation
const startButtons = document.querySelectorAll('.start-btn');

startButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 150);
    });
});

// Animate stats on load
window.addEventListener('load', () => {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach((stat, index) => {
        setTimeout(() => {
            stat.style.animation = 'pulse 0.6s ease';
        }, index * 200);
    });
});

// Add pulse animation to CSS dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.1); }
    }
`;
document.head.appendChild(style);

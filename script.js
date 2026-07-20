document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const envelopeWrapper = document.querySelector('.envelope-wrapper');
    const readableLetter = document.getElementById('readable-letter');
    const envelopeScreen = document.getElementById('envelope-screen');
    const cakeScreen = document.getElementById('cake-screen');
    const nextBtn = document.getElementById('next-btn');
    const blowBtn = document.getElementById('blow-btn');
    const flames = document.querySelectorAll('.flame');
    const finalMessage = document.getElementById('final-message');

    let blownOutCount = 0;
    const totalCandles = flames.length;

    // 0. Create Dynamic Floating Hearts
    function createHearts() {
        const floatingBg = document.getElementById('floating-bg');
        const hearts = ['❤️', '💖', '💕', '🌸', '✨', '🎈', '🎂', '🎊'];
        const numHearts = 100; // Increased from 40

        for (let i = 0; i < numHearts; i++) {
            const heart = document.createElement('div');
            heart.classList.add('heart-bg');
            // Random character
            heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];
            // Random position
            heart.style.left = Math.random() * 100 + 'vw';
            // Random animation duration (Faster)
            heart.style.animationDuration = (Math.random() * 8 + 3) + 's';
            // Random animation delay (Start sooner)
            heart.style.animationDelay = (Math.random() * 5) + 's';
            // Random size
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            
            floatingBg.appendChild(heart);
        }
    }
    createHearts();

    // 1. Envelope Animation
    envelopeWrapper.addEventListener('click', () => {
        if (!envelopeWrapper.classList.contains('open')) {
            envelopeWrapper.classList.add('open');
            
            // Confetti burst on open
            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });
            
            // Show readable letter after envelope opens
            setTimeout(() => {
                envelopeWrapper.style.display = 'none'; // hide envelope
                readableLetter.classList.add('show');
                
                // Add stagger effect to letter children (h1, p, signature)
                const letterElements = readableLetter.querySelectorAll('h1, p');
                letterElements.forEach((el, index) => {
                    el.style.transitionDelay = (index * 0.4) + 's';
                });
            }, 1000);
        }
    });

    // 2. Next Button to Cake Screen
    nextBtn.addEventListener('click', () => {
        envelopeScreen.classList.remove('active');
        cakeScreen.classList.add('active');
    });

    // 3. Blow Button Logic
    blowBtn.addEventListener('click', () => {
        flames.forEach(flame => {
            if (!flame.classList.contains('out')) {
                blowOutCandle(flame);
            }
        });
        blowBtn.style.display = 'none'; // hide button after blowing
    });

    function blowOutCandle(flame) {
        if (!flame.classList.contains('out')) {
            flame.classList.add('out');
            blownOutCount++;

            if (blownOutCount === totalCandles) {
                triggerConfetti();
                showFinalMessage();
            }
        }
    }

    function triggerConfetti() {
        var duration = 3 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function() {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti({ ...defaults, particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
            });
            confetti({ ...defaults, particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
            });
        }, 250);
    }

    function showFinalMessage() {
        setTimeout(() => {
            finalMessage.classList.remove('hidden');
        }, 1000);
    }
});

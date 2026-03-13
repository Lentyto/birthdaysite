document.addEventListener('DOMContentLoaded', () => {

    const pinScreen = document.getElementById('pin-screen');
    const celebrationScreen = document.getElementById('celebration-screen');
    const pinInput = document.getElementById('pin-input');
    const pinSubmit = document.getElementById('pin-submit');
    const pinError = document.getElementById('pin-error');
    const video = document.getElementById('birthday-video');

    // Bouncing images
    const images = [
        document.getElementById('img1'),
        document.getElementById('img2'),
        document.getElementById('img3'),
        document.getElementById('img4'),
        document.getElementById('img5')
    ];

    // PIN trigger
    pinSubmit.addEventListener('click', checkPin);

    pinInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            checkPin();
        }
    });

    function checkPin() {
        if (pinInput.value === '39') {
            triggerCelebration();
        } else {
            pinError.classList.remove('hidden');
            pinInput.value = '';
            pinInput.focus();
        }
    }

    function triggerCelebration() {
        // Swap screens
        pinScreen.classList.add('hidden');
        pinScreen.classList.remove('active');

        celebrationScreen.classList.remove('hidden');
        celebrationScreen.classList.add('active');

        // Play video
        video.play().catch(e => console.log("Auto-play prevented by browser. User must click play."));

        // Trigger confetti
        fireConfetti();

        // Start bouncing images
        startBouncingImages();
    }

    function fireConfetti() {
        // Run confetti repeatedly for a few seconds
        var duration = 5 * 1000;
        var animationEnd = Date.now() + duration;
        var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        function randomInRange(min, max) {
            return Math.random() * (max - min) + min;
        }

        var interval = setInterval(function () {
            var timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            var particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } }));
        }, 250);
    }

    // --- BOUNCING IMAGES LOGIC ---
    function startBouncingImages() {
        // Show images
        images.forEach(img => img.classList.remove('hidden'));

        // Initialize positions and velocities for each image (no rotation)
        const imgStates = images.map((img, index) => {
            return {
                el: img,
                x: Math.random() * (window.innerWidth - 250),
                y: Math.random() * (window.innerHeight - 250),
                vx: (Math.random() > 0.5 ? 1 : -1) * (2 + Math.random() * 3), // Speed between 2 and 5
                vy: (Math.random() > 0.5 ? 1 : -1) * (2 + Math.random() * 3)
            };
        });

        function animate() {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const imgSize = 250; // must match width/height in CSS

            imgStates.forEach(state => {
                state.x += state.vx;
                state.y += state.vy;

                // Bounce off walls
                if (state.x <= 0) {
                    state.x = 0;
                    state.vx *= -1;
                } else if (state.x + imgSize >= width) {
                    state.x = width - imgSize;
                    state.vx *= -1;
                }

                if (state.y <= 0) {
                    state.y = 0;
                    state.vy *= -1;
                } else if (state.y + imgSize >= height) {
                    state.y = height - imgSize;
                    state.vy *= -1;
                }

                // Apply transform (no rotation)
                state.el.style.transform = `translate(${state.x}px, ${state.y}px)`;
            });

            requestAnimationFrame(animate);
        }

        // Apply initially to prevent them from flashing at topleft (0,0) before animation starts
        imgStates.forEach(state => {
            state.el.style.left = "0px";
            state.el.style.top = "0px";
            state.el.style.transform = `translate(${state.x}px, ${state.y}px)`;
        });

        animate();
    }
});

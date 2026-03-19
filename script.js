document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- Scroll Reveal Animations via IntersectionObserver ---
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        scrollObserver.observe(el);
    });

    // --- Live Demo fake Logic ---
    const analyzeBtn = document.getElementById('analyzeBtn');
    const analyzeText = document.getElementById('postInput');
    const loadingState = document.getElementById('loadingState');
    const resultState = document.getElementById('resultState');
    const demoOutput = document.getElementById('demoOutput');
    const scoreFill = document.getElementById('scoreFill');
    const scoreValue = document.getElementById('scoreValue');
    const resultTitle = document.getElementById('resultTitle');
    const resultWarning = document.getElementById('resultWarning');
    const explanationText = document.getElementById('explanationText');

    analyzeBtn.addEventListener('click', () => {
        if (!analyzeText.value.trim()) return;

        // Reset and Show Loading
        demoOutput.classList.remove('hidden');
        loadingState.classList.remove('hidden');
        resultState.classList.add('hidden');
        
        // Reset SVG Meter
        scoreFill.style.transition = 'none';
        scoreFill.style.strokeDashoffset = 314.159; // 2 * pi * radius (50)
        scoreFill.style.stroke = '#ccc';
        scoreValue.textContent = '0';
        
        analyzeBtn.disabled = true;
        analyzeBtn.innerHTML = 'Analyzing... <i class="fa-solid fa-spinner fa-spin"></i>';

        // Simulate AI Network request / delay
        setTimeout(() => {
            loadingState.classList.add('hidden');
            resultState.classList.remove('hidden');
            analyzeBtn.disabled = false;
            analyzeBtn.innerHTML = 'Analyze Content <i class="fa-solid fa-bolt"></i>';

            // Generate a random score or based on keywords
            const text = analyzeText.value.toLowerCase();
            let score = Math.floor(Math.random() * 25) + 15; // Random low score 15-40
            let color = 'var(--warning-red)';
            let title = 'Low Credibility Detected';
            let warning = '<i class="fa-solid fa-triangle-exclamation"></i> High Misinformation Risk';
            let warningBg = 'rgba(255, 71, 87, 0.1)';
            let explanation = 'Engine detected emotionally manipulative language and unsubstantiated claims. Cross-referencing our database found 0 matching trusted news sources. High likelihood of synthetic or fabricated content.';

            if (text.includes('official') || text.includes('confirmed') || text.includes('reuters') || text.includes('ap news')) {
                score = Math.floor(Math.random() * 10) + 85; // Random high score 85-95
                color = 'var(--success-green)';
                title = 'High Credibility Confirmed';
                warning = '<i class="fa-solid fa-check-circle"></i> Verified Statement';
                warningBg = 'rgba(46, 213, 115, 0.1)';
                explanation = 'Content matches multiple trusted nodes in our knowledge graph. The syntactic structure is objective and consistent with professional reporting standards.';
            } else if (text.length < 30) {
                score = Math.floor(Math.random() * 20) + 40; // Random moderate score 40-60
                color = 'var(--warning-orange)';
                title = 'Needs More Context';
                warning = '<i class="fa-solid fa-circle-exclamation"></i> Subjective or Vague Claim';
                warningBg = 'rgba(255, 165, 2, 0.1)';
                explanation = 'The input is too brief to definitively cross-reference. NLP analysis indicates high subjectivity. Please provide a full article or more context for accurate scoring.';
            }

            // Restore transition and animate SVG Score
            void scoreFill.offsetWidth; // Force Reflow
            scoreFill.style.transition = 'stroke-dashoffset 1.5s cubic-bezier(0.4, 0, 0.2, 1), stroke 0.5s ease';
            
            animateScore(score, color);
            
            resultTitle.textContent = title;
            resultWarning.innerHTML = warning;
            resultWarning.style.color = color;
            resultWarning.style.backgroundColor = warningBg;
            explanationText.textContent = explanation;

            // Scroll into view
            demoOutput.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

        }, 2200); // 2.2 second delay to pretend AI analysis
    });

    function animateScore(targetScore, color) {
        let currentScore = 0;
        const duration = 1500; // ms
        const intervalTime = 20;
        const steps = duration / intervalTime;
        const increment = targetScore / steps;

        const circumference = 314.159;
        
        // CSS Transition for stroke color and offset
        scoreFill.style.stroke = color;
        const targetOffset = circumference - (targetScore / 100) * circumference;
        
        requestAnimationFrame(() => {
            scoreFill.style.strokeDashoffset = targetOffset;
        });

        // JS Animation for inner text counter
        const timer = setInterval(() => {
            currentScore += increment;
            
            if (currentScore >= targetScore) {
                currentScore = targetScore;
                clearInterval(timer);
            }
            
            scoreValue.textContent = Math.round(currentScore);
            
        }, intervalTime);
    }

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if(target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

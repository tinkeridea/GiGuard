document.addEventListener('DOMContentLoaded', () => {
    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Reveal Elements on Scroll
    const revealElements = document.querySelectorAll('section, .problem-card, .feature-card, .timeline-step');
    
    // Initial class addition
    revealElements.forEach(el => el.classList.add('reveal'));

    const revealCallback = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once revealed
            }
        });
    };

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver(revealCallback, revealOptions);
    
    revealElements.forEach(el => revealObserver.observe(el));

    // Connect Wallet Mock Interaction
    const connectBtn = document.getElementById('connectWalletBtn');
    
    if (connectBtn) {
        connectBtn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Check if already connected
            if (connectBtn.classList.contains('connected')) return;
            
            const originalText = connectBtn.innerHTML;
            connectBtn.innerHTML = '<i class="ph ph-spinner ph-spin"></i> Connecting...';
            connectBtn.disabled = true;
            
            setTimeout(() => {
                connectBtn.innerHTML = '<i class="ph-fill ph-check-circle"></i> 0x7A...4B9';
                connectBtn.classList.remove('btn-outline');
                connectBtn.classList.add('btn-primary', 'connected');
                connectBtn.disabled = false;
            }, 1500);
        });
    }

    // Mobile Menu Mock Interaction
    const mobileBtn = document.getElementById('mobileMenuBtn');
    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            alert('Mobile menu navigation would open here. (Mocked for demo)');
        });
    }
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

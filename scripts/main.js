document.addEventListener('DOMContentLoaded', function() {
    const heroContent = document.querySelector('.hero__content');
    const ctaButton = document.querySelector('.hero__cta');
    
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    
    // Animate hero content on load
    function animateHero() {
        if (!prefersReducedMotion) {
            setTimeout(() => {
                heroContent.classList.add('is-visible');
            }, 100);
        } else {
            // Respect reduced motion - show content immediately
            heroContent.classList.add('is-visible');
        }
    }
    
    // Handle CTA button click
    function handleCTAClick(event) {
        event.preventDefault();
        
        const signupSection = document.querySelector('#signup');
        
        if (signupSection) {
            // Smooth scroll to signup section
            signupSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        } else {
            // Log TODO if signup section doesn't exist
            console.info('TODO: Implement #signup section');
        }
    }
    
    // Initialize
    animateHero();
    ctaButton.addEventListener('click', handleCTAClick);
    
    // Listen for reduced motion changes
    window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', function(e) {
        if (e.matches) {
            heroContent.style.transition = 'none';
        } else {
            heroContent.style.transition = '';
        }
    });
});
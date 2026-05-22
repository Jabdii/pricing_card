document.addEventListener('DOMContentLoaded', function() {
    const billingToggle = document.getElementById('billing-toggle');
    
    // Plan elements
    const plans = [
        { 
            id: 'free', 
            priceEl: document.getElementById('free-price'),
            periodEl: document.getElementById('free-period'),
            noteEl: document.getElementById('free-note'),
            monthlyPrice: 0
        },
        { 
            id: 'starter', 
            priceEl: document.getElementById('starter-price'),
            periodEl: document.getElementById('starter-period'),
            noteEl: document.getElementById('starter-note'),
            monthlyPrice: 12
        },
        { 
            id: 'pro', 
            priceEl: document.getElementById('pro-price'),
            periodEl: document.getElementById('pro-period'),
            noteEl: document.getElementById('pro-note'),
            monthlyPrice: 29
        },
        { 
            id: 'business', 
            priceEl: document.getElementById('business-price'),
            periodEl: document.getElementById('business-period'),
            noteEl: document.getElementById('business-note'),
            monthlyPrice: 59
        },
        { 
            id: 'enterprise', 
            priceEl: document.getElementById('enterprise-price'),
            periodEl: document.getElementById('enterprise-period'),
            noteEl: document.getElementById('enterprise-note'),
            monthlyPrice: 99
        }
    ];
    
    // Calculate annual prices (with 20% discount)
    plans.forEach(plan => {
        plan.annualPrice = Math.round(plan.monthlyPrice * 12 * 0.8);
    });
    
    billingToggle.addEventListener('change', function() {
        plans.forEach(plan => {
            if (plan.id === 'free') {
                // Free plan doesn't change
                plan.priceEl.textContent = `$${plan.monthlyPrice}`;
                plan.periodEl.textContent = '/month';
                plan.noteEl.textContent = 'Forever free';
                return;
            }
            
            if (this.checked) {
                // Switch to annual billing
                plan.priceEl.textContent = `$${plan.annualPrice}`;
                plan.periodEl.textContent = '/year';
                plan.noteEl.textContent = `Billed annually ($${plan.monthlyPrice}/mo equivalent)`;
            } else {
                // Switch to monthly billing
                plan.priceEl.textContent = `$${plan.monthlyPrice}`;
                plan.periodEl.textContent = '/month';
                plan.noteEl.textContent = 'Billed monthly';
            }
        });
    });
    
    // Add click event to all buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            const planName = this.closest('.pricing-card').querySelector('.plan-name').textContent;
            const isAnnual = billingToggle.checked;
            
            if (planName === 'Free') {
                alert(`Starting with the ${planName} plan!`);
            } else if (planName === 'Enterprise') {
                alert('Thank you for your interest in our Enterprise plan! Our sales team will contact you shortly.');
            } else {
                alert(`Starting your 30-day free trial for the ${planName} plan (${isAnnual ? 'Annual' : 'Monthly'} billing)!`);
            }
        });
    });
    
    // Add animation on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Apply initial styles for animation
    document.querySelectorAll('.pricing-card').forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
});
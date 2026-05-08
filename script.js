// Initialize Lucide Icons
lucide.createIcons();

// Scroll Reveal Animation
function reveal() {
    var reveals = document.querySelectorAll(".reveal");

    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);
// Trigger once on load
reveal();

// Handle form submission gently
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const btn = this.querySelector('button');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = 'Sending...';
    btn.style.opacity = '0.7';
    
    // Simulate sending
    setTimeout(() => {
        btn.innerHTML = 'Message Sent! <i data-lucide="check" class="icon-small"></i>';
        btn.style.backgroundColor = '#10B981'; // Emerald Green success
        btn.style.color = '#fff';
        lucide.createIcons();
        
        this.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.style.backgroundColor = '';
            btn.style.color = '';
            btn.style.opacity = '1';
            lucide.createIcons();
        }, 3000);
    }, 1500);
});

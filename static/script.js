document.addEventListener('DOMContentLoaded', () => {
    // Add loading state to button on submit
    const form = document.querySelector('form');
    const button = document.querySelector('.cta-button');

    if (form) {
        form.addEventListener('submit', (e) => {
            if (button) {
                const originalText = button.innerHTML;
                button.innerHTML = '<span class="spinner">Processing...</span>';
                button.style.opacity = '0.8';
                button.style.cursor = 'wait';
                
                // Add a small delay for effect if submission is instant
                // In a real app this would be handled by the request time
            }
        });
    }

    // Interactive input effect
    const inputs = document.querySelectorAll('.modern-input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', () => {
            input.parentElement.classList.remove('focused');
        });
    });
});

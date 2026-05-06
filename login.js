document.addEventListener('DOMContentLoaded', () => {
    // Form Switching Logic
    const switchBtns = document.querySelectorAll('.switch-btn');
    const formWrappers = document.querySelectorAll('.form-wrapper');

    switchBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            
            // Remove active class from all forms
            formWrappers.forEach(form => {
                form.classList.remove('active');
            });
            
            // Add active class to target form
            const targetForm = document.getElementById(targetId);
            if (targetForm) {
                targetForm.classList.add('active');
            }
        });
    });

    // Password Visibility Toggle
    const toggleBtns = document.querySelectorAll('.toggle-password');
    
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling;
            const icon = btn.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('ph-eye');
                icon.classList.add('ph-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.remove('ph-eye-slash');
                icon.classList.add('ph-eye');
            }
        });
    });
});

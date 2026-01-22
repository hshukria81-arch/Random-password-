document.addEventListener('DOMContentLoaded', () => {
    // Toggle Logic
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const switchToRegister = document.getElementById('switch-to-register');
    const switchToLogin = document.getElementById('switch-to-login');

    if (switchToRegister && switchToLogin) {
        switchToRegister.addEventListener('click', () => {
            loginForm.classList.add('hidden');
            registerForm.classList.remove('hidden');
        });

        switchToLogin.addEventListener('click', () => {
            registerForm.classList.add('hidden');
            loginForm.classList.remove('hidden');
        });
    }

    // Validation Logic
    const validateEmail = (email) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    const showError = (input, message) => {
        const formGroup = input.parentElement;
        const errorDiv = formGroup.querySelector('.error-message');
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
        input.style.borderColor = '#ff4757';
    };

    const clearError = (input) => {
        const formGroup = input.parentElement;
        const errorDiv = formGroup.querySelector('.error-message');
        errorDiv.style.display = 'none';
        input.style.borderColor = 'var(--glass-border)';
    };

    // Login Submission
    const formLogin = document.getElementById('form-login');
    if (formLogin) {
        formLogin.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;

            const email = document.getElementById('login-email');
            const pass = document.getElementById('login-password');

            if (!validateEmail(email.value)) {
                showError(email, 'Please enter a valid email address.');
                valid = false;
            } else {
                clearError(email);
            }

            if (pass.value.trim() === '') {
                showError(pass, 'Password is required.');
                valid = false;
            } else {
                clearError(pass);
            }

            if (valid) {
                // Mock Login
                const btn = formLogin.querySelector('button');
                const originalText = btn.textContent;
                btn.textContent = 'Logging in...';
                btn.disabled = true;

                setTimeout(() => {
                    localStorage.setItem('userLoggedIn', 'true'); // Set Auth Flag
                    alert('Login successful! Redirecting...');
                    window.location.href = '../index.html'; // Redirect to home, but logic elsewhere will handle generator protection
                }, 1500);
            }
        });
    }

    // Register Submission
    const formRegister = document.getElementById('form-register');
    if (formRegister) {
        formRegister.addEventListener('submit', (e) => {
            e.preventDefault();
            let valid = true;

            const name = document.getElementById('reg-name');
            const email = document.getElementById('reg-email');
            const pass = document.getElementById('reg-password');

            if (name.value.trim() === '') {
                showError(name, 'Full Name is required.');
                valid = false;
            } else {
                clearError(name);
            }

            if (!validateEmail(email.value)) {
                showError(email, 'Please enter a valid email address.');
                valid = false;
            } else {
                clearError(email);
            }

            if (pass.value.length < 6) {
                showError(pass, 'Password must be at least 6 characters.');
                valid = false;
            } else {
                clearError(pass);
            }

            if (valid) {
                // Mock Register
                const btn = formRegister.querySelector('button');
                const originalText = btn.textContent;
                btn.textContent = 'Creating Account...';
                btn.disabled = true;

                setTimeout(() => {
                    localStorage.setItem('userLoggedIn', 'true'); // Set Auth Flag
                    alert('Account created! Logging you in...');
                    window.location.href = '../index.html';
                }, 1500);
            }
        });
    }
});

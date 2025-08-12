document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const loginForm = document.getElementById('login-form');
    const errorMessage = document.getElementById('error-message');

    // Sidebar toggle for mobile
    if (menuToggle && sidebar) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            // Animate nav links on sidebar open
            const navLinks = sidebar.querySelectorAll('.nav-links li');
            navLinks.forEach((link, index) => {
                link.style.setProperty('--i', index + 1);
            });
        });
    }

    // Login form submission
    if (loginForm) {
        // Set animation delay for form groups
        const formGroups = loginForm.querySelectorAll('.form-group');
        formGroups.forEach((group, index) => {
            group.style.setProperty('--i', index + 1);
        });

        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;

            // Basic validation (in a real app, validate against a backend)
            if (username === 'traveler123' && password === 'password123') {
                localStorage.setItem('isLoggedIn', 'true');
                localStorage.setItem('userSettings', JSON.stringify({
                    username: username,
                    email: 'user@example.com',
                    notifications: true,
                    profilePic: 'images/profile.jpg'
                }));
                window.location.href = 'index.html';
            } else {
                errorMessage.textContent = 'Invalid username or password';
                errorMessage.style.display = 'block';
                // Trigger shake animation
                errorMessage.style.animation = 'none';
                setTimeout(() => {
                    errorMessage.style.animation = 'shake 0.5s ease';
                }, 10);
            }
        });
    }

    // Logout functionality
    if (window.location.pathname.includes('logout.html')) {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userSettings');
        // Animate logout message elements
        const logoutMessage = document.querySelector('.logout-message');
        if (logoutMessage) {
            const elements = logoutMessage.querySelectorAll('h2, p, .btn');
            elements.forEach((el, index) => {
                el.style.setProperty('--i', index + 1);
            });
        }
    }
});
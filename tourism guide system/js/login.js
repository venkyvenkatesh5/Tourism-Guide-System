 document.getElementById('loginForm').addEventListener('submit', function(event) {
            event.preventDefault();
        
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const errorMessage = document.getElementById('error-message');
        
            // Simple validation
            if (username === 'venkatesh' && password === '123456') {
                alert('Login successful!');
                window.location.href = 'index.html'; // Redirect to homepage
            } else {
                errorMessage.textContent = 'Invalid username or password';
            }
        });
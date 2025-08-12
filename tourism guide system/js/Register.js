 document.getElementById("registerForm").addEventListener("submit", function(event) {
            event.preventDefault(); 

            let isValid = true;
            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const password = document.getElementById("password");
            const confirmPassword = document.getElementById("confirm-password");

            function showError(input, message) {
                const errorElement = input.nextElementSibling;
                errorElement.innerText = message;
                errorElement.style.color = "red";
                isValid = false;
            }

            function clearError(input) {
                const errorElement = input.nextElementSibling;
                errorElement.innerText = "";
            }

            if (name.value.trim() === "") {
                showError(name, "Full name is required");
            } else {
                clearError(name);
            }

            const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,6}$/;
            if (!emailPattern.test(email.value)) {
                showError(email, "Enter a valid email address");
            } else {
                clearError(email);
            }

            if (password.value.length < 6) {
                showError(password, "Password must be at least 6 characters");
            } else {
                clearError(password);
            }

            if (confirmPassword.value !== password.value) {
                showError(confirmPassword, "Passwords do not match");
            } else {
                clearError(confirmPassword);
            }

            if (isValid) {
                alert("Registration successful!");
                this.submit();
            }
        });
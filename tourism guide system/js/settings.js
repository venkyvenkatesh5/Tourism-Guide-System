document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    const profilePicInput = document.getElementById('profile-pic');
    const currentProfilePic = document.getElementById('current-profile-pic');
    const settingsForm = document.querySelector('.settings-form');
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const notificationsToggle = document.getElementById('notifications');

    // Sidebar toggle for mobile
    menuToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // Load saved settings from localStorage
    const savedSettings = JSON.parse(localStorage.getItem('userSettings')) || {
        username: 'traveler123',
        email: 'user@example.com',
        notifications: true,
        profilePic: 'images/profile.jpg'
    };

    usernameInput.value = savedSettings.username;
    emailInput.value = savedSettings.email;
    notificationsToggle.checked = savedSettings.notifications;
    currentProfilePic.src = savedSettings.profilePic;

    // Profile picture preview
    profilePicInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                currentProfilePic.src = event.target.result;
            };
            reader.readAsDataURL(file);
        }
    });

    // Save settings on form submission
    settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const settings = {
            username: usernameInput.value,
            email: emailInput.value,
            notifications: notificationsToggle.checked,
            profilePic: currentProfilePic.src
        };
        localStorage.setItem('userSettings', JSON.stringify(settings));
        alert('Settings saved successfully!');
    });
});
// Handle sidebar toggle for smaller screens
document.querySelector(".menu-toggle").addEventListener("click", function () {
    document.querySelector(".sidebar").classList.toggle("active");
});

// Optional: Clear session storage when logged out
sessionStorage.removeItem("loggedInUser");
localStorage.removeItem("loggedInUser");

// If you want to redirect automatically after a few seconds:
setTimeout(() => {
    window.location.href = "login.html";
}, 5000);

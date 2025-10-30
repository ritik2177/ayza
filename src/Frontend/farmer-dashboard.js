document.addEventListener('DOMContentLoaded', function () {
    const user = JSON.parse(localStorage.getItem('user'));

    // If no user is logged in, redirect to home page
    if (!user) {
        alert("You are not logged in. Redirecting to home page.");
        window.location.href = 'index.html';
        return;
    }

    // Welcome message
    const welcomeMessage = document.getElementById('userWelcome');
    if (welcomeMessage) {
        welcomeMessage.textContent = `Welcome, ${user.name}`;
    }

    // Add other dashboard-specific logic here
});
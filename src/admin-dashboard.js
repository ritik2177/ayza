document.addEventListener('DOMContentLoaded', function () {
    const user = JSON.parse(localStorage.getItem('user'));

    // If no user is logged in, or if the user is not an admin, redirect to home page
    if (!user || user.role !== 'admin') {
        alert("Access denied. You are not authorized to view this page.");
        window.location.href = 'index.html';
        return;
    }

    // Welcome message
    const welcomeMessage = document.getElementById('userWelcome');
    if (welcomeMessage) {
        // The <pre> tag was causing layout issues, so we target the span inside it
        welcomeMessage.textContent = `Welcome, ${user.name}`;
    }

    // Add other admin dashboard-specific logic here
});

// Navigation functions for dashboard sections
function showSection(section, event) { 
  document.getElementById("overviewSection").classList.add("hidden")
  document.getElementById("farmersSection").classList.add("hidden")
  document.getElementById("cropsSection").classList.add("hidden")
  document.getElementById("ordersSection").classList.add("hidden")
  document.getElementById("usersSection").classList.add("hidden")

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.remove("bg-[#2d5016]", "text-white")
    btn.classList.add("bg-gray-300", "text-gray-700")
  })

  document.getElementById(section + "Section").classList.remove("hidden")

  event.target.classList.remove("bg-gray-300", "text-gray-700")
  event.target.classList.add("bg-[#2d5016]", "text-white")
}
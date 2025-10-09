// Navigation functions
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

function logout(){
  alert("Logout bd mein hoga.... ");
}
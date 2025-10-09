// Navigation functions
const wishlistIcons = document.querySelectorAll('.wishlist-icon');

function showSection(section, event) {
  document.getElementById("browseSection").classList.add("hidden");
  document.getElementById("ordersSection").classList.add("hidden");
  document.getElementById("farmersSection").classList.add("hidden");
  document.getElementById("profileSection").classList.add("hidden");
  document.getElementById("wishlistSection").classList.add("hidden");

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.remove("bg-[#2d5016]", "text-white")
    btn.classList.add("bg-gray-200", "text-gray-700")
  })

  document.getElementById(section + "Section").classList.remove("hidden")

  event.target.classList.remove("bg-gray-200", "text-gray-700")
  event.target.classList.add("bg-[#2d5016]", "text-white")
}

wishlistIcons.forEach(icon => {
  icon.addEventListener('click', () => {
    if(icon.classList.contains('text-red-500')) {
      icon.classList.remove('text-red-500');
      icon.classList.add('text-gray-400');
    }
    else{
      icon.classList.remove('text-gray-400');
      icon.classList.add('text-red-500');
    }
  });
});

function logout(){
  alert("Logout bd mein hoga.... ");
}
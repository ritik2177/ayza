//script file of index
function showLoginPage(type) {
    document.getElementById("loginPage").classList.remove("hidden");

    let roleSelect = document.getElementById("loginRole");
    if(type === "admin"){
        roleSelect.style.display = "none";
    }
    else{
        roleSelect.style.display = "block";
    }
}

document.addEventListener("DOMContentLoaded", function(){
    if(window.location.hash === "#contactPage"){
    showContactPage();
    }
});

function showFarmersGuide() {
    document.getElementById("farmersGuide").classList.remove("hidden");
}

function showSignupPage() {
    document.getElementById("signupPage").classList.remove("hidden");
    document.getElementById("termsPage").classList.add("hidden");
}

function showTermsPage(){
    document.getElementById("signupPage").classList.add("hidden");
    document.getElementById("termsPage").classList.remove("hidden");
}

function showBrowseSection() {
    window.location.href = 'buyer-dashboard.html#browseSection';
}

function showContactPage(){
    document.getElementById("contactPage").classList.remove("hidden");
}

function loginCheck(){
    document.getElementById("loginCheck").classList.remove("hidden");  
}

function closePage(id) {
    document.getElementById(id).classList.add("hidden");
    // document.getElementById("loginPage").classList.add("hidden");
    // document.getElementById("signupPage").classList.add("hidden");
    // document.getElementById("mobileMenu").classList.add("hidden");
    // document.getElementById("loginCheck").classList.add("hidden");
    // document.getElementById("contactPage").classList.add("hidden");
    document.body.classList.remove('overflow-hidden');
}

function mobileMenu() {
    document.getElementById("mobileMenu").classList.remove("hidden");
    document.body.classList.add('overflow-hidden');
}
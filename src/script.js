//script file of index
function showLoginPage(type) {
    document.getElementById("loginPage").classList.remove("hidden");

    let roleSelect = document.getElementById("loginRole");
    if(type === "admin"){
        roleSelect.style.display = "none";
        document.getElementById("loginRole").required = false;
    }
    else{
        roleSelect.style.display = "block";
    }
}

document.addEventListener("DOMContentLoaded", function(){
    // Handle contact page hash
    if(window.location.hash === "#contactPage"){
        showContactPage();
    }

    // Check login status and update navbar
    updateNavbar();

    // Signup form submission
    const signupForm = document.getElementById("signupForm");
    signupForm.addEventListener("submit", async function(event) {
        event.preventDefault(); // Prevent default form submission

        const name = document.getElementById("signupName").value;
        const email = document.getElementById("signupEmail").value;
        const phone = document.getElementById("signupPhone").value;
        const password = document.getElementById("signupPassword").value;
        const role = document.getElementById("signupRole").value;
        const terms = document.getElementById("signupTerms").checked;

        if (!terms) {
            alert("You must agree to the Terms and Conditions to sign up.");
            return; // Stop the function if terms are not agreed to
        }

        try {
            const response = await fetch('http://localhost:5000/api/users/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password, phone, role }),
            });

            const data = await response.json();

            if (response.ok) {
                console.log("Signup successful:", data);
                alert(data.message); // "User created successfully!"
                closePage('signupPage'); // Close the signup modal
                signupForm.reset(); // Clear the form
            } else {
                console.error("Signup failed:", data);
                // Show error message from backend
                alert(`Error: ${data.message || 'Something went wrong.'}`);
            }
        } catch (error) {
            console.error('Signup failed:', error);
            alert('Signup failed. Please check the console for more details.');
        }
    }
    );

    // Login form submission
    const loginForm = document.getElementById("loginForm");
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault(); // Prevent default form submission

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;
        // The role is not sent to the login endpoint, but you might need it for other logic
        // const role = document.getElementById("loginRole").value;

        try {
            const response = await fetch('http://localhost:5000/api/users/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                console.log("Login successful:", data);
                alert(data.message); // "Logged in successfully!"

                // Store user data in localStorage
                localStorage.setItem('user', JSON.stringify(data.user));
                
                // Redirect based on role
                if (data.user.role === 'seller') {
                    window.location.href = 'farmer-dashboard.html';
                } else if (data.user.role === 'admin') {
                    window.location.href = 'admin-dashboard.html';
                } else if (data.user.role === 'buyer') {
                    window.location.href = 'buyer-dashboard.html';
                }
                
                loginForm.reset();
            } else {
                console.error("Login failed:", data);
                alert(`Error: ${data.message || 'Something went wrong.'}`);
            }
        } catch (error) {
            console.error('Login failed:', error);
            alert('Login failed. Please check the console for more details.');
        }
    });
});

function updateNavbar() {
    const user = JSON.parse(localStorage.getItem('user'));

    // Desktop Nav Elements
    const navLoginBtn = document.getElementById('navLoginBtn');
    const navSignupBtn = document.getElementById('navSignupBtn');
    const navUsername = document.getElementById('navUsername');
    const navLogoutBtn = document.getElementById('navLogoutBtn');

    // Mobile Nav Elements
    const mobileLoggedOut = document.getElementById('mobileLoggedOut');
    const mobileLoggedIn = document.getElementById('mobileLoggedIn');
    const mobileUsername = document.getElementById('mobileUsername');

    if (user) {
        // User is logged in: Show username and logout button
        navLoginBtn.classList.add('hidden');
        navSignupBtn.classList.add('hidden');
        navUsername.classList.remove('hidden');
        navLogoutBtn.classList.remove('hidden');
        navUsername.textContent = user.name;

        mobileLoggedOut.classList.add('hidden');
        mobileLoggedIn.classList.remove('hidden');
        mobileLoggedIn.classList.add('flex');
        mobileUsername.textContent = user.name;
    } else {
        // User is not logged in: Show login and signup buttons
        navLoginBtn.classList.remove('hidden');
        navSignupBtn.classList.remove('hidden');
        navUsername.classList.add('hidden');
        navLogoutBtn.classList.add('hidden');

        mobileLoggedOut.classList.remove('hidden');
        mobileLoggedIn.classList.add('hidden');
    }
}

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

function logout() {
    // Clear user data from localStorage
    localStorage.removeItem('user');

    // Reload the page to update the navbar and reflect the logged-out state
    alert("You have been logged out.");
    window.location.reload();
}
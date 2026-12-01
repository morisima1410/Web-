
// =================================
// REGISTRATION FORM
// =================================

const form = document.getElementById("registerForm");

if (form) {

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        let name = document.getElementById("fullname").value.trim();
        let email = document.getElementById("email").value.trim();
        let mobile = document.getElementById("mobile").value.trim();
        let password = document.getElementById("password").value;

        // Name Validation
        if (name === "") {
            alert("Please Enter Your Name");
            return;
        }

        // Email Validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please Enter Valid Email");
            return;
        }

        // Mobile Validation
        if (!/^[0-9]{10}$/.test(mobile)) {
            alert("Mobile Number Must Be 10 Digits");
            return;
        }

        // Password Validation
        if (password.length < 8) {
            alert("Password Must Be At Least 8 Characters");
            return;
        }

        // Save Registration Details
        localStorage.setItem("registeredName", name);
        localStorage.setItem("registeredEmail", email);
        localStorage.setItem("registeredMobile", mobile);
        localStorage.setItem("registeredPassword", password);

        alert("Registration Successful! Please Login.");

        // Redirect to Login Page
        window.location.href = "login.html";

    });

}


// =================================
// LOGIN FORM
// =================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function (event) {

        event.preventDefault();

        let email = document.getElementById("email").value.trim();
        let password = document.getElementById("password").value;

        // Email Validation
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please Enter Valid Email");
            return;
        }

        // Password Validation
        if (password.length < 8) {
            alert("Password Must Be At Least 8 Characters");
            return;
        }

        // Check Registered Details
        let registeredEmail = localStorage.getItem("registeredEmail");
        let registeredPassword = localStorage.getItem("registeredPassword");

       if (email === registeredEmail && password === registeredPassword) {

    alert("Login Successful!");

    console.log("Redirecting to Home Page...");
    console.log("Home URL:", new URL("home.html", window.location.href).href);

    window.location.href = new URL("home.html", window.location.href).href;

}
    });

}

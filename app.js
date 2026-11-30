
const form = document.getElementById("registerForm");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let name = document.getElementById("fullname").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let password = document.getElementById("password").value;

    // Name Validation
    if (name === "") {
        alert("Please Enter Your  Name");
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
    if (password.length <= 8) {
        alert("Password Must Be At Least 8 Characters");
        return;
    }

    // Success Message
    alert("Registration Successful! Please Login.");

    // Go To Login Page
    window.location.href = "login.html";

});


// login form

const from1 = document.getElementById("loginForm");
from1.addEventListener("submit", function (event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please Enter Valid Email");
        return;
    }
    if (password.length < 8) {
        alert("incorect password");
        return;

    }
    alert("Login succesful!")

    window.location.href = "home.html";

});
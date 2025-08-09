// --------------------
// JavaScript Version
// --------------------
document.getElementById("registrationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let college = document.getElementById("college").value.trim();
    let password = document.getElementById("password").value.trim();
    let confirmPassword = document.getElementById("confirm_password").value.trim();

    let valid = true;

    // JS Validation
    if (name === "") {
        document.getElementById("error-name").style.display = "inline";
        valid = false;
    } else {
        document.getElementById("error-name").style.display = "none";
    }

    if (email === "") {
        document.getElementById("error-email").style.display = "inline";
        valid = false;
    } else {
        document.getElementById("error-email").style.display = "none";
    }

    if (!/^\d{10}$/.test(mobile)) {
        document.getElementById("error-mobile").style.display = "inline";
        valid = false;
    } else {
        document.getElementById("error-mobile").style.display = "none";
    }

    if (college === "") {
        document.getElementById("error-college").style.display = "inline";
        valid = false;
    } else {
        document.getElementById("error-college").style.display = "none";
    }

    if (password === "") {
        document.getElementById("error-password").style.display = "inline";
        valid = false;
    } else {
        document.getElementById("error-password").style.display = "none";
    }

    if (confirmPassword === "" || confirmPassword !== password) {
        document.getElementById("error-confirm").style.display = "inline";
        valid = false;
    } else {
        document.getElementById("error-confirm").style.display = "none";
    }

    if (valid) {
        saveData(name, email, mobile, college);
    }
});


// --------------------
// jQuery Version
// --------------------
$(document).ready(function () {
    $("#registrationFormJQ").submit(function (e) {
        e.preventDefault();

        let name = $("#nameJQ").val().trim();
        let email = $("#emailJQ").val().trim();
        let mobile = $("#mobileJQ").val().trim();
        let college = $("#collegeJQ").val().trim();
        let password = $("#passwordJQ").val().trim();
        let confirmPassword = $("#confirm_passwordJQ").val().trim();

        let valid = true;

        // jQuery Validation
        if (name === "") { $("#error-nameJQ").show(); valid = false; } else { $("#error-nameJQ").hide(); }
        if (email === "") { $("#error-emailJQ").show(); valid = false; } else { $("#error-emailJQ").hide(); }
        if (!/^\d{10}$/.test(mobile)) { $("#error-mobileJQ").show(); valid = false; } else { $("#error-mobileJQ").hide(); }
        if (college === "") { $("#error-collegeJQ").show(); valid = false; } else { $("#error-collegeJQ").hide(); }
        if (password === "") { $("#error-passwordJQ").show(); valid = false; } else { $("#error-passwordJQ").hide(); }
        if (confirmPassword === "" || confirmPassword !== password) { $("#error-confirmJQ").show(); valid = false; } else { $("#error-confirmJQ").hide(); }

        if (valid) {
            saveData(name, email, mobile, college);
        }
    });
});


// --------------------
// Common Save Function
// --------------------
function saveData(name, email, mobile, college) {
    let registrations = JSON.parse(localStorage.getItem("registrations")) || [];
    registrations.push({ name, email, mobile, college });
    localStorage.setItem("registrations", JSON.stringify(registrations));

    alert("Registration Successful!");
    window.location.href = "display.html";
}

// TravelGo Demo Authentication

const statusMessage = document.getElementById("statusMessage");

function showStatus(message, isError = false) {
    if (!statusMessage) return;

    statusMessage.textContent = message;
    statusMessage.style.color = isError ? "#ffe0e0" : "#d7fff0";
}

// Show or hide passwords
document.querySelectorAll("[data-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
        const input = document.getElementById(button.dataset.toggle);

        if (!input) return;

        input.type = input.type === "password" ? "text" : "password";

        button.textContent =
            input.type === "password" ? "◉" : "◎";
    });
});

// Registration
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const fullName = document.getElementById("fullName").value.trim();
        const email = document.getElementById("registerEmail").value.trim().toLowerCase();
        const password = document.getElementById("registerPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const agreeTerms = document.getElementById("agreeTerms").checked;

        if (fullName.length < 2) {
            return showStatus("Please enter your full name.", true);
        }

        if (password.length < 6) {
            return showStatus("Password must contain at least 6 characters.", true);
        }

        if (password !== confirmPassword) {
            return showStatus("Passwords do not match.", true);
        }

        if (!agreeTerms) {
            return showStatus("Please accept the terms and conditions.", true);
        }

        let users = {};

        try {
            users = JSON.parse(
                localStorage.getItem("travelGoDemoUsers") || "{}"
            );
        } catch (error) {
            return showStatus("Unable to read account data.", true);
        }

        if (users[email]) {
            return showStatus("Account already exists. Please log in.", true);
        }

        // Demo only; do not use real passwords.
        users[email] = {
            fullName: fullName,
            password: password
        };

        localStorage.setItem("travelGoDemoUsers", JSON.stringify(users));
        localStorage.setItem("travelGoUser", fullName);
        localStorage.setItem("travelGoEmail", email);

        showStatus("Registration successful! Opening dashboard...");

        setTimeout(() => {
            window.location.href = "/dashboard.html";
        }, 800);
    });
}

// Login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value.trim().toLowerCase();
        const password = document.getElementById("password").value;

        let users = {};

        try {
            users = JSON.parse(
                localStorage.getItem("travelGoDemoUsers") || "{}"
            );
        } catch (error) {
            return showStatus("Unable to read account data.", true);
        }

        const user = users[email];

        if (!user || user.password !== password) {
            return showStatus(
                "Incorrect email or password. Please register first if you are new.",
                true
            );
        }

        localStorage.setItem("travelGoUser", user.fullName);
        localStorage.setItem("travelGoEmail", email);

        showStatus("Login successful! Opening dashboard...");

        setTimeout(() => {
            window.location.href = "/dashboard.html";
        }, 800);
    });

    // Forgot password
    const forgot = document.getElementById("forgotPassword");

    if (forgot) {
        forgot.addEventListener("click", (event) => {
            event.preventDefault();

            showStatus(
                "Password reset requires Firebase Authentication.",
                true
            );
        });
    }
}
<script src="auth.js"></script>
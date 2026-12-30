```javascript
const registerForm = document.getElementById("registerForm");
const registerMessage = document.getElementById("registerMessage");

registerForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("registerEmail").value.trim();
    const password = document.getElementById("registerPassword").value;
    const confirmPassword = document.getElementById("confirmPassword").value;
    const agreeTerms = document.getElementById("agreeTerms").checked;

    // Validate full name
    if (fullName.length < 2) {
        showMessage("Please enter your full name.", "error");
        return;
    }

    // Validate password
    if (password.length < 6) {
        showMessage("Password must contain at least 6 characters.", "error");
        return;
    }

    // Confirm password
    if (password !== confirmPassword) {
        showMessage("Passwords do not match.", "error");
        return;
    }

    // Check terms and conditions
    if (!agreeTerms) {
        showMessage("Please agree to the terms and conditions.", "error");
        return;
    }

    // Save the user's name for this frontend demonstration
    localStorage.setItem("travelGoUser", fullName);
    localStorage.setItem("travelGoEmail", email);

    // Show success message
    showMessage("Account created successfully! Redirecting...", "success");

    // Redirect to the main screen after 1 second
    setTimeout(function () {
        window.location.href = "index.html";
    }, 1000);
});

function showMessage(message, type) {
    registerMessage.textContent = message;

    registerMessage.style.color =
        type === "error" ? "#dc2626" : "#15803d";
}
```
setTimeout(function () {
    window.location.href = "index.html";
}, 1000);
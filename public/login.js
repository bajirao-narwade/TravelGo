```javascript
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loginMessage = document.getElementById("loginMessage");

// Show or hide password
togglePassword.addEventListener("click", function () {
    const isPassword = passwordInput.type === "password";

    passwordInput.type = isPassword ? "text" : "password";
    togglePassword.textContent = isPassword ? "Hide" : "Show";
});

// Login form
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        loginMessage.textContent = "Please enter your email and password.";
        loginMessage.style.color = "#dc2626";
        return;
    }

    // This is a frontend demonstration only.
    // Real login will be connected to Firebase Authentication.
    loginMessage.textContent =
        "Login form is working! Firebase Authentication is not connected yet.";
    loginMessage.style.color = "#b45309";

    console.log("Login form submitted for:", email);
});

// Forgot password placeholder
document.getElementById("forgotPassword").addEventListener("click", function (event) {
    event.preventDefault();

    loginMessage.textContent =
        "Password reset will be available after Firebase is connected.";
    loginMessage.style.color = "#0369a1";
});
```
window.location.href = "dashboard.html";

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (!email || !password) {
      if (message) message.textContent = "Enter your email and password.";
      return;
    }

    // Prototype login: demo only
    window.location.href = "dashboard.html";
  });
}

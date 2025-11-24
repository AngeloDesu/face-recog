function showSignUp() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('signup-form').style.display = 'block';
    document.getElementById('forgot-password-form').style.display = 'none';
}

function showLogin() {
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('forgot-password-form').style.display = 'none';
}

function showForgotPassword() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('signup-form').style.display = 'none';
    document.getElementById('forgot-password-form').style.display = 'block';
}

/* ---------------- SIGN UP ------------------ */

function signUp() {
    const username = document.getElementById('signup-username').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;

    const usernameError = document.getElementById('signup-username-error');
    const passwordError = document.getElementById('signup-password-error');
    const confirmPasswordError = document.getElementById('signup-confirm-password-error');

    usernameError.innerText = "";
    passwordError.innerText = "";
    confirmPasswordError.innerText = "";

    let hasErrors = false;

    if (!username) {
        usernameError.innerText = "Please enter email/username.";
        hasErrors = true;
    }

    if (!password) {
        passwordError.innerText = "Please enter a password.";
        hasErrors = true;
    } else if (password.length < 6) {
        passwordError.innerText = "Password must be at least 6 characters.";
        hasErrors = true;
    }

    if (password !== confirmPassword) {
        confirmPasswordError.innerText = "Passwords do not match.";
        hasErrors = true;
    }

    if (hasErrors) return;

    // Save to localStorage
    let users = JSON.parse(localStorage.getItem("users") || "[]");

    // Check if email already exists
    if (users.some(u => u.email === username)) {
        usernameError.innerText = "Email already exists.";
        return;
    }

    users.push({ email: username, password: password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Sign up successful!");
    showLogin();
}

/* ---------------- LOGIN ------------------ */

function login() {
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    const errorDiv = document.getElementById('login-error');

    if (!username || !password) {
        errorDiv.innerText = 'Please fill in all fields.';
        return;
    }

    let users = JSON.parse(localStorage.getItem("users") || "[]");
    let user = users.find(u => u.email === username && u.password === password);

    if (user) {
        errorDiv.innerText = "";
        localStorage.setItem("activeUser", JSON.stringify(user));
        window.location.href = "dashboard.html";
    } else {
        errorDiv.innerText = "Invalid username or password.";
    }
}

/* ---------------- RESET PASSWORD ------------------ */

function resetPassword() {
    const email = document.getElementById("fp-email").value;
    const newPass = document.getElementById("fp-new-password").value;
    const confirmPass = document.getElementById("fp-confirm-password").value;

    const emailErr = document.getElementById("fp-email-error");
    const newPassErr = document.getElementById("fp-new-password-error");
    const confirmErr = document.getElementById("fp-confirm-password-error");

    emailErr.innerHTML = "";
    newPassErr.innerHTML = "";
    confirmErr.innerHTML = "";

    let hasErrors = false;

    if (!email) {
        emailErr.innerText = "Please enter your email.";
        hasErrors = true;
    }

    if (!newPass) {
        newPassErr.innerText = "Please enter a new password.";
        hasErrors = true;
    }

    if (newPass !== confirmPass) {
        confirmErr.innerText = "Passwords do not match.";
        hasErrors = true;
    }

    if (hasErrors) return;

    // Check if user exists
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    let userIndex = users.findIndex(u => u.email === email);

    if (userIndex === -1) {
        emailErr.innerText = "Email not found.";
        return;
    }

    // Update password
    users[userIndex].password = newPass;
    localStorage.setItem("users", JSON.stringify(users));

    alert("Password has been reset successfully!");

    showLogin();
}

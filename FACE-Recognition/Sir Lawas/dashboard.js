// Check login
const activeUser = localStorage.getItem("activeUser");
if (!activeUser) {
    window.location.href = "login.html";
}

// Display current date & time
function updateDateTime() {
    const now = new Date();
    document.getElementById("current-date").textContent =
        now.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
    document.getElementById("current-time").textContent =
        now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
updateDateTime();
setInterval(updateDateTime, 1000);

// Logout
function logout() {
    localStorage.removeItem("activeUser");
    window.location.href = "index.html";
}

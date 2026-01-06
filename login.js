function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let error = document.getElementById("error");

    // Simple static login (for project demo)
    if (username === "admin" && password === "admin123") {
        window.location.href = "index.html"; // attendance page
    } else {
        error.innerText = "Invalid username or password";
    }
}

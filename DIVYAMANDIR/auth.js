// ===============================
// LOGIN FUNCTION
// ===============================
function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "admin" && pass === "admin") {
    localStorage.setItem("loggedIn", "true");

    // After login, go to main page
    window.location.href = "index.html";
  } else {
    alert("Invalid Username or Password");
  }
}

// ===============================
// LOGOUT FUNCTION
// ===============================
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}

// ===============================
// PAGE PROTECTION (IMPORTANT)
// ===============================
window.onload = function() {
  const isLoggedIn = localStorage.getItem("loggedIn");

  // Get current page name safely
  const currentPage = window.location.pathname.split("/").pop();

  // Protect these pages
  const protectedPages = ["index.html", "page2.html"];

  if (protectedPages.includes(currentPage)) {
    if (!isLoggedIn) {
      window.location.href = "login.html";
    }
  }
};

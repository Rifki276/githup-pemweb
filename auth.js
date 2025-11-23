// Authentication using localStorage

function showLogin() {
  document.getElementById("loginForm").style.display = "block";
  document.getElementById("registerForm").style.display = "none";
  document.querySelectorAll(".tab-btn")[0].classList.add("active");
  document.querySelectorAll(".tab-btn")[1].classList.remove("active");
  clearMessages();
}

function showRegister() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("registerForm").style.display = "block";
  document.querySelectorAll(".tab-btn")[0].classList.remove("active");
  document.querySelectorAll(".tab-btn")[1].classList.add("active");
  clearMessages();
}

function showError(message) {
  const errorDiv = document.getElementById("errorMessage");
  errorDiv.textContent = message;
  errorDiv.style.display = "block";
  setTimeout(() => {
    errorDiv.style.display = "none";
  }, 5000);
}

function showSuccess(message) {
  const successDiv = document.getElementById("successMessage");
  successDiv.textContent = message;
  successDiv.style.display = "block";
  setTimeout(() => {
    successDiv.style.display = "none";
  }, 3000);
}

function clearMessages() {
  document.getElementById("errorMessage").style.display = "none";
  document.getElementById("successMessage").style.display = "none";
}

// Login Handler
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  // Get users from localStorage
  const users = JSON.parse(localStorage.getItem("users") || "[]");

  // Find user
  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    // Save current user session
    localStorage.setItem("currentUser", JSON.stringify(user));
    showSuccess("Login berhasil! Mengalihkan...");
    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1500);
  } else {
    showError("Email atau password salah!");
  }
});

// Register Handler
document
  .getElementById("registerForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("registerName").value;
    const email = document.getElementById("registerEmail").value;
    const password = document.getElementById("registerPassword").value;
    const jurusan = document.getElementById("registerJurusan").value;
    const angkatan = document.getElementById("registerAngkatan").value;

    // Validate password length
    if (password.length < 6) {
      showError("Password minimal 6 karakter!");
      return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem("users") || "[]");

    // Check if email already exists
    if (users.some((u) => u.email === email)) {
      showError("Email sudah terdaftar!");
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password,
      jurusan,
      angkatan,
      interests: [],
      talents: [],
      achievements: [],
      registeredAt: new Date().toISOString(),
    };

    // Save user
    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));

    showSuccess("Pendaftaran berhasil! Silakan login.");
    setTimeout(() => {
      showLogin();
      document.getElementById("loginEmail").value = email;
    }, 2000);
  });

// Check if user is already logged in
function checkAuth() {
  const currentUser = localStorage.getItem("currentUser");
  if (currentUser && window.location.pathname.includes("login.html")) {
    window.location.href = "dashboard.html";
  }
}

// Run auth check on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", checkAuth);
} else {
  checkAuth();
}

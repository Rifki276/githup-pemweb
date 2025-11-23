// Dashboard functionality

const interests = [
  { id: "ti", name: "Teknik Informatika", icon: "💻" },
  { id: "ai", name: "AI & Machine Learning", icon: "🤖" },
  { id: "robotika", name: "Robotika", icon: "⚙️" },
  { id: "kimia", name: "Teknik Kimia", icon: "🧪" },
  { id: "mesin", name: "Teknik Mesin", icon: "🔧" },
  { id: "elektro", name: "Teknik Elektro", icon: "⚡" },
  { id: "sipil", name: "Teknik Sipil", icon: "🏗️" },
  { id: "industri", name: "Teknik Industri", icon: "📊" },
  { id: "iot", name: "Internet of Things", icon: "🌐" },
  { id: "renewable", name: "Energi Terbarukan", icon: "♻️" },
];

const talents = [
  { id: "seni", name: "Seni & Kreativitas", icon: "🎨" },
  { id: "musik", name: "Musik & Podcast", icon: "🎧" },
  { id: "sains", name: "Sains & Teknologi", icon: "⚙️" },
  { id: "kepemimpinan", name: "Kepemimpinan", icon: "🧭" },
  { id: "public-speaking", name: "Public Speaking", icon: "🎤" },
  { id: "design", name: "Desain Grafis", icon: "🎨" },
  { id: "writing", name: "Menulis", icon: "✍️" },
  { id: "photography", name: "Fotografi", icon: "📸" },
  { id: "video", name: "Video Editing", icon: "🎬" },
  { id: "entrepreneurship", name: "Kewirausahaan", icon: "💼" },
];

let currentUser = null;
let selectedInterests = [];
let selectedTalents = [];

// Check authentication
function checkAuth() {
  const userStr = localStorage.getItem("currentUser");
  if (!userStr) {
    window.location.href = "login.html";
    return false;
  }
  currentUser = JSON.parse(userStr);
  return true;
}

// Initialize dashboard
function initDashboard() {
  if (!checkAuth()) return;

  // Update welcome text
  document.getElementById(
    "welcomeText"
  ).textContent = `Selamat datang, ${currentUser.name}!`;

  // Load user data
  selectedInterests = currentUser.interests || [];
  selectedTalents = currentUser.talents || [];

  // Render interests
  renderInterests();
  renderTalents();
  updateStats();
}

// Render interest selector
function renderInterests() {
  const container = document.getElementById("interestSelector");
  container.innerHTML = interests
    .map(
      (interest) => `
        <div class="interest-item ${
          selectedInterests.includes(interest.id) ? "selected" : ""
        }" 
             onclick="toggleInterest('${interest.id}')">
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">${
              interest.icon
            }</div>
            <div style="font-weight: 600;">${interest.name}</div>
        </div>
    `
    )
    .join("");
}

// Render talent selector
function renderTalents() {
  const container = document.getElementById("talentSelector");
  container.innerHTML = talents
    .map(
      (talent) => `
        <div class="interest-item ${
          selectedTalents.includes(talent.id) ? "selected" : ""
        }" 
             onclick="toggleTalent('${talent.id}')">
            <div style="font-size: 2rem; margin-bottom: 0.5rem;">${
              talent.icon
            }</div>
            <div style="font-weight: 600;">${talent.name}</div>
        </div>
    `
    )
    .join("");
}

// Toggle interest selection
function toggleInterest(id) {
  if (selectedInterests.includes(id)) {
    selectedInterests = selectedInterests.filter((i) => i !== id);
  } else {
    selectedInterests.push(id);
  }
  renderInterests();
}

// Toggle talent selection
function toggleTalent(id) {
  if (selectedTalents.includes(id)) {
    selectedTalents = selectedTalents.filter((t) => t !== id);
  } else {
    selectedTalents.push(id);
  }
  renderTalents();
}

// Save interests
function saveInterests() {
  currentUser.interests = selectedInterests;
  updateUserInStorage();
  alert("Minat berhasil disimpan!");
  updateStats();
}

// Save talents
function saveTalents() {
  currentUser.talents = selectedTalents;
  updateUserInStorage();
  alert("Bakat berhasil disimpan!");
  updateStats();
}

// Update user in localStorage
function updateUserInStorage() {
  localStorage.setItem("currentUser", JSON.stringify(currentUser));

  const users = JSON.parse(localStorage.getItem("users") || "[]");
  const index = users.findIndex((u) => u.id === currentUser.id);
  if (index !== -1) {
    users[index] = currentUser;
    localStorage.setItem("users", JSON.stringify(users));
  }
}

// Update statistics
function updateStats() {
  document.getElementById("interestCount").textContent = (
    currentUser.interests || []
  ).length;
  document.getElementById("talentCount").textContent = (
    currentUser.talents || []
  ).length;

  // Get registered activities from localStorage
  const activities = JSON.parse(localStorage.getItem("userActivities") || "{}");
  const userActivities = activities[currentUser.id] || [];
  document.getElementById("activityCount").textContent = userActivities.length;
}

// Logout
function logout() {
  if (confirm("Apakah Anda yakin ingin keluar?")) {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  }
}

// Initialize on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initDashboard);
} else {
  initDashboard();
}

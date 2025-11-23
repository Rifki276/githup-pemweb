// Profile page functionality

const interestNames = {
  ti: "Teknik Informatika",
  ai: "AI & Machine Learning",
  robotika: "Robotika",
  kimia: "Teknik Kimia",
  mesin: "Teknik Mesin",
  elektro: "Teknik Elektro",
  sipil: "Teknik Sipil",
  industri: "Teknik Industri",
  iot: "Internet of Things",
  renewable: "Energi Terbarukan",
};

const talentNames = {
  seni: "Seni & Kreativitas",
  musik: "Musik & Podcast",
  sains: "Sains & Teknologi",
  kepemimpinan: "Kepemimpinan",
  "public-speaking": "Public Speaking",
  design: "Desain Grafis",
  writing: "Menulis",
  photography: "Fotografi",
  video: "Video Editing",
  entrepreneurship: "Kewirausahaan",
};

let currentUser = null;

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

// Initialize profile
function initProfile() {
  if (!checkAuth()) return;

  // Update profile information
  document.getElementById("profileName").textContent = currentUser.name;
  document.getElementById("profileEmail").textContent = currentUser.email;
  document.getElementById("profileJurusan").textContent = currentUser.jurusan;
  document.getElementById("profileAngkatan").textContent = currentUser.angkatan;

  // Format registration date
  const regDate = new Date(currentUser.registeredAt);
  document.getElementById("profileRegistered").textContent =
    regDate.toLocaleDateString("id-ID", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  // Set avatar initial
  document.getElementById("profileAvatar").textContent = currentUser.name
    .charAt(0)
    .toUpperCase();

  // Render interests
  renderInterests();

  // Render talents
  renderTalents();

  // Render achievements
  renderAchievements();
}

// Render interests
function renderInterests() {
  const container = document.getElementById("interestTags");
  const interests = currentUser.interests || [];

  if (interests.length === 0) {
    container.innerHTML =
      '<p style="color: var(--text-light);">Belum ada minat yang dipilih. <a href="dashboard.html">Pilih minat</a></p>';
    return;
  }

  container.innerHTML = interests
    .map((id) => `<span class="tag">${interestNames[id] || id}</span>`)
    .join("");
}

// Render talents
function renderTalents() {
  const container = document.getElementById("talentTags");
  const talents = currentUser.talents || [];

  if (talents.length === 0) {
    container.innerHTML =
      '<p style="color: var(--text-light);">Belum ada bakat yang dipilih. <a href="dashboard.html">Pilih bakat</a></p>';
    return;
  }

  container.innerHTML = talents
    .map((id) => `<span class="tag">${talentNames[id] || id}</span>`)
    .join("");
}

// Render achievements
function renderAchievements() {
  const container = document.getElementById("achievementList");
  const achievements = currentUser.achievements || [];

  if (achievements.length === 0) {
    container.innerHTML =
      '<li style="color: var(--text-light); padding: 1rem;">Belum ada pencapaian yang ditambahkan.</li>';
    return;
  }

  container.innerHTML = achievements
    .map(
      (achievement, index) => `
        <li class="achievement-item">
            <span>🏆 ${achievement}</span>
            <button class="delete-btn" onclick="deleteAchievement(${index})">Hapus</button>
        </li>
    `
    )
    .join("");
}

// Add achievement
function addAchievement() {
  const input = document.getElementById("achievementInput");
  const achievement = input.value.trim();

  if (!achievement) {
    alert("Silakan masukkan pencapaian!");
    return;
  }

  if (!currentUser.achievements) {
    currentUser.achievements = [];
  }

  currentUser.achievements.push(achievement);
  updateUserInStorage();
  input.value = "";
  renderAchievements();
}

// Delete achievement
function deleteAchievement(index) {
  if (confirm("Hapus pencapaian ini?")) {
    currentUser.achievements.splice(index, 1);
    updateUserInStorage();
    renderAchievements();
  }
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

// Logout
function logout() {
  if (confirm("Apakah Anda yakin ingin keluar?")) {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
  }
}

// Initialize on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initProfile);
} else {
  initProfile();
}

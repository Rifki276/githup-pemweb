// Activities page functionality

const activities = [
  {
    id: 1,
    title: "Workshop AI & Machine Learning",
    category: "workshop",
    date: "15 Januari 2025",
    time: "09:00 - 16:00",
    location: "Lab Komputer A",
    capacity: "30 peserta",
    description:
      "Pelajari dasar-dasar AI dan Machine Learning dengan praktik langsung menggunakan Python dan TensorFlow.",
    icon: "🤖",
  },
  {
    id: 2,
    title: "Seminar Energi Terbarukan",
    category: "seminar",
    date: "20 Januari 2025",
    time: "13:00 - 15:00",
    location: "Auditorium Utama",
    capacity: "100 peserta",
    description:
      "Diskusi tentang teknologi energi terbarukan dan perannya dalam pembangunan berkelanjutan.",
    icon: "♻️",
  },
  {
    id: 3,
    title: "Kompetisi Robotika",
    category: "kompetisi",
    date: "25 Januari 2025",
    time: "08:00 - 17:00",
    location: "Lapangan Teknik",
    capacity: "20 tim",
    description:
      "Kompetisi robotika tingkat fakultas dengan berbagai kategori dan hadiah menarik.",
    icon: "⚙️",
  },
  {
    id: 4,
    title: "Pelatihan IoT untuk Pemula",
    category: "pelatihan",
    date: "28 Januari 2025",
    time: "10:00 - 15:00",
    location: "Lab Elektronika",
    capacity: "25 peserta",
    description:
      "Belajar membuat proyek IoT sederhana menggunakan Arduino dan sensor.",
    icon: "🌐",
  },
  {
    id: 5,
    title: "Workshop Desain Produk",
    category: "workshop",
    date: "2 Februari 2025",
    time: "09:00 - 16:00",
    location: "Studio Desain",
    capacity: "20 peserta",
    description:
      "Pelajari prinsip desain produk dan prototyping menggunakan software CAD.",
    icon: "🎨",
  },
  {
    id: 6,
    title: "Seminar Kewirausahaan Teknik",
    category: "seminar",
    date: "5 Februari 2025",
    time: "14:00 - 16:00",
    location: "Ruang Seminar B",
    capacity: "80 peserta",
    description:
      "Belajar dari pengusaha sukses di bidang teknologi dan engineering.",
    icon: "💼",
  },
  {
    id: 7,
    title: "Kompetisi Coding Marathon",
    category: "kompetisi",
    date: "10 Februari 2025",
    time: "08:00 - 20:00",
    location: "Lab Komputer B & C",
    capacity: "50 peserta",
    description:
      "12 jam coding marathon dengan tantangan algoritma dan problem solving.",
    icon: "💻",
  },
  {
    id: 8,
    title: "Pelatihan Public Speaking",
    category: "pelatihan",
    date: "15 Februari 2025",
    time: "13:00 - 17:00",
    location: "Ruang Multimedia",
    capacity: "30 peserta",
    description: "Tingkatkan kemampuan public speaking dan presentasi Anda.",
    icon: "🎤",
  },
];

let currentUser = null;
let currentFilter = "all";
let userActivities = [];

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

// Initialize activities page
function initActivities() {
  if (!checkAuth()) return;

  // Load user's registered activities
  const allUserActivities = JSON.parse(
    localStorage.getItem("userActivities") || "{}"
  );
  userActivities = allUserActivities[currentUser.id] || [];

  renderMyActivities();
  renderActivities();
}

// Render user's registered activities
function renderMyActivities() {
  const container = document.getElementById("myActivitiesList");

  if (userActivities.length === 0) {
    container.innerHTML =
      '<p style="color: var(--text-light);">Anda belum mendaftar kegiatan apapun.</p>';
    return;
  }

  const registeredActivities = activities.filter((a) =>
    userActivities.includes(a.id)
  );

  container.innerHTML = registeredActivities
    .map(
      (activity) => `
        <div class="my-activity-item">
            <div>
                <strong>${activity.icon} ${activity.title}</strong>
                <div style="color: var(--text-light); font-size: 0.9rem; margin-top: 0.3rem;">
                    📅 ${activity.date} | ⏰ ${activity.time}
                </div>
            </div>
            <button class="unregister-btn" onclick="unregisterActivity(${activity.id})">Batal Daftar</button>
        </div>
    `
    )
    .join("");
}

// Render activities grid
function renderActivities() {
  const container = document.getElementById("activitiesGrid");

  const filteredActivities =
    currentFilter === "all"
      ? activities
      : activities.filter((a) => a.category === currentFilter);

  container.innerHTML = filteredActivities
    .map((activity) => {
      const isRegistered = userActivities.includes(activity.id);

      return `
            <div class="activity-card">
                <div class="activity-header">
                    <span class="activity-category">${activity.category.toUpperCase()}</span>
                    <h3 class="activity-title">${activity.icon} ${
        activity.title
      }</h3>
                </div>
                <div class="activity-body">
                    <div class="activity-info">
                        <div class="info-row">
                            <span>📅</span>
                            <span>${activity.date}</span>
                        </div>
                        <div class="info-row">
                            <span>⏰</span>
                            <span>${activity.time}</span>
                        </div>
                        <div class="info-row">
                            <span>📍</span>
                            <span>${activity.location}</span>
                        </div>
                        <div class="info-row">
                            <span>👥</span>
                            <span>${activity.capacity}</span>
                        </div>
                    </div>
                    <p class="activity-description">${activity.description}</p>
                    <button class="register-btn ${
                      isRegistered ? "registered" : ""
                    }" 
                            onclick="toggleRegistration(${activity.id})">
                        ${isRegistered ? "✓ Terdaftar" : "Daftar Sekarang"}
                    </button>
                </div>
            </div>
        `;
    })
    .join("");
}

// Filter activities
function filterActivities(category) {
  currentFilter = category;

  // Update active button
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.remove("active");
  });
  event.target.classList.add("active");

  renderActivities();
}

// Toggle activity registration
function toggleRegistration(activityId) {
  const isRegistered = userActivities.includes(activityId);

  if (isRegistered) {
    userActivities = userActivities.filter((id) => id !== activityId);
  } else {
    userActivities.push(activityId);
  }

  saveUserActivities();
  renderMyActivities();
  renderActivities();
}

// Unregister from activity
function unregisterActivity(activityId) {
  if (confirm("Apakah Anda yakin ingin membatalkan pendaftaran?")) {
    userActivities = userActivities.filter((id) => id !== activityId);
    saveUserActivities();
    renderMyActivities();
    renderActivities();
  }
}

// Save user activities to localStorage
function saveUserActivities() {
  const allUserActivities = JSON.parse(
    localStorage.getItem("userActivities") || "{}"
  );
  allUserActivities[currentUser.id] = userActivities;
  localStorage.setItem("userActivities", JSON.stringify(allUserActivities));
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
  document.addEventListener("DOMContentLoaded", initActivities);
} else {
  initActivities();
}

// js/profile.js – Profile page with edit functionality

function initProfile() {
  // Load profile data (demo or from localStorage)
  const savedProfile = JSON.parse(localStorage.getItem("vagolio_profile"));
  const profile = savedProfile || dummyData.currentUserDemo;

  function updateUI() {
    document.getElementById("profileUsername").textContent =
      "@" + profile.username;
    document.getElementById("profileBio").textContent = profile.bio;
    document.getElementById("profileVibe").textContent = profile.vibe;
    document.getElementById("profileAvatar").src = profile.profileImage;
    document.getElementById("profileInterests").innerHTML = profile.interests
      .map((i) => `<span class="tag">${i}</span>`)
      .join("");
    document.getElementById("statTrips").textContent =
      profile.stats.tripsCreated;
    document.getElementById("statJoined").textContent =
      profile.stats.tripsJoined;
    document.getElementById("statSaved").textContent = profile.stats.savedPosts;
    document.getElementById("statCountries").textContent =
      profile.stats.countries;
  }

  updateUI();

  // Edit Profile Modal
  const editBtn = document.getElementById("editProfileBtn");
  const modal = document.getElementById("editProfileModal");
  const closeModal = document.getElementById("closeEditModal");
  const form = document.getElementById("editProfileForm");

  editBtn?.addEventListener("click", () => {
    document.getElementById("editUsername").value = profile.username;
    document.getElementById("editBio").value = profile.bio;
    document.getElementById("editProfileImage").value = profile.profileImage;
    document.getElementById("editVibe").value = profile.vibe;
    modal.style.display = "flex";
  });

  closeModal?.addEventListener("click", () => (modal.style.display = "none"));
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    profile.username = document.getElementById("editUsername").value;
    profile.bio = document.getElementById("editBio").value;
    profile.profileImage =
      document.getElementById("editProfileImage").value || profile.profileImage;
    profile.vibe = document.getElementById("editVibe").value;
    profile.interests = profile.interests; // keep for demo
    localStorage.setItem("vagolio_profile", JSON.stringify(profile));
    updateUI();
    modal.style.display = "none";
  });

  // Load dummy saved posts and trips into profile sections
  const tripsGrid = document.getElementById("profileTripsGrid");
  if (tripsGrid) {
    const userTrips = dummyData.trips.slice(0, 2);
    tripsGrid.innerHTML = userTrips
      .map(
        (t) => `
      <div class="trip-card glass-card">
        <div class="trip-card-image" style="background-image:url('${t.destinationImage}')"><span class="trip-type-badge">${t.tripType}</span></div>
        <div class="trip-card-body"><h4>${t.destination}</h4><p>${t.dates}</p></div>
      </div>
    `,
      )
      .join("");
  }

  const savedGrid = document.getElementById("profileSavedGrid");
  if (savedGrid) {
    savedGrid.innerHTML = dummyData.posts
      .slice(0, 2)
      .map(
        (p) => `
      <div class="glass-card" style="padding:10px;">
        <img src="${p.imageUrl}" style="width:100%; height:120px; object-fit:cover; border-radius:8px;">
        <p style="margin-top:5px; font-size:0.85rem;">${p.caption.substring(0, 50)}...</p>
      </div>
    `,
      )
      .join("");
  }
}

if (document.getElementById("profileAvatar")) {
  document.addEventListener("DOMContentLoaded", initProfile);
}

// js/trip.js – Trips page: display, filter, create

function initTrips() {
  const tripsGrid = document.getElementById("tripsGrid");
  const filterChips = document.querySelectorAll(".trip-filter-chip");
  const createBtn = document.getElementById("createTripBtn");
  const modal = document.getElementById("createTripModal");
  const closeModal = document.getElementById("closeTripModal");
  const tripForm = document.getElementById("createTripForm");

  let trips = JSON.parse(localStorage.getItem("vagolio_trips")) || [
    ...dummyData.trips,
  ];
  let activeFilter = "all";

  function saveTrips() {
    localStorage.setItem("vagolio_trips", JSON.stringify(trips));
  }

  function renderTrips(filtered) {
    if (!tripsGrid) return;
    tripsGrid.innerHTML = filtered
      .map(
        (trip, index) => `
      <div class="trip-card glass-card" data-aos="fade-up">
        <div class="trip-card-image" style="background-image:url('${trip.destinationImage}')">
          <span class="trip-type-badge">${trip.tripType}</span>
        </div>
        <div class="trip-card-body">
          <h4>${trip.destination}</h4>
          <p><i class="fas fa-calendar"></i> ${trip.dates}</p>
          <p><i class="fas fa-wallet"></i> ${trip.budget}</p>
          <p class="trip-creator"><i class="fas fa-user"></i> @${trip.creator}</p>
          <button class="btn btn-orange btn-sm btn-block join-trip-btn" data-index="${index}">
            ${trip.members.includes("you") ? "Joined ✓" : "Join Trip"}
          </button>
        </div>
      </div>
    `,
      )
      .join("");

    document.querySelectorAll(".join-trip-btn").forEach((btn) => {
      btn.addEventListener("click", function () {
        const idx = this.dataset.index;
        if (!trips[idx].members.includes("you")) {
          trips[idx].members.push("you");
          saveTrips();
          filterAndRender();
          alert("You joined the trip! (Demo)");
        }
      });
    });
  }

  function filterAndRender() {
    let filtered = trips;
    if (activeFilter !== "all") {
      filtered = trips.filter((t) => t.tripType === activeFilter);
    }
    renderTrips(filtered);
  }

  filterAndRender();

  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter;
      filterAndRender();
    });
  });

  // Create Trip Modal
  createBtn?.addEventListener("click", () => (modal.style.display = "flex"));
  closeModal?.addEventListener("click", () => (modal.style.display = "none"));
  window.addEventListener("click", (e) => {
    if (e.target === modal) modal.style.display = "none";
  });

  tripForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const newTrip = {
      destination: document.getElementById("tripDestination").value,
      dates: document.getElementById("tripDates").value,
      budget: document.getElementById("tripBudget").value,
      description: document.getElementById("tripDescription").value,
      tripType: document.getElementById("tripType").value,
      creator: "you",
      destinationImage:
        document.getElementById("tripImageUrl").value ||
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80",
      members: ["you"],
    };
    trips.unshift(newTrip);
    saveTrips();
    filterAndRender();
    modal.style.display = "none";
    tripForm.reset();
  });
}

if (document.getElementById("tripsGrid")) {
  document.addEventListener("DOMContentLoaded", initTrips);
}

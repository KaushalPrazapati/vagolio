// js/explore.js – Explore travelers with search and filter

function initExplore() {
  const travelers = [...dummyData.featuredTravelers];
  const resultsContainer = document.getElementById("exploreResults");
  const noResults = document.getElementById("noExploreResults");
  const searchInput = document.getElementById("exploreSearch");
  const filterChips = document.querySelectorAll(".filter-chip");

  let activeFilter = "all";

  function renderTravelers(filteredList) {
    if (filteredList.length === 0) {
      resultsContainer.innerHTML = "";
      noResults.style.display = "block";
      return;
    }
    noResults.style.display = "none";
    resultsContainer.innerHTML = filteredList
      .map(
        (t) => `
      <div class="traveler-card glass-card" data-aos="fade-up">
        <img src="${t.profileImage}" alt="${t.username}" class="traveler-avatar">
        <span class="traveler-vibe">${t.travelVibe}</span>
        <h4>@${t.username}</h4>
        <p>${t.bio}</p>
        <div class="traveler-tags">
          ${t.interests.map((i) => `<span class="tag">${i}</span>`).join("")}
        </div>
        <button class="btn btn-outline-orange btn-sm">Connect</button>
      </div>
    `,
      )
      .join("");
  }

  function filterAndSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    let filtered = travelers;

    if (activeFilter !== "all") {
      filtered = filtered.filter((t) => t.travelVibe === activeFilter);
    }
    if (searchTerm) {
      filtered = filtered.filter(
        (t) =>
          t.username.toLowerCase().includes(searchTerm) ||
          t.bio.toLowerCase().includes(searchTerm) ||
          t.interests.some((i) => i.toLowerCase().includes(searchTerm)),
      );
    }
    renderTravelers(filtered);
  }

  // Initial render
  renderTravelers(travelers);

  // Search listener
  searchInput.addEventListener("input", filterAndSearch);

  // Filter chips
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      activeFilter = chip.dataset.filter;
      filterAndSearch();
    });
  });
}

if (document.getElementById("exploreResults")) {
  document.addEventListener("DOMContentLoaded", initExplore);
}
